<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\models\FieldContext;

use Craft;
use craft\base\FieldInterface;
use craft\fields\Matrix as MatrixField;
use craft\helpers\Json;
use craft\models\EntryType;
use craft\models\FieldLayout;
use craft\services\Entries;

use yii\base\InvalidArgumentException;

class Matrix extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return MatrixField::class;
    }


    // Constants
    // =========================================================================

    // Entry type settings carried by exports and clones. Each is checked with `property_exists()`,
    // so settings added in later Craft 5 releases are skipped on earlier ones.
    public const ENTRY_TYPE_ATTRIBUTES = [
        'description',
        'icon',
        'color',
        'uiLabelFormat',
        'hasTitleField',
        'titleTranslationMethod',
        'titleTranslationKeyFormat',
        'titleFormat',
        'allowLineBreaksInTitles',
        'showSlugField',
        'slugTranslationMethod',
        'slugTranslationKeyFormat',
        'showStatusField',
    ];


    /**
     * Returns an entry type and its per-field settings in the form Matrix accepts. Before Craft 5.6, entry types
     * had no per-field settings, and Matrix only took an ID.
     */
    public static function entryTypeUsage(int $entryTypeId, array $usage = []): array|int
    {
        return method_exists(Entries::class, 'getEntryType') ? ['id' => $entryTypeId] + $usage : $entryTypeId;
    }


    // Public Methods
    // =========================================================================

    public function exportSettings(FieldInterface $field, array $settings): array
    {
        $settings['entryTypes'] = [];

        foreach ($field->getEntryTypes() as $entryTypeKey => $entryType) {
            $source = $this->_sharedEntryType($entryType);

            // `name`, `handle` and `fieldLayout` are what every Field Manager version reads. The rest are
            // additions that older versions ignore.
            $settings['entryTypes'][$entryTypeKey] = [
                'name' => $entryType->name,
                'handle' => $entryType->handle,
                'fieldLayout' => $source->getFieldLayout()->getConfig(),
                'uid' => $source->uid,
                'settings' => $this->_entryTypeSettings($source),
                'overrides' => $this->_overrides($entryType),
            ];

            // The name and handle above are what this field shows, so keep the entry type's own as well.
            if ($source !== $entryType) {
                $settings['entryTypes'][$entryTypeKey]['original'] = ['name' => $source->name, 'handle' => $source->handle];
            }

            if (isset($entryType->group) && $entryType->group !== '') {
                $settings['entryTypes'][$entryTypeKey]['group'] = $entryType->group;
            }
        }

        return $settings;
    }

    public function getNestedLayouts(array $settings): array
    {
        $layouts = [];

        foreach ((is_array($settings['entryTypes'] ?? null) ? $settings['entryTypes'] : []) as $key => $entryType) {
            if (is_array($entryType)) {
                $layouts[$key] = ['name' => (string)($entryType['name'] ?? ''), 'fieldLayout' => is_array($entryType['fieldLayout'] ?? null) ? $entryType['fieldLayout'] : []];
            }
        }

        return $layouts;
    }

    /**
     * Adds entry type title and card label formats that are Twig, which Craft renders on the server.
     */
    public function getCode(array $fieldInfo, array $settings): array
    {
        $code = parent::getCode($fieldInfo, $settings);
        $labels = [
            'titleFormat' => Craft::t('field-manager', 'Title format of “{entryType}”'),
            'uiLabelFormat' => Craft::t('field-manager', 'Label format of “{entryType}”'),
        ];

        foreach ((is_array($settings['entryTypes'] ?? null) ? $settings['entryTypes'] : []) as $entryTypeInfo) {
            $entryTypeSettings = is_array($entryTypeInfo) && is_array($entryTypeInfo['settings'] ?? null) ? $entryTypeInfo['settings'] : [];

            foreach ($labels as $attribute => $label) {
                if (self::isTwigCode($entryTypeSettings[$attribute] ?? null)) {
                    $code[] = [
                        'label' => strtr($label, ['{entryType}' => (string)($entryTypeInfo['name'] ?? '')]),
                        'code' => $entryTypeSettings[$attribute],
                    ];
                }
            }
        }

        return $code;
    }

    public function getImportIssue(array $fieldInfo): ?string
    {
        $settings = $fieldInfo['settings'] ?? [];

        // Craft 4 Matrix and Super Table fields kept their own block types; Craft 5 uses entry types.
        if (is_array($settings) && isset($settings['blockTypes']) && !isset($settings['entryTypes'])) {
            return Craft::t('field-manager', 'This field was exported from Craft 4 or earlier, where it used block types. Field Manager can only import Matrix and Super Table fields exported from Craft 5.');
        }

        return null;
    }

    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array
    {
        $usages = [];
        $uidMap = [];
        $entries = Craft::$app->getEntries();
        $fieldName = (string)($fieldInfo['name'] ?? ($fieldInfo['handle'] ?? ''));
        $entryTypes = is_array($settings['entryTypes'] ?? null) ? $settings['entryTypes'] : [];
        $matches = $context->reuseExistingEntryTypes ? $this->matchEntryTypes($entryTypes, $context->existingField instanceof MatrixField ? $context->existingField : null) : [];

        foreach ($entryTypes as $key => $entryTypeInfo) {
            if (!is_array($entryTypeInfo)) {
                continue;
            }

            $usage = [];

            if (isset($entryTypeInfo['group']) && is_string($entryTypeInfo['group']) && $entryTypeInfo['group'] !== '') {
                $usage['group'] = $entryTypeInfo['group'];
            }

            $overrides = $this->_importedOverrides($entryTypeInfo);
            $sourceUid = is_string($entryTypeInfo['uid'] ?? null) ? $entryTypeInfo['uid'] : null;

            // An entry type that already exists here (the same install, the field being updated, or one imported
            // earlier) can be shared.
            $existing = $matches[$key]['entryType'] ?? null;

            if (!$existing && $context->reuseExistingEntryTypes && $sourceUid && isset($context->entryTypeMap[$sourceUid])) {
                $existing = $entries->getEntryTypeByUid($context->entryTypeMap[$sourceUid]);
            }

            if ($existing) {
                if ($existing->uid !== $sourceUid) {
                    if ($sourceUid) {
                        $context->entryTypeMap[$sourceUid] = $existing->uid;
                    }

                    $layoutConfig = is_array($entryTypeInfo['fieldLayout'] ?? null) ? $entryTypeInfo['fieldLayout'] : [];

                    foreach ($this->matchLayoutElements($layoutConfig, $existing->getFieldLayout(), $context) as $elementPath => $element) {
                        [$tabKey, $elementKey] = explode('.', $elementPath, 2);

                        if (is_string($elementUid = $layoutConfig['tabs'][$tabKey]['elements'][$elementKey]['uid'] ?? null)) {
                            $uidMap[$elementUid] = $element->uid;
                        }
                    }
                }

                $overrides = $matches[$key]['overrides'] ?? $this->_newOverrides($entryTypeInfo);
                $usages[] = self::entryTypeUsage($existing->id, $overrides + $usage);

                continue;
            }

            $original = $overrides && is_array($entryTypeInfo['original'] ?? null) ? $entryTypeInfo['original'] : [];
            $name = is_string($original['name'] ?? null) ? $original['name'] : (string)($entryTypeInfo['name'] ?? '');
            $handle = is_string($original['handle'] ?? null) ? $original['handle'] : (string)($entryTypeInfo['handle'] ?? '');

            $config = [];

            foreach ((is_array($entryTypeInfo['settings'] ?? null) ? $entryTypeInfo['settings'] : []) as $attribute => $value) {
                if (in_array($attribute, self::ENTRY_TYPE_ATTRIBUTES, true) && property_exists(EntryType::class, $attribute)) {
                    $config[$attribute] = $value;
                }
            }

            $entryType = new EntryType($config + [
                'name' => FieldManager::$plugin->getCloning()->getAvailableEntryTypeName($name),
                // A handle that's already taken gets the lowest free number, e.g. "textBlock2".
                'handle' => FieldManager::$plugin->getCloning()->getAvailableEntryTypeHandle($handle),
            ]);

            $layoutConfig = $this->prepareImportedLayout($entryTypeInfo['fieldLayout'] ?? null, $context, $fieldName, $entryType->name, null, $uidMap);
            $entryType->setFieldLayout(FieldLayout::createFromConfig($layoutConfig));

            if (!$entries->saveEntryType($entryType)) {
                throw new InvalidArgumentException(Craft::t('field-manager', 'Couldn’t create the “{name}” entry type: {error}', [
                    'name' => $entryType->name,
                    'error' => implode(' ', $entryType->getFirstErrors()),
                ]));
            }

            $context->createdEntryTypes[] = $entryType;

            if ($sourceUid) {
                $context->entryTypeMap[$sourceUid] = $entryType->uid;
            }

            $usages[] = self::entryTypeUsage($entryType->id, $this->_newOverrides($entryTypeInfo) + $usage);
        }

        $settings['entryTypes'] = $usages;

        if (is_array($settings['defaultTableColumns'] ?? null)) {
            $settings['defaultTableColumns'] = self::replaceUids($settings['defaultTableColumns'], $uidMap + $context->uidMap);
        }

        return $settings;
    }

    /**
     * Finds the entry types on this site that exported ones stand for, with the name, handle and description the
     * field gives them after an update. An entry type's own settings are never changed.
     *
     * @param MatrixField|null $field The field being updated. Only its own entry types are matched by handle, as
     * another entry type here with the same handle could be anything.
     * @return array<array{entryType: EntryType, overrides: array}> Keyed as in `$entryTypes`.
     */
    public function matchEntryTypes(array $entryTypes, ?MatrixField $field): array
    {
        $entryTypes = array_filter($entryTypes, 'is_array');
        $current = [];
        $matches = [];

        foreach (($field?->getEntryTypes() ?? []) as $entryType) {
            $current[$entryType->id] = $entryType;
        }

        foreach ($entryTypes as $key => $entryTypeInfo) {
            $uid = $entryTypeInfo['uid'] ?? null;

            if (is_string($uid) && $uid !== '' && ($entryType = Craft::$app->getEntries()->getEntryTypeByUid($uid))) {
                $currentOverrides = isset($current[$entryType->id]) ? $this->_overrides($current[$entryType->id]) : [];
                $matches[$key] = ['entryType' => $entryType, 'overrides' => $this->_importedOverrides($entryTypeInfo) ?? $currentOverrides];
                unset($current[$entryType->id]);
            }
        }

        foreach (array_diff_key($entryTypes, $matches) as $key => $entryTypeInfo) {
            foreach ($current as $id => $entryType) {
                if ($entryType->handle === ($entryTypeInfo['handle'] ?? null)) {
                    $source = $this->_sharedEntryType($entryType);
                    $overrides = $this->_importedOverrides($entryTypeInfo) ?? $this->_overrides($entryType);
                    $matches[$key] = ['entryType' => $source, 'overrides' => $this->_overridesFor($source, $entryTypeInfo, $overrides)];
                    unset($current[$id]);

                    break;
                }
            }
        }

        // An import numbers a handle that another entry type here already has, and the field keeps showing that one.
        foreach (array_diff_key($entryTypes, $matches) as $key => $entryTypeInfo) {
            $handle = is_string($entryTypeInfo['handle'] ?? null) ? $entryTypeInfo['handle'] : '';

            if ($handle === '' || !Craft::$app->getEntries()->getEntryTypeByHandle($handle)) {
                continue;
            }

            foreach ($current as $id => $entryType) {
                if (preg_match('/^' . preg_quote($handle, '/') . '\d+$/D', (string)$entryType->handle)) {
                    $matches[$key] = ['entryType' => $this->_sharedEntryType($entryType), 'overrides' => $this->_overrides($entryType)];
                    unset($current[$id]);

                    break;
                }
            }
        }

        return $matches;
    }

    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void
    {
        if (!$field instanceof MatrixField || !$origin instanceof MatrixField) {
            return;
        }

        $usages = [];
        $uidMap = [];

        foreach (($context->nestedTypesChosen ? $field : $origin)->getEntryTypes() as $entryType) {
            // Pass usage-shaped config so Matrix keeps per-field metadata (names since Craft 5.6, groups since 5.8).
            // Bare numeric IDs make setEntryTypes() load globals without the overlay — see Entries::getEntryType().
            $usage = $this->_overrides($entryType);

            if (isset($entryType->group) && $entryType->group !== '') {
                $usage['group'] = $entryType->group;
            }

            // Craft 5 entry types are designed to be shared, so a clone can use the same ones.
            if ($context->reuseExistingEntryTypes) {
                $usages[] = self::entryTypeUsage($this->_sharedEntryType($entryType)->id, $usage);

                continue;
            }

            $copy = $this->cloneEntryType($entryType, $uidMap);
            $context->createdEntryTypes[] = $copy;
            $usages[] = self::entryTypeUsage($copy->id, $usage);
        }

        $field->setEntryTypes($usages);

        if ($uidMap && property_exists($field, 'defaultTableColumns')) {
            $field->defaultTableColumns = self::replaceUids($field->defaultTableColumns, $uidMap);
        }
    }

    /**
     * Saves a copy of an entry type named "{name} Copy", with the next free "{handle}Copy" handle.
     *
     * @param array $uidMap Filled with the copy's layout UID for each of the original's.
     */
    public function cloneEntryType(EntryType $entryType, array &$uidMap = []): EntryType
    {
        $source = $this->_sharedEntryType($entryType);
        $config = [];

        foreach (self::ENTRY_TYPE_ATTRIBUTES as $attribute) {
            if (property_exists($source, $attribute)) {
                $config[$attribute] = $source->$attribute;
            }
        }

        $copy = new EntryType($config + [
            'name' => FieldManager::$plugin->getCloning()->getAvailableEntryTypeName(Craft::t('field-manager', '{name} Copy', ['name' => $source->name])),
            'handle' => FieldManager::$plugin->getCloning()->getAvailableEntryTypeHandle($source->handle . 'Copy'),
        ]);

        $copy->setFieldLayout($this->cloneFieldLayout($source->getFieldLayout(), $source->getFieldLayout()->type, $uidMap));

        if (!Craft::$app->getEntries()->saveEntryType($copy)) {
            throw new InvalidArgumentException(Json::encode($copy->getErrors()));
        }

        return $copy;
    }


    // Private Methods
    // =========================================================================

    /**
     * Since Craft 5.6 a Matrix field can override an entry type's name and handle; this returns the shared original.
     */
    private function _sharedEntryType(EntryType $entryType): EntryType
    {
        // Before Craft 5.6.7 this can't be read until it's been set.
        return $entryType->original ?? $entryType;
    }

    /**
     * The name, handle and description a Matrix field gives an entry type in place of its own.
     */
    private function _overrides(EntryType $entryType): array
    {
        $source = $this->_sharedEntryType($entryType);
        $overrides = [];

        foreach (['name', 'handle', 'description'] as $attribute) {
            if (property_exists($source, $attribute) && $entryType->$attribute !== $source->$attribute) {
                $overrides[$attribute] = $entryType->$attribute;
            }
        }

        return $overrides;
    }

    /**
     * The overrides in an export, or `null` if it's from before Field Manager exported them, or from before Craft 5.6.
     */
    private function _importedOverrides(array $entryTypeInfo): ?array
    {
        if (!is_array($entryTypeInfo['overrides'] ?? null) || !property_exists(EntryType::class, 'original')) {
            return null;
        }

        return array_filter(array_intersect_key($entryTypeInfo['overrides'], array_flip(['name', 'handle', 'description'])), 'is_string');
    }

    /**
     * The overrides for an entry type that's new to a field. A name or handle changed on the import page counts too.
     */
    private function _newOverrides(array $entryTypeInfo): array
    {
        if (!($overrides = $this->_importedOverrides($entryTypeInfo))) {
            return [];
        }

        foreach (['name', 'handle'] as $attribute) {
            $value = $entryTypeInfo[$attribute] ?? null;
            $original = $entryTypeInfo['original'][$attribute] ?? null;

            if (!is_string($value) || $value === '' || $original === null) {
                continue;
            }

            if ($value === $original) {
                unset($overrides[$attribute]);
            } else {
                $overrides[$attribute] = $value;
            }
        }

        return $overrides;
    }

    /**
     * The overrides that make an entry type show the name and handle in the file.
     */
    private function _overridesFor(EntryType $entryType, array $entryTypeInfo, array $overrides): array
    {
        // Fields can only rename entry types since Craft 5.6.
        if (!property_exists(EntryType::class, 'original')) {
            return [];
        }

        foreach (['name', 'handle'] as $attribute) {
            unset($overrides[$attribute]);

            if (is_string($entryTypeInfo[$attribute] ?? null) && $entryTypeInfo[$attribute] !== '' && $entryTypeInfo[$attribute] !== $entryType->$attribute) {
                $overrides[$attribute] = $entryTypeInfo[$attribute];
            }
        }

        return $overrides;
    }

    private function _entryTypeSettings(EntryType $entryType): array
    {
        $settings = [];

        foreach (self::ENTRY_TYPE_ATTRIBUTES as $attribute) {
            if (property_exists($entryType, $attribute)) {
                $value = $entryType->$attribute;
                $settings[$attribute] = $value instanceof \BackedEnum ? $value->value : $value;
            }
        }

        return $settings;
    }
}
