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
            ];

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
        $entries = Craft::$app->getEntries();
        $fieldName = (string)($fieldInfo['name'] ?? ($fieldInfo['handle'] ?? ''));

        foreach ((is_array($settings['entryTypes'] ?? null) ? $settings['entryTypes'] : []) as $entryTypeInfo) {
            if (!is_array($entryTypeInfo)) {
                continue;
            }

            $usage = [];

            if (isset($entryTypeInfo['group']) && is_string($entryTypeInfo['group']) && $entryTypeInfo['group'] !== '') {
                $usage['group'] = $entryTypeInfo['group'];
            }

            // An entry type that already exists here (the same install, or one imported earlier) can be shared.
            $existing = $context->reuseExistingEntryTypes && is_string($entryTypeInfo['uid'] ?? null) ? $entries->getEntryTypeByUid($entryTypeInfo['uid']) : null;

            if ($existing) {
                $usages[] = self::entryTypeUsage($existing->id, $usage);

                continue;
            }

            $config = [];

            foreach ((is_array($entryTypeInfo['settings'] ?? null) ? $entryTypeInfo['settings'] : []) as $attribute => $value) {
                if (in_array($attribute, self::ENTRY_TYPE_ATTRIBUTES, true) && property_exists(EntryType::class, $attribute)) {
                    $config[$attribute] = $value;
                }
            }

            $entryType = new EntryType($config + [
                'name' => FieldManager::$plugin->getCloning()->getAvailableEntryTypeName((string)($entryTypeInfo['name'] ?? '')),
                // A handle that's already taken gets the lowest free number, e.g. "textBlock2".
                'handle' => FieldManager::$plugin->getCloning()->getAvailableEntryTypeHandle((string)($entryTypeInfo['handle'] ?? '')),
            ]);

            $layoutConfig = $this->prepareImportedLayout($entryTypeInfo['fieldLayout'] ?? null, $context, $fieldName, $entryType->name);
            $entryType->setFieldLayout(FieldLayout::createFromConfig($layoutConfig));

            if (!$entries->saveEntryType($entryType)) {
                throw new InvalidArgumentException(Craft::t('field-manager', 'Couldn’t create the “{name}” entry type: {error}', [
                    'name' => $entryType->name,
                    'error' => implode(' ', $entryType->getFirstErrors()),
                ]));
            }

            $context->createdEntryTypes[] = $entryType;
            $usages[] = self::entryTypeUsage($entryType->id, $usage);
        }

        $settings['entryTypes'] = $usages;

        return $settings;
    }

    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void
    {
        if (!$field instanceof MatrixField || !$origin instanceof MatrixField) {
            return;
        }

        $usages = [];

        foreach ($origin->getEntryTypes() as $entryType) {
            // Pass usage-shaped config so Matrix keeps per-field metadata (e.g. entry type groups since Craft 5.8).
            // Bare numeric IDs make setEntryTypes() load globals without the group overlay — see Entries::getEntryType().
            $usage = [];

            if (isset($entryType->group) && $entryType->group !== '') {
                $usage['group'] = $entryType->group;
            }

            // Craft 5 entry types are designed to be shared, so a clone can use the same ones.
            if ($context->reuseExistingEntryTypes) {
                $usages[] = self::entryTypeUsage($this->_sharedEntryType($entryType)->id, $usage);

                continue;
            }

            $copy = $this->cloneEntryType($entryType);
            $context->createdEntryTypes[] = $copy;
            $usages[] = self::entryTypeUsage($copy->id, $usage);
        }

        $field->setEntryTypes($usages);
    }

    /**
     * Saves a copy of an entry type named "{name} Copy", with the next free "{handle}Copy" handle.
     */
    public function cloneEntryType(EntryType $entryType): EntryType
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

        $copy->setFieldLayout($this->cloneFieldLayout($source->getFieldLayout(), $source->getFieldLayout()->type));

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
        return property_exists($entryType, 'original') && $entryType->original ? $entryType->original : $entryType;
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
