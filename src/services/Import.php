<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\base\FieldHandlerInterface;
use verbb\fieldmanager\integrations\fields\ContentBlock;
use verbb\fieldmanager\integrations\fields\CkEditor as CkEditorHandler;
use verbb\fieldmanager\integrations\fields\Matrix as MatrixHandler;
use verbb\fieldmanager\integrations\fields\Neo as NeoHandler;
use verbb\fieldmanager\integrations\fields\Position as PositionHandler;
use verbb\fieldmanager\models\FieldContext;
use verbb\fieldmanager\models\ImportPlan;
use verbb\fieldmanager\models\ImportPlanItem;
use verbb\fieldmanager\models\ImportResult;

use Craft;
use craft\base\Field;
use craft\base\FieldInterface;
use craft\base\FieldLayoutElement;
use craft\ckeditor\Field as CkEditorField;
use craft\fieldlayoutelements\CustomField;
use craft\fields\BaseRelationField;
use craft\fields\Color;
use craft\fields\Matrix;
use craft\helpers\ArrayHelper;
use craft\helpers\Component as ComponentHelper;
use craft\helpers\Json;
use craft\helpers\StringHelper;
use craft\models\EntryType;
use craft\models\FieldLayout;
use craft\models\FieldLayoutTab;

use yii\base\Component;
use yii\base\InvalidArgumentException;
use yii\base\UnknownPropertyException;

use Throwable;

use benf\neo\Field as NeoField;

class Import extends Component
{
    // Constants
    // =========================================================================

    public const TYPE_MATRIX = 'craft\fields\Matrix';
    public const TYPE_SUPER_TABLE = 'verbb\supertable\fields\SuperTableField';
    public const TYPE_NEO = 'benf\neo\Field';
    public const TYPE_CKEDITOR = 'craft\ckeditor\Field';
    public const TYPE_POSITION = 'rias\positionfieldtype\fields\Position';

    // Settings holding nested definitions, which a settings comparison describes separately.
    private const NESTED_SETTINGS = ['entryTypes', 'blockTypes', 'groups', 'fieldLayouts', 'ckeConfig'];

    // Settings later Craft 5 releases added with a different default for new fields, and the value Craft gives fields that were
    // there before. Craft only does that for fields with an ID.
    private const ADDED_SETTINGS = [
        'craft\fields\Color' => ['allowCustomColors' => true, 'fullGraphqlData' => false],
        'craft\fields\Entries' => ['showUnpermittedSections' => true, 'showUnpermittedEntries' => true],
        'craft\fields\Icon' => ['includeProIcons' => true, 'fullGraphqlData' => false],
        'craft\fields\Link' => ['fullGraphqlData' => false],
    ];

    // What settings added in later Craft 5 releases are for new fields and layouts. A file from a later release can have them,
    // and leaving one out only needs mentioning when it was changed. An empty value doesn't either, unless it's listed here.
    private const LATER_SETTING_DEFAULTS = [
        'allowCustomAlpha' => false,
        'allowCustomColors' => false,
        'allowLineBreaksInTitles' => false,
        'cardThumbAlignment' => 'end',
        'customOptions' => false,
        'defaultIndexViewMode' => 'cards',
        'defaultPlacement' => 'end',
        'enableVersioning' => false,
        'fullGraphqlData' => true,
        'headingLevels' => [1, 2, 3, 4, 5, 6],
        'iconSets' => ['fontawesome'],
        'imageMode' => 'img',
        'includeProIcons' => false,
        'parseEmbeds' => false,
        'showLabelField' => false,
        'showLabelsInCards' => false,
        'showSearchInput' => true,
        'showUnpermittedEntries' => false,
        'showUnpermittedSections' => false,
        'sourceEditingGroups' => ['__ADMINS__'],
        'static' => false,
        'templateMode' => 'site',
        'toolbar' => ['heading', '|', 'bold', 'italic', 'link'],
        'uiLabelFormat' => '{title}',
    ];

    // These only record something about the site they're from, or are changed into other settings by an import.
    private const UNNAMED_SETTINGS = ['ckeConfig', 'dateAdded', 'oldFieldUid'];

    // How long an import waits on its Review step, in seconds.
    private const PENDING_IMPORT_DURATION = 86400;


    // Properties
    // =========================================================================

    private array $_warnings = [];
    private ?FieldContext $_context = null;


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

            // Matrix (and Super Table 4) entry types, and Neo block types, can each be left out and renamed.
            // They're only created later, once the field itself is known to be valid.
            $nestedKey = match ($data[$key]['type'] ?? null) {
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

    /**
     * Imports each field as a new field. Use `createPlan()` and `applyPlan()` to compare with existing fields first.
     *
     * @return array Field handle => errors, for the fields that weren't imported.
     */
    public function import(array $fields): array
    {
        $context = new FieldContext();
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

            [$fieldErrors] = $this->_saveField($fieldInfo, $context);

            if ($fieldErrors) {
                $errors[$handle] = $fieldErrors;
            }
        }

        $this->_warnings = $context->warnings;

        return $errors;
    }

    /**
     * Compares exported fields with this install and works out what importing each one would do.
     */
    public function createPlan(array $data, array $created = []): ImportPlan
    {
        $fieldsService = Craft::$app->getFields();
        $handlers = FieldManager::$plugin->getFieldHandlers();
        $sourceUids = [];
        $handlesInFile = [];

        foreach ($data as $fieldInfo) {
            if (is_array($fieldInfo) && is_string($fieldInfo['uid'] ?? null)) {
                $sourceUids[$fieldInfo['uid']] = true;
            }

            if (is_array($fieldInfo) && is_string($fieldInfo['handle'] ?? null)) {
                $handlesInFile[] = $fieldInfo['handle'];
            }
        }

        $items = [];
        $fieldHandles = $this->_fieldHandles($data);

        foreach ($data as $key => $fieldInfo) {
            if (!is_array($fieldInfo)) {
                continue;
            }

            $type = is_string($fieldInfo['type'] ?? null) ? $fieldInfo['type'] : '';
            $settings = $this->_normaliseSettings($fieldInfo['settings'] ?? []);

            $item = new ImportPlanItem([
                'key' => $key,
                'name' => (string)($fieldInfo['name'] ?? ''),
                'handle' => (string)($fieldInfo['handle'] ?? ''),
                'type' => $type,
                'typeName' => $this->_fieldTypeName($type),
                'sourceUid' => is_string($fieldInfo['uid'] ?? null) ? $fieldInfo['uid'] : null,
                'data' => $fieldInfo,
                'strippedSettings' => $this->_getStrippedSettings($fieldInfo),
            ]);

            if ($issue = $this->getImportIssue($fieldInfo)) {
                $item->status = ImportPlanItem::STATUS_BLOCKED;
                $item->issue = $issue;
                $item->actions = [ImportPlanItem::ACTION_SKIP];
                // Layouts that use this field still find it if it's already here.
                $item->existingFieldId = $item->sourceUid ? $fieldsService->getFieldByUid($item->sourceUid)?->id : null;
                $items[] = $item;

                continue;
            }

            $handler = $handlers->getHandler($type);
            $item->code = $handler->getCode($fieldInfo, $settings);

            foreach ($handler->getNestedLayouts($settings) as $nestedKey => $nested) {
                $item->nested[$nestedKey] = ['name' => $nested['name'], 'rows' => $this->_layoutRows($nested['fieldLayout'], $data)];
            }

            $item->dependencies = array_values(array_filter($handler->getDependencyUids($settings), static fn(string $uid) => isset($sourceUids[$uid])));

            // A field that an earlier try at this import created is the same field, though its UID is new.
            $byCreated = isset($created[$key]) ? $fieldsService->getFieldByUid($created[$key]) : null;
            $byUid = $byCreated ?? ($item->sourceUid ? $fieldsService->getFieldByUid($item->sourceUid) : null);
            $byHandle = $item->handle !== '' ? $fieldsService->getFieldByHandle($item->handle) : null;

            // The field here that an update would change. Settings are compared as they'd be saved to it.
            $matched = $byUid && $byUid::class === $type ? $byUid : ($byHandle && $byHandle::class === $type ? $byHandle : null);
            $newWarnings = [];
            $this->_settingsForSite($fieldInfo, $settings, null, $newWarnings);
            $removed = [];
            $settings = $this->_settingsForSite($fieldInfo, $settings, $matched, $item->warnings, $removed);

            if ($this->_getLaterCraftVersion($fieldInfo)) {
                $unknown = [];
                $settings = $this->_removeUnknownSettings($type, $settings, $unknown);

                // Another plugin's handler can use settings the field type doesn't have, which only shows on import.
                $removed += str_starts_with($handler::class, 'verbb\\fieldmanager\\') ? $unknown : [];
            }

            $item->warnings = [...$this->_getRemovedWarnings($removed), ...$item->warnings];
            $item->keptSettings = $matched ? array_keys($this->_getKeptSettings($fieldInfo, $settings, $matched)) : [];

            if ($byUid && $byUid::class === $type) {
                // The same field, exported from this install or a copy of it.
                $item->existingFieldId = $byUid->id;
                $item->existingFieldName = $byUid->name;
                $item->matchedBy = $byCreated ? 'created' : 'uid';
                $item->diff = $this->_compareWithField($fieldInfo, $settings, $byUid, $fieldHandles);
                $item->keptEntryTypes = $this->_keptEntryTypes($settings, $byUid, $fieldHandles);
                $item->keptBlockTypes = $this->_keptBlockTypes($settings, $byUid);
                $item->changes = array_column($item->diff, 'setting');
                $item->status = $item->changes ? ImportPlanItem::STATUS_CHANGED : ImportPlanItem::STATUS_UNCHANGED;
                // It can also come in as a copy beside the field here, under a free handle.
                $item->suggestedHandle = $this->_availableFieldHandle($item->handle, $handlesInFile);
                $item->actions = $item->changes
                    ? [ImportPlanItem::ACTION_MAP, ImportPlanItem::ACTION_UPDATE, ImportPlanItem::ACTION_CREATE, ImportPlanItem::ACTION_SKIP]
                    : [ImportPlanItem::ACTION_MAP, ImportPlanItem::ACTION_CREATE, ImportPlanItem::ACTION_SKIP];

                // Other fields in the file still need the one here, so keeping it is the only way to leave it alone.
                if ($byCreated) {
                    $item->actions = array_values(array_diff($item->actions, [ImportPlanItem::ACTION_SKIP]));
                }
            } elseif ($byHandle) {
                // A different field already uses this handle.
                $item->existingFieldId = $byHandle->id;
                $item->existingFieldName = $byHandle->name;
                $item->matchedBy = 'handle';
                $item->status = ImportPlanItem::STATUS_CONFLICT;
                $item->suggestedHandle = $this->_availableFieldHandle($item->handle, $handlesInFile);

                if ($byHandle::class === $type) {
                    $item->diff = $this->_compareWithField($fieldInfo, $settings, $byHandle, $fieldHandles);
                    $item->keptEntryTypes = $this->_keptEntryTypes($settings, $byHandle, $fieldHandles);
                    $item->keptBlockTypes = $this->_keptBlockTypes($settings, $byHandle);
                    $item->changes = array_column($item->diff, 'setting');
                    $item->actions = [ImportPlanItem::ACTION_CREATE, ImportPlanItem::ACTION_MAP, ImportPlanItem::ACTION_UPDATE, ImportPlanItem::ACTION_SKIP];
                } else {
                    $item->actions = [ImportPlanItem::ACTION_CREATE, ImportPlanItem::ACTION_SKIP];
                }
            } else {
                $item->status = ImportPlanItem::STATUS_NEW;
                $item->actions = [ImportPlanItem::ACTION_CREATE, ImportPlanItem::ACTION_SKIP];
            }

            // A new field can also be created beside the one here, which may need something else said.
            if ($item->status !== ImportPlanItem::STATUS_UNCHANGED) {
                $item->warnings = array_values(array_unique([...$item->warnings, ...$newWarnings]));
            }

            $items[] = $item;
        }

        $items = $this->_orderByDependencies($items);

        return new ImportPlan(['items' => $items, 'hash' => $this->_planHash($items), 'created' => $created]);
    }

    /**
     * Applies an import plan.
     *
     * @param array $decisions Plan item key => `['action' => string, 'name' => ?string, 'handle' => ?string]`.
     * Items without a decision take their default action.
     * @param bool $allowCode Whether the person importing has checked the code the plan lists (`ImportPlanItem::$code`).
     * Without it, fields with code aren't created or updated.
     */
    public function applyPlan(ImportPlan $plan, array $decisions = [], bool $allowCode = false): ImportResult
    {
        $result = new ImportResult();

        $data = [];

        // Each field keeps its key from the file, which the hash includes, even if the plan moved it.
        foreach ($plan->items as $item) {
            $data[$item->key] = $item->data;
        }

        // The plan was worked out against the fields as they were; if any it relies on changed since, stop.
        if ($plan->hash !== $this->_planHash($this->createPlan($data, $plan->created)->items)) {
            $result->error = Craft::t('field-manager', 'Fields on this site changed after the import was prepared. Review the import again.');

            return $result;
        }

        $fieldsService = Craft::$app->getFields();
        $context = new FieldContext(['reuseExistingEntryTypes' => true]);

        foreach ($plan->items as $item) {
            $decision = is_array($decisions[$item->key] ?? null) ? $decisions[$item->key] : [];
            $action = is_string($decision['action'] ?? null) ? $decision['action'] : $item->getDefaultAction();

            if (!in_array($action, $item->actions, true)) {
                $result->failed[$item->key] = [Craft::t('field-manager', '“{action}” isn’t available for this field.', ['action' => $action])];

                continue;
            }

            if ($action === ImportPlanItem::ACTION_SKIP) {
                $result->applied[$item->key] = ['action' => $action, 'fieldId' => null, 'handle' => $item->handle, 'name' => $item->name];

                continue;
            }

            $existing = $item->existingFieldId ? $fieldsService->getFieldById($item->existingFieldId) : null;

            // Code from another site only runs here once someone has read it and said so.
            if ($item->code && !$allowCode && in_array($action, [ImportPlanItem::ACTION_CREATE, ImportPlanItem::ACTION_UPDATE], true)) {
                $result->failed[$item->key] = [Craft::t('field-manager', 'This field includes code that would run on this site. Check the code, then confirm you trust it to import this field.')];

                continue;
            }

            if ($action === ImportPlanItem::ACTION_MAP) {
                if ($existing && $item->sourceUid) {
                    $context->uidMap[$item->sourceUid] = $existing->uid;
                }

                // An earlier try created this field, perhaps without one that has only worked now.
                if ($existing && $item->matchedBy === 'created') {
                    $handler = FieldManager::$plugin->getFieldHandlers()->getHandler($existing);
                    $wanted = array_intersect_key($context->uidMap, array_flip($item->dependencies));
                    $missing = array_unique(array_diff($wanted, $handler->getDependencyUids($handler->exportSettings($existing, $existing->getSettings()))));

                    if ($missing) {
                        $context->warnings[] = Craft::t('field-manager', '{field} was created without {fields}. Add {count, plural, =1{it} other{them}} to its layouts in Craft.', [
                            'field' => $existing->name,
                            'fields' => implode(', ', array_map(static fn(string $uid) => $fieldsService->getFieldByUid($uid)?->name ?? $uid, $missing)),
                            'count' => count($missing),
                        ]);
                    }
                }

                $result->applied[$item->key] = ['action' => $action, 'fieldId' => $existing?->id, 'handle' => $existing?->handle ?? $item->handle, 'name' => $existing?->name ?? $item->name];

                continue;
            }

            $fieldInfo = $item->data;
            $fieldInfo['name'] = is_string($decision['name'] ?? null) && $decision['name'] !== '' ? $decision['name'] : $item->name;

            if ($action === ImportPlanItem::ACTION_UPDATE) {
                $fieldInfo['handle'] = $existing?->handle ?? $item->handle;
            } else {
                $fieldInfo['handle'] = is_string($decision['handle'] ?? null) && $decision['handle'] !== '' ? $decision['handle'] : ($item->suggestedHandle ?? $item->handle);
            }

            [$errors, $field] = $this->_saveField($fieldInfo, $context, $action === ImportPlanItem::ACTION_UPDATE ? $existing : null);

            if ($errors) {
                $result->failed[$item->key] = $this->_flattenErrors($errors);

                continue;
            }

            if ($item->sourceUid) {
                $context->uidMap[$item->sourceUid] = $field->uid;
            }

            $result->applied[$item->key] = ['action' => $action, 'fieldId' => $field->id, 'handle' => $field->handle, 'name' => $field->name];
        }

        $result->warnings = $context->warnings;
        FieldManager::$plugin->getUsage()->reset();

        return $result;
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

        return FieldManager::$plugin->getFieldHandlers()->getHandler($type)->getImportIssue($fieldInfo);
    }

    /**
     * Prepares what the legacy import screen shows for each exported field: why it can't be imported, its
     * type's name, and the fields in each Matrix entry type or Neo block type. Nothing is instantiated from
     * the import data, and only field types registered on this install are resolved.
     *
     * @return array<int|string, array{issue: ?string, typeName: string, nested: array<int|string, array>}>
     */
    public function getMapData(array $fields): array
    {
        $mapData = [];
        $handlers = FieldManager::$plugin->getFieldHandlers();

        foreach ($fields as $index => $field) {
            if (!is_array($field)) {
                continue;
            }

            $type = is_string($field['type'] ?? null) ? $field['type'] : '';
            $issue = $this->getImportIssue($field);
            $nested = [];

            if (!$issue) {
                foreach ($handlers->getHandler($type)->getNestedLayouts($this->_normaliseSettings($field['settings'] ?? [])) as $typeKey => $nestedType) {
                    $nested[$typeKey] = $this->_layoutRows($nestedType['fieldLayout'], []);
                }
            }

            $mapData[$index] = [
                'issue' => $issue,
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
     * @deprecated in 4.1.0. Craft 4 Matrix exports are no longer imported, so there's nothing to process.
     */
    public function processMatrix($fieldInfo): array
    {
        return (array)($fieldInfo['settings'] ?? []);
    }

    /**
     * @deprecated in 4.1.0. Super Table 4 fields are imported as Matrix fields.
     */
    public function processSuperTable($fieldInfo): array
    {
        return (array)($fieldInfo['settings'] ?? []);
    }

    /**
     * @deprecated in 4.2.0. Neo imports are prepared by the Neo field handler.
     */
    public function processNeo($fieldInfo): array
    {
        return (new NeoHandler())->prepareImport($fieldInfo, (array)($fieldInfo['settings'] ?? []), $this->_context ?? new FieldContext());
    }

    /**
     * @deprecated in 4.2.0. Position imports are prepared by the Position field handler.
     */
    public function processPosition($fieldInfo): array
    {
        return (new PositionHandler())->prepareImport($fieldInfo, (array)($fieldInfo['settings'] ?? []), new FieldContext());
    }

    /**
     * @deprecated in 4.2.0. CKEditor imports are prepared by the CKEditor field handler.
     */
    public function processCkEditor($fieldInfo): array
    {
        return (new CkEditorHandler())->prepareImport($fieldInfo, (array)($fieldInfo['settings'] ?? []), $this->_context ?? new FieldContext());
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

    /**
     * Keeps an import's data while it's reviewed, so the Review step has its own URL and survives a refresh. Each
     * import belongs to the user who started it, and is kept for a day.
     *
     * @return string The import's ID, for `getPendingImport()`.
     */
    public function savePendingImport(array $data, ?string $fileName): string
    {
        $id = StringHelper::randomString(16);
        Craft::$app->getCache()->set($this->_pendingImportKey($id), ['data' => $data, 'fileName' => $fileName], self::PENDING_IMPORT_DURATION);

        return $id;
    }

    /**
     * Returns an import saved by `savePendingImport()`, as `['data' => array, 'fileName' => ?string]`, or `null` if
     * it's expired or belongs to someone else.
     */
    public function getPendingImport(string $id): ?array
    {
        if (!preg_match('/^[a-zA-Z0-9]{16}$/', $id)) {
            return null;
        }

        $pending = Craft::$app->getCache()->get($this->_pendingImportKey($id));

        return is_array($pending) && is_array($pending['data'] ?? null) ? $pending : null;
    }

    /**
     * Remembers which fields a partly failed import created, so reviewing it again doesn't offer to create them twice.
     */
    public function savePendingImportResult(string $id, ImportResult $result): void
    {
        if (!$pending = $this->getPendingImport($id)) {
            return;
        }

        foreach ($result->applied as $key => $applied) {
            if ($applied['action'] === ImportPlanItem::ACTION_CREATE && ($field = Craft::$app->getFields()->getFieldById($applied['fieldId']))) {
                $pending['created'][$key] = $field->uid;
            }
        }

        Craft::$app->getCache()->set($this->_pendingImportKey($id), $pending, self::PENDING_IMPORT_DURATION);
    }

    public function deletePendingImport(string $id): void
    {
        Craft::$app->getCache()->delete($this->_pendingImportKey($id));
    }


    // Private Methods
    // =========================================================================

    /**
     * Saves one imported field, creating what it depends on only after its own name and handle validate,
     * and removing those again if the field fails to save.
     *
     * @return array{0: array, 1: ?FieldInterface} The field's errors (empty on success), and the saved field.
     */
    private function _saveField(array $fieldInfo, FieldContext $context, ?FieldInterface $existing = null): array
    {
        $fieldsService = Craft::$app->getFields();
        $cloning = FieldManager::$plugin->getCloning();
        $type = $fieldInfo['type'];
        $handler = FieldManager::$plugin->getFieldHandlers()->getHandler($type);
        $settings = $this->_normaliseSettings($fieldInfo['settings'] ?? []);

        $fieldConfig = [
            'name' => $fieldInfo['name'] ?? '',
            'handle' => $fieldInfo['handle'] ?? '',
            'instructions' => $fieldInfo['instructions'] ?? '',
            'searchable' => (bool)($fieldInfo['searchable'] ?? true),
            'translationMethod' => $fieldInfo['translationMethod'] ?? '',
            'translationKeyFormat' => $fieldInfo['translationKeyFormat'] ?? '',
            'type' => $type,
        ];

        // Files from before Field Manager exported these leave the existing field's values alone.
        foreach (Cloning::newerFieldAttributes() as $attribute) {
            $value = array_key_exists($attribute, $fieldInfo) ? $fieldInfo[$attribute] : $existing?->$attribute;
            $fieldConfig[$attribute] = is_scalar($value) && $value !== '' ? (string)$value : null;
        }

        // An update keeps the existing field's identity, so its content and references stay attached.
        if ($existing) {
            $fieldConfig += [
                'id' => $existing->id,
                'uid' => $existing->uid,
                'context' => $existing->context,
                'columnSuffix' => $existing->columnSuffix,
            ];
        }

        $probe = $fieldsService->createField($fieldConfig);

        if (!$cloning->validateNameAndHandle($probe)) {
            $this->_logFailure($fieldInfo, $probe->getErrors());

            return [$probe->getErrors(), null];
        }

        $this->_context = $context;
        $context->existingField = $existing;
        $warnings = [];

        try {
            $removed = [];
            $settings = $handler->prepareImport($fieldInfo, $this->_settingsForSite($fieldInfo, $settings, $existing, $warnings, $removed), $context);

            // The handler can use settings the field type doesn't have, so this comes after it.
            if ($this->_getLaterCraftVersion($fieldInfo)) {
                $settings = $this->_removeUnknownSettings($type, $settings, $removed);
                $warnings = [...$this->_getRemovedWarnings($removed), ...$warnings];
            }

            $field = $fieldsService->createField($fieldConfig + ['settings' => $settings]);

            // Send off to Craft's native fieldSave service for heavy lifting.
            if ($fieldsService->saveField($field)) {
                $context->resetCreated();

                foreach ($warnings as $warning) {
                    $context->warnings[] = $field->name . ': ' . $warning;
                }

                return [[], $field];
            }

            // A field type can refuse to save without saying why.
            $errors = $this->_collectErrors($field) ?: ['type' => [Craft::t('field-manager', 'Couldn’t save the field.')]];
        } catch (Throwable $e) {
            $errors = ['type' => [$e->getMessage()]];

            if ($version = $this->_getLaterCraftVersion($fieldInfo)) {
                $errors['type'][] = Craft::t('field-manager', 'It was exported from Craft {version}, which is later than this site’s Craft {siteVersion}.', ['version' => $version, 'siteVersion' => Craft::$app->getVersion()]);
            }
        } finally {
            $this->_context = null;
            $context->existingField = null;
        }

        $cloning->rollBack($context);
        $this->_logFailure($fieldInfo, $errors);

        return [$errors, null];
    }

    /**
     * Returns the settings from the file as they'd be saved on this site, before any nested definitions are created.
     *
     * @param FieldInterface|null $existing The field being updated, or `null` for a new one.
     * @param string[] $warnings Filled with what to tell the person importing.
     * @param array<string, bool> $removed Filled with the names of what this Craft version doesn't have, as keys.
     */
    private function _settingsForSite(array $fieldInfo, array $settings, ?FieldInterface $existing, array &$warnings, array &$removed = []): array
    {
        $type = $fieldInfo['type'];

        $handler = FieldManager::$plugin->getFieldHandlers()->getHandler($type);

        if ($this->_getLaterCraftVersion($fieldInfo)) {
            $settings = $this->_removeLaterNestedSettings($type, $handler, $settings, $removed);
        }

        $settings = $this->_addMissingSettings($type, $settings, $existing);

        // From 5.3, a relation field's translation method says this instead.
        if (is_subclass_of($type, BaseRelationField::class) && !isset($settings['localizeRelations']) && isset($fieldInfo['translationMethod']) && in_array('localizeRelations', (new $type())->settingsAttributes(), true)) {
            $settings['localizeRelations'] = $fieldInfo['translationMethod'] !== Field::TRANSLATION_METHOD_NONE;
        }

        foreach ($existing ? $this->_getKeptSettings($fieldInfo, $settings, $existing) : [] as $path => $value) {
            ArrayHelper::setValue($settings, $path, $value);
        }

        // Handlers only have to implement the interface, which doesn't include this.
        return $handler instanceof FieldHandler ? $handler->replaceMissingReferences($settings, $existing, $warnings) : $settings;
    }

    /**
     * Returns the Craft version a field was exported from, if it's later than this site's.
     */
    private function _getLaterCraftVersion(array $fieldInfo): ?string
    {
        $version = $fieldInfo['_fieldManager']['craftVersion'] ?? null;

        return is_string($version) && version_compare($version, Craft::$app->getVersion(), '>') ? $version : null;
    }

    /**
     * Takes out what this Craft version doesn't have from the nested definitions in a field's settings, as it refuses a
     * layout with anything it doesn't know.
     *
     * @param array<string, bool> $removed Filled with the names of what was left out, as keys. Settings at their default aren't named.
     */
    private function _removeLaterNestedSettings(string $type, FieldHandlerInterface $handler, array $settings, array &$removed): array
    {
        $layouts = array_filter(array_column($handler->getNestedLayouts($settings), 'fieldLayout'));

        // Handlers keep layouts in different places, and some only pass them on to their plugin.
        $visit = function(array $config) use (&$visit, &$removed, $layouts): array {
            if (!in_array($config, $layouts, true) && !$this->_isLayoutConfig($config)) {
                return array_map(static fn(mixed $value) => is_array($value) ? $visit($value) : $value, $config);
            }

            foreach ((is_array($config['tabs'] ?? null) ? $config['tabs'] : []) as $tabKey => $tab) {
                if (!is_array($tab)) {
                    continue;
                }

                foreach ((is_array($tab['elements'] ?? null) ? $tab['elements'] : []) as $elementKey => $element) {
                    $type = is_array($element) && is_string($element['type'] ?? null) ? $element['type'] : '';

                    if (is_subclass_of($type, FieldLayoutElement::class)) {
                        $tab['elements'][$elementKey] = $this->_removeUnknownSettings($type, $element, $removed, ['type']);
                    } elseif ($type !== '' && !class_exists($type)) {
                        unset($tab['elements'][$elementKey]);
                        $removed[StringHelper::afterLast($type, '\\')] = true;
                    }
                }

                if (is_array($tab['elements'] ?? null)) {
                    $tab['elements'] = array_values($tab['elements']);
                }

                $config['tabs'][$tabKey] = $this->_removeUnknownSettings(FieldLayoutTab::class, $tab, $removed, ['elements']);
            }

            return $this->_removeUnknownSettings(FieldLayout::class, $config, $removed, ['tabs']);
        };

        $settings = array_map(static fn(mixed $value) => is_array($value) ? $visit($value) : $value, $settings);

        foreach ((is_a($type, Matrix::class, true) && is_array($settings['entryTypes'] ?? null) ? $settings['entryTypes'] : []) as $key => $entryType) {
            if (!is_array($entryType)) {
                continue;
            }

            if (is_array($entryType['settings'] ?? null)) {
                $settings['entryTypes'][$key]['settings'] = $this->_removeUnknownSettings(EntryType::class, $entryType['settings'], $removed);
            }

            // Groups of entry types came in 5.8.
            if (!empty($entryType['group']) && !property_exists(EntryType::class, 'group')) {
                unset($settings['entryTypes'][$key]['group']);
                $removed['group'] = true;
            }
        }

        return $settings;
    }

    /**
     * Whether a config is a field layout's, going by what its tabs have.
     */
    private function _isLayoutConfig(array $config): bool
    {
        foreach ((is_array($config['tabs'] ?? null) ? $config['tabs'] : []) as $tab) {
            if (!is_array($tab) || !is_array($tab['elements'] ?? null)) {
                continue;
            }

            if (FieldHandler::isUid($tab['uid'] ?? null)) {
                return true;
            }

            foreach ($tab['elements'] as $element) {
                if (is_array($element) && is_string($element['type'] ?? null) && is_subclass_of($element['type'], FieldLayoutElement::class)) {
                    return true;
                }
            }
        }

        return false;
    }

    /**
     * @param array<string, bool> $removed Filled with the names of settings that were changed from their default, as keys.
     */
    private function _removeUnknownSettings(string $class, array $settings, array &$removed, array $ignore = []): array
    {
        foreach ($settings as $setting => $value) {
            if (!is_string($setting) || in_array($setting, $ignore, true) || $this->_hasSetting($class, $setting, $value)) {
                continue;
            }

            unset($settings[$setting]);

            $isDefault = array_key_exists($setting, self::LATER_SETTING_DEFAULTS)
                ? $value === null || $value === self::LATER_SETTING_DEFAULTS[$setting]
                : $value === null || $value === '' || $value === [];

            if (!$isDefault && !in_array($setting, self::UNNAMED_SETTINGS, true)) {
                $removed[$setting] = true;
            }
        }

        return $settings;
    }

    private function _hasSetting(string $class, string $setting, mixed $value): bool
    {
        if (property_exists($class, $setting) || method_exists($class, 'set' . $setting)) {
            return true;
        }

        // A class can also take a setting under another name, and change it as it's created.
        try {
            Craft::$container->get($class, [], [$setting => $value]);
        } catch (UnknownPropertyException) {
            return false;
        } catch (Throwable) {
        }

        return true;
    }

    /**
     * @param array<string, bool> $removed
     * @return string[]
     */
    private function _getRemovedWarnings(array $removed): array
    {
        return $removed
            ? [Craft::t('field-manager', 'This site’s Craft or plugin versions don’t have everything in the file, so these are left out: {settings}.', ['settings' => implode(', ', array_keys($removed))])]
            : [];
    }

    /**
     * Fills in settings Craft has added since the file was exported, so the field works as it did there. An update keeps
     * the existing field's own value, as the file doesn't have one.
     */
    private function _addMissingSettings(string $type, array $settings, ?FieldInterface $existing): array
    {
        // Craft won't save a Color field that has neither colors to choose from nor custom ones, so an update can't keep that off.
        $needsCustomColors = $type === Color::class && empty($settings['palette']) && empty($settings['presets']);

        foreach (self::ADDED_SETTINGS[$type] ?? [] as $setting => $default) {
            if (!array_key_exists($setting, $settings) && property_exists($type, $setting)) {
                $keep = $existing instanceof $type && !($setting === 'allowCustomColors' && $needsCustomColors);
                $settings[$setting] = $keep ? $existing->$setting : $default;
            }
        }

        return $settings;
    }

    /**
     * Returns this site's values for settings the export left out because they looked like credentials, by dotted path.
     * Ones inside a list aren't included, as an item can be in another place here.
     */
    private function _getKeptSettings(array $fieldInfo, array $settings, FieldInterface $existing): array
    {
        $current = $existing->getSettings();
        $kept = [];

        foreach ($this->_getStrippedSettings($fieldInfo) as $path) {
            $keys = explode('.', $path);
            $setting = array_pop($keys);
            $parent = $settings;
            $value = $current;

            foreach ($keys as $key) {
                // Control panel forms number the items that haven't been saved yet as `new1` and so on.
                $parent = is_array($parent) && !preg_match('/^(new)?:?\d+$/', $key) ? ($parent[$key] ?? null) : null;
                $value = is_array($value) ? ($value[$key] ?? null) : null;
            }

            $value = is_array($value) ? ($value[$setting] ?? null) : null;

            if (is_array($parent) && is_string($value) && $value !== '' && in_array($parent[$setting] ?? null, [null, $value], true)) {
                $kept[$path] = $value;
            }
        }

        return $kept;
    }

    /**
     * @return string[]
     */
    private function _getStrippedSettings(array $fieldInfo): array
    {
        return array_values(array_filter((array)($fieldInfo['_fieldManager']['strippedSettings'] ?? []), 'is_string'));
    }

    private function _normaliseSettings(mixed $settings): array
    {
        if (is_string($settings)) {
            $settings = Json::decodeIfJson($settings);
        }

        if (!is_array($settings)) {
            return [];
        }

        // Settings exported as a JSON string weren't decoded when the file was cleansed.
        $settings = ComponentHelper::cleanseConfig($settings);
        unset($settings['id'], $settings['uid']);

        return $settings;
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

    private function _flattenErrors(array $errors): array
    {
        $messages = [];

        array_walk_recursive($errors, static function($message) use (&$messages) {
            if (is_string($message) && $message !== '') {
                $messages[] = $message;
            }
        });

        return array_values(array_unique($messages));
    }

    private function _logFailure(array $fieldInfo, array $errors): void
    {
        FieldManager::error('Could not import {name} - {errors}.', [
            'name' => $fieldInfo['name'] ?? ($fieldInfo['handle'] ?? ''),
            'errors' => print_r($errors, true),
        ]);
    }

    /**
     * Lists the settings an imported field would change on an existing one, with both values.
     *
     * @param array $settings From `_settingsForSite()`.
     */
    private function _compareWithField(array $fieldInfo, array $settings, FieldInterface $field, array $fieldHandles): array
    {
        $changes = [];

        // Craft gives a field a translation method it supports in place of one it doesn't.
        $translationMethods = $field::supportedTranslationMethods() ?: [Field::TRANSLATION_METHOD_NONE];

        if (array_key_exists('translationMethod', $fieldInfo) && !in_array($fieldInfo['translationMethod'], $translationMethods, true)) {
            $fieldInfo['translationMethod'] = reset($translationMethods);
        }

        foreach (['name', 'instructions', 'searchable', 'translationMethod', 'translationKeyFormat', ...Cloning::newerFieldAttributes()] as $attribute) {
            if (array_key_exists($attribute, $fieldInfo) && $this->_canonical($fieldInfo[$attribute]) !== $this->_canonical($field->$attribute)) {
                $changes[] = ['setting' => $attribute, 'here' => $this->_displayValue($field->$attribute), 'file' => $this->_displayValue($fieldInfo[$attribute])];
            }
        }

        $current = $field->getSettings();

        foreach ($settings as $key => $value) {
            if (in_array($key, self::NESTED_SETTINGS, true)) {
                continue;
            }

            if (!array_key_exists($key, $current) || $this->_canonical($value) !== $this->_canonical($current[$key])) {
                $changes[] = ['setting' => (string)$key, 'here' => $this->_displayValue($current[$key] ?? null), 'file' => $this->_displayValue($value)];
            }
        }

        return [...$changes, ...$this->_compareNested($settings, $field, $fieldHandles)];
    }

    /**
     * Lists the nested definitions (entry types, block types, groups, layouts) an update would change. They're listed
     * by name, and any that's here with something different is marked in the file's list.
     */
    private function _compareNested(array $settings, FieldInterface $field, array $fieldHandles): array
    {
        $changes = [];
        $current = $this->_exportedSettings($field);

        // A Neo field without groups leaves them out of its export.
        if (is_array($settings['blockTypes'] ?? null)) {
            $settings['groups'] ??= [];
            $current['groups'] ??= [];
        }

        // Compare with what an update would leave the field with, so a difference it can't change isn't listed.
        if ($field instanceof Matrix && is_array($settings['entryTypes'] ?? null)) {
            foreach ((new MatrixHandler())->matchEntryTypes($settings['entryTypes'], $field) as $key => ['entryType' => $entryType, 'overrides' => $overrides]) {
                $settings['entryTypes'][$key] = [
                    'name' => $overrides['name'] ?? $entryType->name,
                    'handle' => $overrides['handle'] ?? $entryType->handle,
                    'overrides' => $overrides,
                ] + $settings['entryTypes'][$key];
            }
        }

        // A CKEditor field only has its entry types' UIDs, so look up their names.
        if ($field instanceof CkEditorField && is_array($settings['entryTypes'] ?? null) && is_array($current['entryTypes'] ?? null)) {
            $settings['entryTypes'] = $this->_nameEntryTypes($settings['entryTypes']);
            $current['entryTypes'] = $this->_nameEntryTypes($current['entryTypes']);
        }

        // An entry type gives its Neo block type a name, colour and layout, which an update leaves alone.
        if ($field instanceof NeoField && is_array($settings['blockTypes'] ?? null)) {
            $shared = array_column(array_filter($field->getBlockTypes(), static fn($blockType) => !empty($blockType->entryTypeId)), 'handle', 'handle');
            $currentBlockTypes = array_intersect_key(array_column($current['blockTypes'], null, 'handle'), $shared);

            foreach ($settings['blockTypes'] as $key => $blockType) {
                if (is_array($blockType) && is_string($blockType['handle'] ?? null) && ($currentBlockType = $currentBlockTypes[$blockType['handle']] ?? null)) {
                    $settings['blockTypes'][$key] = array_intersect_key($currentBlockType, array_flip(['name', 'color', 'fieldLayout'])) + $blockType;
                }
            }
        }

        // An update keeps a Neo field's other block types, so leave those out of the comparison and the order.
        if ($field instanceof NeoField && is_array($settings['blockTypes'] ?? null) && is_array($current['blockTypes'] ?? null)) {
            $fileHandles = array_column(array_filter($settings['blockTypes'], 'is_array'), 'handle');
            $current['blockTypes'] = array_filter($current['blockTypes'], static fn(array $blockType) => in_array($blockType['handle'], $fileHandles, true));
            $current = $this->_renumberNeoItems($current);
            $settings = $this->_renumberNeoItems($settings);
        }

        foreach (['entryTypes', 'blockTypes', 'groups', 'fieldLayouts'] as $key) {
            if (!is_array($settings[$key] ?? null) || !is_array($current[$key] ?? null)) {
                continue;
            }

            $here = $this->_nestedDefinitions($key, $current[$key], $fieldHandles);
            $file = $this->_nestedDefinitions($key, $settings[$key], $fieldHandles);
            $labels = [];

            foreach ($file as $id => $definition) {
                $isChanged = isset($here[$id]) && !$this->_isSameDefinition($here[$id]['data'], $definition['data']);
                $labels[] = $isChanged ? Craft::t('field-manager', '{name} (changed)', ['name' => $definition['label']]) : $definition['label'];
            }

            $hereLabels = array_column($here, 'label');

            if (array_keys($here) !== array_keys($file) || $hereLabels !== $labels) {
                $changes[] = ['setting' => $key, 'here' => $this->_displayValue(implode(', ', $hereLabels)), 'file' => $this->_displayValue(implode(', ', $labels))];
            }
        }

        return $changes;
    }

    /**
     * Adds the names and handles of entry types that a field refers to by UID.
     */
    private function _nameEntryTypes(array $entryTypes): array
    {
        return array_map(static function(mixed $config): array {
            $config = is_array($config) ? $config : ['uid' => (string)$config];
            $uid = is_string($config['uid'] ?? null) ? $config['uid'] : '';
            $entryType = $uid !== '' ? Craft::$app->getEntries()->getEntryTypeByUid($uid) : null;

            return $config + ['name' => $entryType?->name ?? $uid, 'handle' => $entryType?->handle ?? '', 'usage' => $config];
        }, $entryTypes);
    }

    /**
     * Names the entry types that differ here in a way an update leaves alone, as other fields can use them too.
     *
     * @return string[]
     */
    private function _keptEntryTypes(array $settings, FieldInterface $field, array $fieldHandles): array
    {
        if (!$field instanceof Matrix || !is_array($settings['entryTypes'] ?? null)) {
            return [];
        }

        $names = [];
        $here = array_column($this->_exportedSettings($field)['entryTypes'] ?? [], null, 'uid');

        foreach ((new MatrixHandler())->matchEntryTypes($settings['entryTypes'], $field) as $key => ['entryType' => $entryType, 'overrides' => $overrides]) {
            $exported = $settings['entryTypes'][$key];
            $current = $here[$entryType->uid] ?? null;

            if (!$current) {
                continue;
            }

            // The same entry type, renamed here or there since the export. Older files only have the names that the field shows.
            $original = is_array($exported['original'] ?? null) ? $exported['original'] : $exported;
            $own = is_array($exported['overrides'] ?? null) ? [$entryType->name, $entryType->handle] : [$current['name'], $current['handle']];
            $isDifferent = ($exported['uid'] ?? null) === $entryType->uid && [$original['name'] ?? null, $original['handle'] ?? null] !== $own;

            foreach (['fieldLayout', 'settings'] as $setting) {
                $isDifferent = $isDifferent || (is_array($exported[$setting] ?? null) && !$this->_isSameDefinition($this->_comparableLayout($current[$setting], $fieldHandles), $this->_comparableLayout($exported[$setting], $fieldHandles)));
            }

            if ($isDifferent) {
                $names[] = $overrides['name'] ?? $entryType->name;
            }
        }

        return $names;
    }

    /**
     * Numbers a Neo field's block types and groups from 1 in the order they're in.
     */
    private function _renumberNeoItems(array $settings): array
    {
        $items = [];

        foreach (['blockTypes', 'groups'] as $type) {
            foreach ((is_array($settings[$type] ?? null) ? $settings[$type] : []) as $key => $item) {
                if (is_array($item)) {
                    $items[] = [$type, $key, (int)($item['sortOrder'] ?? 0)];
                }
            }
        }

        usort($items, static fn(array $a, array $b) => $a[2] <=> $b[2]);

        foreach ($items as $i => [$type, $key]) {
            $settings[$type][$key]['sortOrder'] = $i + 1;
        }

        return $settings;
    }

    /**
     * Names the Neo block types that aren't in the file, which an update keeps because they can have content.
     */
    private function _keptBlockTypes(array $settings, FieldInterface $field): array
    {
        if (!is_array($settings['blockTypes'] ?? null)) {
            return [];
        }

        $here = array_column($this->_exportedSettings($field)['blockTypes'] ?? [], 'name', 'handle');
        $file = array_column(array_filter($settings['blockTypes'], 'is_array'), 'handle', 'handle');

        return array_values(array_diff_key($here, $file));
    }

    /**
     * Returns a field's settings as they'd be read back from an export of it.
     */
    private function _exportedSettings(FieldInterface $field): array
    {
        $handler = FieldManager::$plugin->getFieldHandlers()->getHandler($field);

        return Json::decode(Json::encode($handler->exportSettings($field, $field->getSettings()))) ?: [];
    }

    /**
     * Returns nested definitions in order, each with a label and what an update would apply.
     *
     * @return array<string, array{label: string, data: array}>
     */
    private function _nestedDefinitions(string $key, array $definitions, array $fieldHandles): array
    {
        if ($key === 'fieldLayouts') {
            $layoutConfig = reset($definitions);
            $layoutConfig = is_array($layoutConfig) ? $layoutConfig : [];
            $handles = array_map(static fn(string $uid) => $fieldHandles[$uid] ?? $uid, (new ContentBlock())->getLayoutFieldUids($layoutConfig));

            return ['layout' => ['label' => implode(', ', $handles), 'data' => $this->_comparableLayout($layoutConfig, $fieldHandles)]];
        }

        $items = [];

        foreach (array_filter($definitions, 'is_array') as $definition) {
            $name = (string)($definition['name'] ?? '');
            $handle = (string)($definition['handle'] ?? '');

            $items[$handle !== '' ? $handle : $name] = [
                'label' => $handle !== '' ? "$name ($handle)" : $name,
                'data' => match ($key) {
                    'entryTypes' => ['group' => $definition['group'] ?? null, 'description' => $definition['overrides']['description'] ?? null] + ($definition['usage'] ?? []),
                    'blockTypes' => ['fieldLayout' => $this->_comparableLayout($definition['fieldLayout'] ?? [], $fieldHandles)] + $definition,
                    default => $definition,
                },
            ];
        }

        return $items;
    }

    /**
     * Makes a layout config comparable with one from another site: fields go by handle, and UIDs and dates are left out.
     */
    private function _comparableLayout(mixed $layoutConfig, array $fieldHandles): array
    {
        if (!is_array($layoutConfig)) {
            return [];
        }

        // Conditions and card settings refer to elements by UID, so those become the element's position.
        $names = array_map(static fn(string $handle) => "field:$handle", $fieldHandles);
        $position = 0;

        array_walk_recursive($layoutConfig, static function($value, $key) use (&$names, &$position): void {
            if ($key === 'uid' && is_string($value)) {
                $names[$value] ??= 'element:' . $position++;
            }
        });

        $removeIds = static function(array $config) use (&$removeIds): array {
            unset($config['id'], $config['uid'], $config['dateAdded']);

            return array_map(static fn($value) => is_array($value) ? $removeIds($value) : $value, $config);
        };

        return $removeIds(FieldHandler::replaceUids($layoutConfig, $names));
    }

    /**
     * Whether two nested definitions match. Something only one of them has is ignored, as Craft and the plugins
     * that add field types gain settings over time.
     */
    private function _isSameDefinition(mixed $a, mixed $b): bool
    {
        if (!is_array($a) || !is_array($b)) {
            return $this->_canonical($a === [] ? null : $a) === $this->_canonical($b === [] ? null : $b);
        }

        if (array_is_list($a) && array_is_list($b) && count($a) !== count($b)) {
            return false;
        }

        foreach (array_intersect_key($a, $b) as $key => $value) {
            if (!$this->_isSameDefinition($value, $b[$key])) {
                return false;
            }
        }

        return true;
    }

    /**
     * Returns the handles of the fields in the file and on this site, keyed by UID.
     *
     * @return array<string, string>
     */
    private function _fieldHandles(array $data): array
    {
        $handles = [];

        foreach ($data as $fieldInfo) {
            if (is_array($fieldInfo) && is_string($fieldInfo['uid'] ?? null) && is_string($fieldInfo['handle'] ?? null)) {
                $handles[$fieldInfo['uid']] = $fieldInfo['handle'];
            }
        }

        foreach (Craft::$app->getFields()->getAllFields(false) as $field) {
            $handles[$field->uid] = $field->handle;
        }

        return $handles;
    }

    /**
     * Writes a setting's value out for the plan's comparison. Long values are cut short, since the comparison only
     * needs to show that they differ.
     */
    private function _displayValue(mixed $value): string
    {
        if ($value instanceof \BackedEnum) {
            $value = $value->value;
        }

        $text = match (true) {
            $value === null => '',
            is_bool($value) => $value ? 'true' : 'false',
            is_scalar($value) => (string)$value,
            default => Json::encode($value),
        };

        return mb_strlen($text) > 200 ? mb_substr($text, 0, 200) . '…' : $text;
    }

    private function _canonical(mixed $value): string
    {
        if (is_array($value)) {
            if (!array_is_list($value)) {
                ksort($value);
            }

            return '[' . implode(',', array_map(fn($k, $v) => $k . ':' . $this->_canonical($v), array_keys($value), $value)) . ']';
        }

        if (is_bool($value)) {
            return $value ? '1' : '0';
        }

        if ($value instanceof \BackedEnum) {
            return (string)$value->value;
        }

        return is_scalar($value) || $value === null ? (string)$value : Json::encode($value);
    }

    /**
     * Orders plan items so that fields used by Matrix entry types and Neo block types are imported first.
     *
     * @param ImportPlanItem[] $items
     * @return ImportPlanItem[]
     */
    private function _orderByDependencies(array $items): array
    {
        $bySourceUid = [];

        foreach ($items as $item) {
            if ($item->sourceUid) {
                $bySourceUid[$item->sourceUid] = $item;
            }
        }

        $ordered = [];
        $state = [];

        $visit = function(ImportPlanItem $item) use (&$visit, &$ordered, &$state, $bySourceUid): void {
            $id = spl_object_id($item);

            if (isset($state[$id])) {
                return;
            }

            // Marked before visiting dependencies, so a cycle can't loop forever.
            $state[$id] = true;

            foreach ($item->dependencies as $uid) {
                if (isset($bySourceUid[$uid])) {
                    $visit($bySourceUid[$uid]);
                }
            }

            $ordered[] = $item;
        };

        foreach ($items as $item) {
            $visit($item);
        }

        return $ordered;
    }

    /**
     * Hashes what a plan relies on: which handles are taken, and the stored config of every field it matched.
     *
     * @param ImportPlanItem[] $items
     */
    private function _planHash(array $items): string
    {
        $fieldsService = Craft::$app->getFields();
        $projectConfig = Craft::$app->getProjectConfig();
        $state = [];

        foreach ($items as $item) {
            $byHandle = $item->handle !== '' ? $fieldsService->getFieldByHandle($item->handle) : null;
            $existing = $item->existingFieldId ? $fieldsService->getFieldById($item->existingFieldId) : null;

            $state[$item->key] = [
                $item->key,
                $item->handle,
                $item->suggestedHandle,
                $byHandle?->uid,
                $item->existingFieldId,
                $byHandle ? $projectConfig->get('fields.' . $byHandle->uid) : null,
                $existing ? $projectConfig->get('fields.' . $existing->uid) : null,
            ];
        }

        // Fields that use each other can come out in a different order each time.
        ksort($state);

        return sha1(Json::encode($state));
    }

    private function _pendingImportKey(string $id): string
    {
        return 'field-manager:import:' . (Craft::$app->getUser()->getId() ?? 0) . ':' . $id;
    }

    private function _availableFieldHandle(string $handle, array $handlesInFile): string
    {
        $fieldsService = Craft::$app->getFields();
        $candidate = $handle;
        $i = 2;

        // Another field in the file may need the next number itself.
        while ($fieldsService->getFieldByHandle($candidate) || ($candidate !== $handle && in_array($candidate, $handlesInFile, true))) {
            $candidate = $handle . $i++;
        }

        return $candidate;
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
     * Lists the elements of an exported field layout config without instantiating anything from it. A field
     * that isn't on this site but is included in the same import counts as present.
     */
    private function _layoutRows(mixed $config, array $data): array
    {
        $rows = [];

        if (!is_array($config)) {
            return $rows;
        }

        $fields = Craft::$app->getFields();
        $inFile = [];

        foreach ($data as $fieldInfo) {
            if (is_array($fieldInfo) && is_string($fieldInfo['uid'] ?? null)) {
                $inFile[$fieldInfo['uid']] = $fieldInfo;
            }
        }

        foreach (($config['tabs'] ?? []) as $tab) {
            foreach ((is_array($tab) ? ($tab['elements'] ?? []) : []) as $element) {
                if (!is_array($element)) {
                    continue;
                }

                $elementType = is_string($element['type'] ?? null) ? $element['type'] : '';

                if ($elementType === CustomField::class) {
                    $uid = is_string($element['fieldUid'] ?? null) ? $element['fieldUid'] : null;
                    $field = $uid ? $fields->getFieldByUid($uid) : null;
                    $fromFile = $uid ? ($inFile[$uid] ?? null) : null;

                    if ($field) {
                        $name = $field->name;
                        $handle = $field->handle;
                        $typeName = $field::displayName();
                    } elseif ($fromFile) {
                        $name = (string)($fromFile['name'] ?? '');
                        $handle = (string)($fromFile['handle'] ?? '');
                        $typeName = $this->_fieldTypeName($fromFile['type'] ?? null);
                    } else {
                        $name = Craft::t('field-manager', 'Field not on this site');
                        $handle = '';
                        $typeName = '';
                    }

                    $rows[] = [
                        'name' => Usage::getVisibleLabel($element['label'] ?? null) ?? $name,
                        'handle' => (($element['handle'] ?? null) ?: $handle),
                        'type' => $typeName,
                        'missing' => !$field && !$fromFile,
                        'inImport' => !$field && $fromFile,
                    ];

                    continue;
                }

                $label = $this->_shortClassName($elementType);

                $rows[] = [
                    'name' => Usage::getVisibleLabel($element['label'] ?? null) ?? $label,
                    'handle' => '',
                    'type' => $label,
                    'missing' => false,
                    'inImport' => false,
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
