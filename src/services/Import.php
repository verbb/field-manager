<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;

use Craft;
use craft\base\FieldInterface;
use craft\fieldlayoutelements\CustomField;
use craft\fields\Matrix;
use craft\helpers\ArrayHelper;
use craft\helpers\Component as ComponentHelper;
use craft\helpers\Json;
use craft\models\EntryType;
use craft\models\FieldLayout;

use yii\base\Component;
use yii\base\InvalidArgumentException;

use Throwable;

use benf\neo\elements\Block as NeoBlock;
use craft\ckeditor\CkeConfig;
use craft\ckeditor\Plugin as CkEditor;

class Import extends Component
{
    // Constants
    // =========================================================================

    public const TYPE_MATRIX = 'craft\fields\Matrix';
    public const TYPE_SUPER_TABLE = 'verbb\supertable\fields\SuperTableField';
    public const TYPE_NEO = 'benf\neo\Field';
    public const TYPE_CKEDITOR = 'craft\ckeditor\Field';
    public const TYPE_POSITION = 'rias\positionfieldtype\fields\Position';

    // CKEditor 4 shared config properties that CKEditor 5 stores on the field itself.
    private const CKEDITOR_FIELD_SETTINGS = ['toolbar', 'headingLevels', 'options', 'js', 'css'];


    // Properties
    // =========================================================================

    private array $_warnings = [];

    // Dependents created for the field being imported, removed again if it fails to save.
    private array $_created = [];


    // Public Methods
    // =========================================================================

    public function prepFieldsForImport($fields, $data): array
    {
        $fieldsToImport = [];

        if (!is_array($fields) || !is_array($data)) {
            return $fieldsToImport;
        }

        foreach ($fields as $key => $field) {
            if (!is_array($field) || ($field['import'] ?? 'noimport') === 'noimport') {
                continue;
            }

            if (!isset($data[$key]) || !is_array($data[$key])) {
                continue;
            }

            // Get the field data from our imported JSON data
            $fieldsToImport[$key] = $data[$key];

            // Handle overrides
            $fieldsToImport[$key]['name'] = $field['name'] ?? ($data[$key]['name'] ?? '');
            $fieldsToImport[$key]['handle'] = $field['handle'] ?? ($data[$key]['handle'] ?? '');

            $type = $data[$key]['type'] ?? null;

            // Matrix (and Super Table 4) entry types, and Neo block types, can each be left out and renamed.
            // They're only created later, once the field itself is known to be valid.
            $nestedKey = match ($type) {
                self::TYPE_MATRIX, self::TYPE_SUPER_TABLE => 'entryTypes',
                self::TYPE_NEO => 'blockTypes',
                default => null,
            };

            if ($nestedKey === null || !is_array($fieldsToImport[$key]['settings'][$nestedKey] ?? null)) {
                continue;
            }

            foreach (($field['settings'][$nestedKey] ?? []) as $nestedIndex => $nested) {
                if (!is_array($nested) || !isset($fieldsToImport[$key]['settings'][$nestedKey][$nestedIndex])) {
                    continue;
                }

                if (ArrayHelper::remove($nested, 'import') === 'noimport') {
                    unset($fieldsToImport[$key]['settings'][$nestedKey][$nestedIndex]);

                    continue;
                }

                foreach (['name', 'handle'] as $attribute) {
                    if (isset($nested[$attribute])) {
                        $fieldsToImport[$key]['settings'][$nestedKey][$nestedIndex][$attribute] = $nested[$attribute];
                    }
                }
            }
        }

        return $fieldsToImport;
    }

    public function import(array $fields): array
    {
        $this->_warnings = [];
        $errors = [];

        foreach ($fields as $fieldInfo) {
            if (!is_array($fieldInfo)) {
                continue;
            }

            $handle = (string)($fieldInfo['handle'] ?? '');

            if ($issue = $this->getImportIssue($fieldInfo)) {
                $errors[$handle] = ['type' => [$issue]];

                FieldManager::error('Could not import {name} - {error}', ['name' => $fieldInfo['name'] ?? $handle, 'error' => $issue]);

                continue;
            }

            $this->_created = ['entryTypes' => [], 'layoutIds' => [], 'ckeConfigUids' => []];

            try {
                $fieldErrors = $this->_importField($fieldInfo);
            } catch (Throwable $e) {
                $fieldErrors = ['type' => [$e->getMessage()]];
            }

            if ($fieldErrors) {
                $errors[$handle] = $fieldErrors;
                $this->_rollBack();

                FieldManager::error('Could not import {name} - {errors}.', [
                    'name' => $fieldInfo['name'] ?? $handle,
                    'errors' => print_r($fieldErrors, true),
                ]);
            }
        }

        return $errors;
    }

    /**
     * Returns why an exported field can't be imported into this install, or `null` if it can be.
     */
    public function getImportIssue(array $fieldInfo): ?string
    {
        $type = $fieldInfo['type'] ?? null;

        if (!is_string($type) || $type === '') {
            return Craft::t('field-manager', 'This field has no type.');
        }

        // Craft 2 exports used un-namespaced types such as "PlainText".
        if (!str_contains($type, '\\')) {
            return Craft::t('field-manager', 'This field was exported from Craft 2. Field Manager can only import fields exported from Craft 5.');
        }

        if (!in_array($type, Craft::$app->getFields()->getAllFieldTypes(), true)) {
            return Craft::t('field-manager', 'The “{type}” field type isn’t installed on this site.', ['type' => $type]);
        }

        // Craft 4 Matrix and Super Table fields kept their own block types; Craft 5 uses entry types.
        if (in_array($type, [self::TYPE_MATRIX, self::TYPE_SUPER_TABLE], true)) {
            $settings = $fieldInfo['settings'] ?? [];

            if (is_array($settings) && isset($settings['blockTypes']) && !isset($settings['entryTypes'])) {
                return Craft::t('field-manager', 'This field was exported from Craft 4 or earlier, where it used block types. Field Manager can only import Matrix and Super Table fields exported from Craft 5.');
            }
        }

        return null;
    }

    /**
     * Prepares what the import screen shows for each exported field: why it can't be imported, its type's
     * name, and the fields in each Matrix entry type or Neo block type. Nothing is instantiated from the
     * import data, and only field types registered on this install are resolved.
     *
     * @return array<int|string, array{issue: ?string, typeName: string, nested: array<int|string, array>}>
     */
    public function getMapData(array $fields): array
    {
        $mapData = [];

        foreach ($fields as $index => $field) {
            if (!is_array($field)) {
                continue;
            }

            $type = $field['type'] ?? null;
            $nested = [];

            $nestedKey = match ($type) {
                self::TYPE_MATRIX, self::TYPE_SUPER_TABLE => 'entryTypes',
                self::TYPE_NEO => 'blockTypes',
                default => null,
            };

            if ($nestedKey && is_array($field['settings'][$nestedKey] ?? null)) {
                foreach ($field['settings'][$nestedKey] as $typeKey => $nestedType) {
                    $nested[$typeKey] = $this->_layoutRows(is_array($nestedType) ? ($nestedType['fieldLayout'] ?? null) : null);
                }
            }

            $mapData[$index] = [
                'issue' => $this->getImportIssue($field),
                'typeName' => $this->_fieldTypeName($type),
                'nested' => $nested,
            ];
        }

        return $mapData;
    }

    /**
     * Notes about fields that imported, but not completely, from the last `import()` call.
     */
    public function getWarnings(): array
    {
        return $this->_warnings;
    }

    /**
     * @deprecated in 4.0.14. Craft 4 Matrix exports are no longer imported, so there's nothing to process.
     */
    public function processMatrix($fieldInfo): array
    {
        return (array)($fieldInfo['settings'] ?? []);
    }

    /**
     * @deprecated in 4.0.14. Super Table 4 fields are imported as Matrix fields.
     */
    public function processSuperTable($fieldInfo): array
    {
        return (array)($fieldInfo['settings'] ?? []);
    }

    public function processNeo($fieldInfo): array
    {
        $settings = $fieldInfo['settings'] ?? [];

        if (isset($settings['blockTypes']) && is_array($settings['blockTypes'])) {
            foreach ($settings['blockTypes'] as $i => $blockType) {
                if (!is_array($blockType)) {
                    unset($settings['blockTypes'][$i]);

                    continue;
                }

                $settings['blockTypes'][$i]['sortOrder'] ??= 0;

                if (!is_array($blockType['fieldLayout'] ?? null)) {
                    unset($settings['blockTypes'][$i]['fieldLayout']);

                    continue;
                }

                $this->_warnAboutMissingFields($fieldInfo, $blockType['name'] ?? '', $blockType['fieldLayout']);
                $fieldLayout = FieldManager::$plugin->getService()->createFieldLayoutFromConfig($this->_withoutUids($blockType['fieldLayout']), NeoBlock::class);

                // Have to save it now, and apply the ID to the blockType, as Neo won't save it for us
                // due to it relying on building the field layout with `assembleLayoutFromPost` which is impossible
                // for us to use in this circumstance.
                Craft::$app->getFields()->saveLayout($fieldLayout);
                $this->_created['layoutIds'][] = $fieldLayout->id;

                // Remove the field layout config and apply the ID
                unset($settings['blockTypes'][$i]['fieldLayout']);
                $settings['blockTypes'][$i]['fieldLayoutId'] = $fieldLayout->id;
            }
        }

        return $settings;
    }

    public function processPosition($fieldInfo): array
    {
        $settings = $fieldInfo['settings'];

        // Position field can't handle numbers for the toggle switches (this is probably incorrect in the plugin).
        // Exports before 4.0.14 wrote these as numbers, so keep converting them for older files.
        if (isset($settings['options'])) {
            foreach ($settings['options'] as $key => $value) {
                $settings['options'][$key] = (string)$value;
            }
        }

        return $settings;
    }

    public function processCkEditor($fieldInfo): array
    {
        $settings = $fieldInfo['settings'] ?? [];
        $ckeConfigData = $settings['ckeConfig'] ?? null;

        if ($ckeConfigData === null) {
            return $settings;
        }

        // CKEditor 5 removed shared configs and keeps their settings on each field, so map an
        // exported CKEditor 4 config onto the field. Settings the export already has on the field win.
        if (!class_exists(CkeConfig::class)) {
            unset($settings['ckeConfig']);

            if (is_array($ckeConfigData)) {
                foreach (self::CKEDITOR_FIELD_SETTINGS as $attribute) {
                    if (array_key_exists($attribute, $ckeConfigData) && !array_key_exists($attribute, $settings)) {
                        $settings[$attribute] = $ckeConfigData[$attribute];
                    }
                }
            }

            return $settings;
        }

        // Get or create the config from its UID
        $ckeConfigUid = is_array($ckeConfigData) ? ($ckeConfigData['uid'] ?? null) : null;

        if ($ckeConfigUid) {
            try {
                $ckeConfig = CkEditor::getInstance()->getCkeConfigs()->getByUid($ckeConfigUid);
            } catch (Throwable) {
                $ckeConfig = null;
            }

            if (!$ckeConfig) {
                $ckeConfig = new CkeConfig(ComponentHelper::cleanseConfig($ckeConfigData));

                CkEditor::getInstance()->getCkeConfigs()->save($ckeConfig);

                $ckeConfigUid = $ckeConfig->uid;
                $this->_created['ckeConfigUids'][] = $ckeConfigUid;
            }

            $settings['ckeConfig'] = $ckeConfigUid;
        }

        return $settings;
    }

    public function getData($json)
    {
        try {
            $data = Json::decode($json, true, 512);
        } catch (InvalidArgumentException $e) {
            FieldManager::error('Could not parse JSON data - {error}.', ['error' => $e->getMessage()]);

            return false;
        }

        if ($data === null) {
            FieldManager::error('Could not parse JSON data - {error}.', ['error' => json_last_error_msg()]);

            return false;
        }

        if (!is_array($data)) {
            FieldManager::error('Could not parse JSON data - expected an object or array.');

            return false;
        }

        return array_values(ComponentHelper::cleanseConfig($data));
    }


    // Private Methods
    // =========================================================================

    /**
     * Imports one field, creating what it depends on only after its own name and handle validate.
     *
     * @return array The field's errors, empty on success.
     */
    private function _importField(array $fieldInfo): array
    {
        $fieldsService = Craft::$app->getFields();
        $type = $fieldInfo['type'];
        $settings = $fieldInfo['settings'] ?? [];

        if (is_string($settings)) {
            $decodedSettings = Json::decode($settings);
            $settings = is_array($decodedSettings) ? $decodedSettings : [];
        }

        if (!is_array($settings)) {
            $settings = [];
        }

        unset($settings['id'], $settings['uid']);
        $fieldInfo['settings'] = $settings;

        if ($type === self::TYPE_POSITION) {
            $settings = $this->processPosition($fieldInfo);
        }

        if ($type === self::TYPE_CKEDITOR) {
            $settings = $this->processCkEditor($fieldInfo);
        }

        $fieldConfig = [
            'name' => $fieldInfo['name'] ?? '',
            'handle' => $fieldInfo['handle'] ?? '',
            'instructions' => $fieldInfo['instructions'] ?? '',
            'searchable' => (bool)($fieldInfo['searchable'] ?? true),
            'translationMethod' => $fieldInfo['translationMethod'] ?? '',
            'translationKeyFormat' => $fieldInfo['translationKeyFormat'] ?? '',
            'type' => $type,
        ];

        // Check the field's own name and handle before creating anything it depends on.
        $probe = $fieldsService->createField($fieldConfig);

        if (!FieldManager::$plugin->getService()->validateNameAndHandle($probe)) {
            return $probe->getErrors();
        }

        // Matrix entry types and Neo layouts are created now, so they only exist for a field that can be saved.
        if (in_array($type, [self::TYPE_MATRIX, self::TYPE_SUPER_TABLE], true)) {
            $entryTypes = $settings['entryTypes'] ?? [];
            $settings['entryTypes'] = $this->_createEntryTypes($fieldInfo, is_array($entryTypes) ? $entryTypes : []);
        }

        if ($type === self::TYPE_NEO) {
            $settings = $this->processNeo(['settings' => $settings] + $fieldInfo);
        }

        $field = $fieldsService->createField($fieldConfig + ['settings' => $settings]);

        // Send off to Craft's native fieldSave service for heavy lifting.
        if ($fieldsService->saveField($field)) {
            return [];
        }

        return $this->_collectErrors($field);
    }

    /**
     * @return array Usage configs for `Matrix::setEntryTypes()`.
     */
    private function _createEntryTypes(array $fieldInfo, array $entryTypes): array
    {
        $usages = [];
        $service = FieldManager::$plugin->getService();

        foreach ($entryTypes as $entryTypeInfo) {
            if (!is_array($entryTypeInfo)) {
                continue;
            }

            $fieldLayoutConfig = is_array($entryTypeInfo['fieldLayout'] ?? null) ? $entryTypeInfo['fieldLayout'] : [];
            $this->_warnAboutMissingFields($fieldInfo, $entryTypeInfo['name'] ?? '', $fieldLayoutConfig);

            $entryType = new EntryType([
                'name' => $entryTypeInfo['name'] ?? '',
                // A handle that's already taken gets the lowest free number, e.g. "textBlock2".
                'handle' => $service->getAvailableEntryTypeHandle((string)($entryTypeInfo['handle'] ?? '')),
            ]);

            $entryType->setFieldLayout(FieldLayout::createFromConfig($this->_withoutUids($fieldLayoutConfig)));

            if (!Craft::$app->getEntries()->saveEntryType($entryType)) {
                throw new InvalidArgumentException(Craft::t('field-manager', 'Couldn’t create the “{name}” entry type: {error}', [
                    'name' => $entryType->name,
                    'error' => implode(' ', $entryType->getFirstErrors()),
                ]));
            }

            $this->_created['entryTypes'][] = $entryType;
            $usages[] = ['id' => $entryType->id];
        }

        return $usages;
    }

    private function _collectErrors(FieldInterface $field): array
    {
        $errors = $field->getErrors();

        if ($field instanceof Matrix) {
            foreach ($field->getEntryTypes() as $entryType) {
                foreach ($entryType->getCustomFields() as $entryTypeField) {
                    if ($entryTypeField->hasErrors()) {
                        $errors[$entryTypeField->handle] = $entryTypeField->getErrors();
                    }
                }
            }
        }

        return $errors;
    }

    /**
     * Records a warning when a nested layout refers to fields this install doesn't have. Craft leaves
     * those fields out of the layout, so the import would otherwise look complete when it isn't.
     */
    private function _warnAboutMissingFields(array $fieldInfo, string $layoutName, array $layoutConfig): void
    {
        $missing = 0;

        foreach (($layoutConfig['tabs'] ?? []) as $tab) {
            foreach ((is_array($tab) ? ($tab['elements'] ?? []) : []) as $element) {
                $fieldUid = is_array($element) ? ($element['fieldUid'] ?? null) : null;

                if (is_string($fieldUid) && !Craft::$app->getFields()->getFieldByUid($fieldUid)) {
                    $missing++;
                }
            }
        }

        if ($missing) {
            $this->_warnings[] = Craft::t('field-manager', '{field}: {count, plural, =1{# field} other{# fields}} in “{layout}” aren’t on this site, so they were left out of its layout. Import those fields first, then import this one again.', [
                'field' => $fieldInfo['name'] ?? ($fieldInfo['handle'] ?? ''),
                'count' => $missing,
                'layout' => $layoutName,
            ]);
        }
    }

    /**
     * Clears tab and element UIDs so an imported layout never claims the exporting site's UIDs.
     */
    private function _withoutUids(array $layoutConfig): array
    {
        $layoutConfig = ComponentHelper::cleanseConfig($layoutConfig);

        if (isset($layoutConfig['tabs']) && is_array($layoutConfig['tabs'])) {
            foreach ($layoutConfig['tabs'] as $tabKey => $tab) {
                if (!is_array($tab)) {
                    unset($layoutConfig['tabs'][$tabKey]);

                    continue;
                }

                $layoutConfig['tabs'][$tabKey]['uid'] = null;

                foreach ((is_array($tab['elements'] ?? null) ? $tab['elements'] : []) as $elementKey => $element) {
                    if (is_array($element)) {
                        $layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['uid'] = null;
                        $layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['dateAdded'] = null;
                    }
                }
            }
        }

        unset($layoutConfig['id'], $layoutConfig['uid']);

        return $layoutConfig;
    }

    /**
     * Removes what was created for a field that then failed to save.
     */
    private function _rollBack(): void
    {
        FieldManager::$plugin->getService()->deleteEntryTypes($this->_created['entryTypes'] ?? []);

        foreach (($this->_created['layoutIds'] ?? []) as $layoutId) {
            try {
                Craft::$app->getFields()->deleteLayoutById($layoutId);
            } catch (Throwable $e) {
                FieldManager::error('Could not remove field layout {id} after a failed import - {error}.', ['id' => $layoutId, 'error' => $e->getMessage()]);
            }
        }

        foreach (($this->_created['ckeConfigUids'] ?? []) as $uid) {
            try {
                CkEditor::getInstance()->getCkeConfigs()->delete($uid);
            } catch (Throwable $e) {
                FieldManager::error('Could not remove CKEditor config {uid} after a failed import - {error}.', ['uid' => $uid, 'error' => $e->getMessage()]);
            }
        }

        $this->_created = [];
    }

    private function _fieldTypeName(mixed $type): string
    {
        if (!is_string($type) || $type === '') {
            return '';
        }

        if (in_array($type, Craft::$app->getFields()->getAllFieldTypes(), true)) {
            return $type::displayName();
        }

        return $this->_shortClassName($type);
    }

    /**
     * Lists the elements of an exported field layout config without instantiating anything from it.
     */
    private function _layoutRows(mixed $config): array
    {
        $rows = [];

        if (!is_array($config)) {
            return $rows;
        }

        $fields = Craft::$app->getFields();

        foreach (($config['tabs'] ?? []) as $tab) {
            foreach ((is_array($tab) ? ($tab['elements'] ?? []) : []) as $element) {
                if (!is_array($element)) {
                    continue;
                }

                $elementType = is_string($element['type'] ?? null) ? $element['type'] : '';

                if ($elementType === CustomField::class) {
                    $field = is_string($element['fieldUid'] ?? null) ? $fields->getFieldByUid($element['fieldUid']) : null;

                    $rows[] = [
                        'name' => $field ? (($element['label'] ?? null) ?: $field->name) : Craft::t('field-manager', 'Field not on this site'),
                        'handle' => $field ? (($element['handle'] ?? null) ?: $field->handle) : '',
                        'type' => $field ? $field::displayName() : '',
                        'missing' => !$field,
                    ];

                    continue;
                }

                $label = $this->_shortClassName($elementType);

                $rows[] = [
                    'name' => is_string($element['label'] ?? null) && $element['label'] !== '' ? $element['label'] : $label,
                    'handle' => '',
                    'type' => $label,
                    'missing' => false,
                ];
            }
        }

        return $rows;
    }

    private function _shortClassName(string $class): string
    {
        $parts = explode('\\', $class);

        return (string)array_pop($parts);
    }
}
