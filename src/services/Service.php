<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\helpers\Plugin;
use verbb\fieldmanager\models\Settings;

use Craft;
use craft\base\FieldInterface;
use craft\fieldlayoutelements\CustomField;
use craft\helpers\ArrayHelper;
use craft\helpers\Component as ComponentHelper;
use craft\helpers\Json;
use craft\helpers\StringHelper;
use craft\fields\Matrix;
use craft\models\EntryType;
use craft\models\FieldGroup;
use craft\models\FieldLayout;
use craft\models\FieldLayoutTab;

use yii\base\Component;

use Exception;

use benf\neo\Field as NeoField;
use benf\neo\elements\Block;

use verbb\supertable\fields\SuperTableField;

class Service extends Component
{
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
        // If this is a Matrix or Super Table field, we need to do some pre-processing.
        // Because we're essentially editing a current field, we need to remove ID's for blocks and inner fields.
        // Not doing this will move all fields from one Matrix to another - instead of creating new ones.
        if ($field instanceof Matrix) {
            $field->entryTypes = $this->processCloneMatrix($originField);
        }

        if (Plugin::isPluginInstalledAndEnabled('super-table')) {
            if ($field instanceof SuperTableField) {
                $field->entryTypes = $this->processCloneSuperTable($originField);
            }
        }

        if (Plugin::isPluginInstalledAndEnabled('neo')) {
            if ($field instanceof NeoField) {
                $blockTypes = $this->processCloneNeo($originField);
                $groups = $this->processCloneNeoGroups($originField);
                $field->blockTypes = $blockTypes;
                $field->groups = $groups;

                // Reset the keys so we can get iterate
                $blockTypes = array_values($blockTypes);

                // Have to re-assign the fieldlayout after the blocktypes have been set - ugh.
                // This is because Neo's `setBlockTypes()` relies on POST data, which we don't have here.
                // So create the blocktype as normal, filling in all other info, then populate the fieldLayout now.
                foreach ($field->blockTypes as $key => $blockType) {
                    $fieldLayout = $blockTypes[$key]['fieldLayout'] ?? null;

                    if ($fieldLayout) {
                        $field->blockTypes[$key]->setFieldLayout($fieldLayout);
                    }
                }
            }
        }

        // Send off to Craft's native fieldSave service for heavy lifting.
        if (!Craft::$app->getFields()->saveField($field)) {
            FieldManager::error('Could not clone {name} - {errors}.', ['name' => $field->name, 'errors' => print_r($field->getErrors(), true)]);

            return false;
        }

        return true;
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

    public function processCloneMatrix(FieldInterface $originField): array
    {
        $entryTypes = [];

        foreach ($originField->entryTypes as $i => $blockType) {
            $entryType = new EntryType([
                'name' => $blockType->name . ' ' . StringHelper::randomString(6),
                'handle' => StringHelper::appendRandomString($blockType->handle, 6),
            ]);

            // Clone the field layout
            $fieldLayoutConfig = $blockType->getFieldLayout()->getConfig()['tabs'] ?? [];

            foreach ($fieldLayoutConfig as $tabKey => $tab) {
                $fieldLayoutConfig[$tabKey]['uid'] = StringHelper::UUID();

                foreach (($tab['elements'] ?? []) as $layoutElementKey => $layoutElement) {
                    $fieldLayoutConfig[$tabKey]['elements'][$layoutElementKey]['uid'] = StringHelper::UUID();
                }
            }

            $fieldLayout = FieldLayout::createFromConfig(['tabs' => $fieldLayoutConfig]);
            $entryType->setFieldLayout($fieldLayout);

            if (Craft::$app->getEntries()->saveEntryType($entryType)) {
                // Pass usage-shaped config so Matrix keeps per-field metadata (e.g. entry type groups since Craft 5.8).
                // Bare numeric IDs make setEntryTypes() load globals without the group overlay — see Entries::getEntryType().
                $usage = ['id' => $entryType->id];

                if (isset($blockType->group) && $blockType->group !== '') {
                    $usage['group'] = $blockType->group;
                }

                $entryTypes[] = $usage;
            } else {
                throw new Exception(Json::encode($entryType->getErrors()));
            }
        }

        return $entryTypes;
    }

    public function processCloneNeo(FieldInterface $originField): array
    {
        $blockTypes = [];

        foreach ($originField->blockTypes as $i => $blockType) {
            $layout = new FieldLayout();
            $layout->type = Block::class;

            $tabs = [];

            foreach ($blockType->fieldLayout->getTabs() as $oldTab) {
                $tab = new FieldLayoutTab();
                $tab->layout = $layout;
                $tab->name = $oldTab->name;
                $tab->sortOrder = $oldTab->sortOrder;
                $tab->elements = $oldTab->elements;

                $tabs[] = $tab;
            }

            $layout->setTabs($tabs);

            $blockTypes['new' . $i] = [
                'name' => $blockType->name,
                'handle' => $blockType->handle,
                'description' => $blockType->description,
                'ignorePermissions' => $blockType->ignorePermissions,
                'enabled' => $blockType->enabled,
                'iconId' => $blockType->iconId,
                'minEntries' => $blockType->minEntries,
                'maxEntries' => $blockType->maxEntries,
                'minSiblingBlocks' => $blockType->minSiblingBlocks,
                'maxSiblingBlocks' => $blockType->maxSiblingBlocks,
                'minChildBlocks' => $blockType->minChildBlocks,
                'maxChildBlocks' => $blockType->maxChildBlocks,
                'childBlocks' => is_string($blockType->childBlocks) ? Json::decodeIfJson($blockType->childBlocks) : $blockType->childBlocks,
                'groupChildBlockTypes' => $blockType->groupChildBlockTypes,
                'topLevel' => (bool)$blockType->topLevel,
                'fieldLayout' => $layout,
                'conditions' => $blockType->conditions,
                'sortOrder' => $blockType->sortOrder,
            ];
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

    public function processCloneSuperTable(FieldInterface $originField): array
    {
        $entryTypes = [];

        foreach ($originField->entryTypes as $i => $blockType) {
            $fields = [];

            foreach ($blockType->getCustomFields() as $j => $blockField) {
                if ($blockField::class == Matrix::class) {
                    $blockField->contentTable = $blockField->contentTable ?? '';
                }

                $fields['new' . $j] = [
                    'type' => $blockField::class,
                    'name' => $blockField['name'],
                    'handle' => $blockField['handle'],
                    'instructions' => $blockField['instructions'],
                    'required' => (bool)$blockField['required'],
                    'searchable' => (bool)$blockField['searchable'],
                    'translationMethod' => $blockField['translationMethod'],
                    'translationKeyFormat' => $blockField['translationKeyFormat'],
                    'typesettings' => Json::decode(Json::encode($blockField['settings'])),
                ];

                if ($blockField::class == Matrix::class) {
                    $fields['new' . $j]['typesettings']['entryTypes'] = $this->processCloneMatrix($blockField);
                }
            }

            $entryTypes['new' . $i] = [
                'fields' => $fields,
            ];
        }

        return $entryTypes;
    }

    public function createFieldLayoutFromConfig(array $config): FieldLayout
    {
        $layout = FieldLayout::createFromConfig(ComponentHelper::cleanseConfig($config));
        $layout->type = Block::class;

        return $layout;
    }
}
