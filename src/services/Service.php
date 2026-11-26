<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\helpers\Plugin;
use verbb\fieldmanager\models\Settings;

use Craft;
use craft\base\FieldInterface;
use craft\fieldlayoutelements\CustomField;
use craft\fields\Matrix;
use craft\helpers\ArrayHelper;
use craft\helpers\Component as ComponentHelper;
use craft\helpers\Json;
use craft\helpers\StringHelper;
use craft\models\EntryType;
use craft\models\FieldLayout;

use yii\base\Component;

use Exception;
use Throwable;

use benf\neo\Field as NeoField;
use benf\neo\elements\Block;

class Service extends Component
{
    // Constants
    // =========================================================================

    // Entry type settings carried onto a cloned entry type. Each is checked with `property_exists()`,
    // so settings added in later Craft 5 releases are skipped on earlier ones.
    private const ENTRY_TYPE_CLONE_ATTRIBUTES = [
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


    // Public Methods
    // =========================================================================

    public function isCpSectionEnabled(): bool
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();

        return isset($settings['cpSectionEnabled']) && $settings['cpSectionEnabled'];
    }

    public function cloneField(FieldInterface $field, FieldInterface $originField): bool
    {
        // Check the clone's own name and handle before creating anything it depends on, so a clash
        // (the clone form starts with the original's handle) never leaves orphaned entry types behind.
        if (!$this->validateNameAndHandle($field)) {
            FieldManager::error('Could not clone {name} - {errors}.', ['name' => $field->name, 'errors' => print_r($field->getErrors(), true)]);

            return false;
        }

        $createdEntryTypes = [];
        $createdLayoutIds = [];

        try {
            // Matrix fields (including Super Table 4, which extends Matrix) need new entry types,
            // otherwise the clone would share and move the original's.
            if ($field instanceof Matrix && $originField instanceof Matrix) {
                $field->setEntryTypes($this->processCloneMatrix($originField, $createdEntryTypes));
            }

            if (Plugin::isPluginInstalledAndEnabled('neo') && $field instanceof NeoField) {
                $blockTypes = $this->processCloneNeo($originField);

                // Save each copied layout first and pass its ID: without one, Neo looks for the layout in POST data.
                foreach ($blockTypes as $key => $blockType) {
                    $fieldLayout = ArrayHelper::remove($blockTypes[$key], 'fieldLayout');

                    if ($fieldLayout instanceof FieldLayout) {
                        Craft::$app->getFields()->saveLayout($fieldLayout);
                        $createdLayoutIds[] = $fieldLayout->id;
                        $blockTypes[$key]['fieldLayoutId'] = $fieldLayout->id;
                    }
                }

                $field->setGroups($this->processCloneNeoGroups($originField));
                $field->setBlockTypes($blockTypes);
            }

            // Send off to Craft's native fieldSave service for heavy lifting.
            if (Craft::$app->getFields()->saveField($field)) {
                return true;
            }

            FieldManager::error('Could not clone {name} - {errors}.', ['name' => $field->name, 'errors' => print_r($field->getErrors(), true)]);
        } catch (Throwable $e) {
            FieldManager::error('Could not clone {name} - {error}.', ['name' => $field->name, 'error' => $e->getMessage()]);
            $field->addError('type', $e->getMessage());
        }

        $this->deleteEntryTypes($createdEntryTypes);

        foreach ($createdLayoutIds as $layoutId) {
            Craft::$app->getFields()->deleteLayoutById($layoutId);
        }

        return false;
    }

    /**
     * Returns the UIDs of fields that aren't placed in any active field layout.
     */
    public function getUnusedFields(): array
    {
        $usedFields = [];

        // Craft's own layouts, which exclude soft-deleted ones. Layouts of any type count, so fields
        // placed only in plugin builders such as Neo, Vizy or Hyper are never reported as unused.
        foreach (Craft::$app->getFields()->getAllLayouts() as $layout) {
            foreach ($layout->getTabs() as $tab) {
                foreach ($tab->getElements() as $element) {
                    if ($element instanceof CustomField) {
                        $usedFields[$element->getFieldUid()] = true;
                    }
                }
            }
        }

        $allFields = array_map(static fn(FieldInterface $field) => $field->uid, Craft::$app->getFields()->getAllFields(false));

        return array_values(array_filter($allFields, static fn(?string $uid) => $uid && !isset($usedFields[$uid])));
    }

    /**
     * Creates copies of a Matrix field's entry types for a clone, and returns them as usage configs.
     *
     * @param EntryType[] $createdEntryTypes Receives each entry type saved, so a failed clone can remove them.
     */
    public function processCloneMatrix(FieldInterface $originField, array &$createdEntryTypes = []): array
    {
        $entryTypes = [];

        foreach ($originField->getEntryTypes() as $blockType) {
            // Since Craft 5.6, a Matrix field can override an entry type's name and handle; copy the shared original.
            $source = property_exists($blockType, 'original') && $blockType->original ? $blockType->original : $blockType;
            $config = [];

            foreach (self::ENTRY_TYPE_CLONE_ATTRIBUTES as $attribute) {
                if (property_exists($source, $attribute)) {
                    $config[$attribute] = $source->$attribute;
                }
            }

            $entryType = new EntryType($config + [
                'name' => Craft::t('field-manager', '{name} Copy', ['name' => $source->name]),
                'handle' => $this->getAvailableEntryTypeHandle($source->handle . 'Copy'),
            ]);

            $entryType->setFieldLayout($this->_cloneFieldLayout($source->getFieldLayout(), $source->getFieldLayout()->type));

            if (!Craft::$app->getEntries()->saveEntryType($entryType)) {
                throw new Exception(Json::encode($entryType->getErrors()));
            }

            $createdEntryTypes[] = $entryType;

            // Pass usage-shaped config so Matrix keeps per-field metadata (e.g. entry type groups since Craft 5.8).
            // Bare numeric IDs make setEntryTypes() load globals without the group overlay — see Entries::getEntryType().
            $usage = ['id' => $entryType->id];

            if (isset($blockType->group) && $blockType->group !== '') {
                $usage['group'] = $blockType->group;
            }

            $entryTypes[] = $usage;
        }

        return $entryTypes;
    }

    public function processCloneNeo(FieldInterface $originField): array
    {
        $blockTypes = [];

        foreach ($originField->getBlockTypes() as $i => $blockType) {
            $config = [
                'name' => $blockType->name,
                'handle' => $blockType->handle,
                'description' => $blockType->description,
                'ignorePermissions' => $blockType->ignorePermissions,
                'enabled' => $blockType->enabled,
                'iconFilename' => $blockType->iconFilename,
                'iconId' => $blockType->iconId,
                'color' => $blockType->color?->value,
                'minBlocks' => $blockType->minBlocks,
                'maxBlocks' => $blockType->maxBlocks,
                'minSiblingBlocks' => $blockType->minSiblingBlocks,
                'maxSiblingBlocks' => $blockType->maxSiblingBlocks,
                'minChildBlocks' => $blockType->minChildBlocks,
                'maxChildBlocks' => $blockType->maxChildBlocks,
                'childBlocks' => is_string($blockType->childBlocks) ? Json::decodeIfJson($blockType->childBlocks) : $blockType->childBlocks,
                'groupChildBlockTypes' => $blockType->groupChildBlockTypes,
                'topLevel' => (bool)$blockType->topLevel,
                'conditions' => $blockType->conditions,
                'sortOrder' => $blockType->sortOrder,
            ];

            // Block types backed by an entry type share it, along with its field layout.
            if (!empty($blockType->entryTypeId)) {
                $config['entryType'] = $blockType->entryTypeId;
            } else {
                $config['fieldLayout'] = $this->_cloneFieldLayout($blockType->getFieldLayout(), Block::class);
            }

            $blockTypes['new' . $i] = $config;
        }

        return $blockTypes;
    }

    public function processCloneNeoGroups(FieldInterface $originField): array
    {
        $groups = [];

        foreach ($originField->groups as $i => $group) {
            $groups['new' . $i] = [
                'name' => $group->name,
                'sortOrder' => $group->sortOrder,
                'alwaysShowDropdown' => $group->alwaysShowDropdown,
            ];
        }

        return $groups;
    }

    /**
     * @deprecated in 4.0.14. Super Table 4 fields extend Matrix and are cloned by `processCloneMatrix()`.
     */
    public function processCloneSuperTable(FieldInterface $originField): array
    {
        return $this->processCloneMatrix($originField);
    }

    /**
     * Validates a field's name and handle on a throwaway copy of the field, adding any errors to `$field`.
     *
     * Some field types, such as Neo, work out their nested configuration the first time they're validated,
     * so the field itself is only validated once everything it needs is in place.
     */
    public function validateNameAndHandle(FieldInterface $field): bool
    {
        $probe = Craft::$app->getFields()->createField([
            'type' => $field::class,
            'id' => $field->id,
            'context' => $field->context,
            'name' => $field->name,
            'handle' => $field->handle,
        ]);

        // Some field types (Neo) add errors for their own settings on any validation, so only name and handle count.
        $probe->validate(['name', 'handle']);
        $errors = array_intersect_key($probe->getErrors(), array_flip(['name', 'handle']));

        if (!$errors) {
            return true;
        }

        $field->addErrors($errors);

        return false;
    }

    /**
     * Returns `$handle`, or `$handle` with the lowest number appended that no entry type uses yet.
     */
    public function getAvailableEntryTypeHandle(string $handle): string
    {
        $entries = Craft::$app->getEntries();
        $candidate = $handle;
        $i = 2;

        while ($entries->getEntryTypeByHandle($candidate)) {
            $candidate = $handle . $i++;
        }

        return $candidate;
    }

    public function createFieldLayoutFromConfig(array $config, ?string $type = null): FieldLayout
    {
        $layout = FieldLayout::createFromConfig(ComponentHelper::cleanseConfig($config));
        $layout->type = $type ?? Block::class;

        return $layout;
    }

    /**
     * @param EntryType[] $entryTypes
     */
    public function deleteEntryTypes(array $entryTypes): void
    {
        foreach ($entryTypes as $entryType) {
            try {
                Craft::$app->getEntries()->deleteEntryType($entryType);
            } catch (Throwable $e) {
                FieldManager::error('Could not remove entry type {handle} after a failed save - {error}.', ['handle' => $entryType->handle, 'error' => $e->getMessage()]);
            }
        }
    }


    // Private Methods
    // =========================================================================

    /**
     * Copies a field layout with new UIDs for its tabs and elements, so the copy never shares them.
     */
    private function _cloneFieldLayout(FieldLayout $layout, ?string $type): FieldLayout
    {
        $tabs = $layout->getConfig()['tabs'] ?? [];

        foreach ($tabs as $tabKey => $tab) {
            $tabs[$tabKey]['uid'] = StringHelper::UUID();

            foreach (($tab['elements'] ?? []) as $elementKey => $element) {
                $tabs[$tabKey]['elements'][$elementKey]['uid'] = StringHelper::UUID();
            }
        }

        $clone = FieldLayout::createFromConfig(['tabs' => $tabs]);
        $clone->type = $type;

        return $clone;
    }
}
