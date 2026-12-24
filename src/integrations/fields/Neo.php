<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\models\FieldContext;

use Craft;
use craft\base\FieldInterface;
use craft\helpers\Json;
use craft\models\FieldLayout;

use benf\neo\Field as NeoField;
use benf\neo\Plugin as NeoPlugin;
use benf\neo\elements\Block;

class Neo extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return 'benf\neo\Field';
    }


    // Public Methods
    // =========================================================================

    public function exportSettings(FieldInterface $field, array $settings): array
    {
        foreach (NeoPlugin::$plugin->blockTypes->getGroupsByFieldId($field->id) as $group) {
            $settings['groups'][] = [
                'name' => $group->name,
                'sortOrder' => $group->sortOrder,
                'alwaysShowDropdown' => $group->alwaysShowDropdown,
            ];
        }

        foreach (NeoPlugin::$plugin->blockTypes->getByFieldId($field->id) as $i => $blockType) {
            $childBlocks = $blockType->childBlocks;

            if (!is_array($childBlocks)) {
                $childBlocks = Json::decodeIfJson((string)$childBlocks);
            }

            $settings['blockTypes']['new' . ($i + 1)] = [
                'name' => $blockType->name,
                'handle' => $blockType->handle,
                'description' => $blockType->description,
                'ignorePermissions' => (bool)$blockType->ignorePermissions,
                'enabled' => (bool)$blockType->enabled,
                'iconFilename' => $blockType->iconFilename,
                'iconId' => $blockType->iconId,
                'color' => $blockType->color?->value,
                'minBlocks' => $blockType->minBlocks,
                'maxBlocks' => (int)$blockType->maxBlocks,
                'minSiblingBlocks' => $blockType->minSiblingBlocks,
                'maxSiblingBlocks' => (int)$blockType->maxSiblingBlocks,
                'minChildBlocks' => (int)$blockType->minChildBlocks,
                'maxChildBlocks' => (int)$blockType->maxChildBlocks,
                'childBlocks' => $childBlocks,
                'groupChildBlockTypes' => (bool)$blockType->groupChildBlockTypes,
                'topLevel' => (bool)$blockType->topLevel,
                'fieldLayout' => $blockType->getFieldLayout()->getConfig(),
                'conditions' => $blockType->conditions,
                'sortOrder' => (int)$blockType->sortOrder,
            ];
        }

        return $settings;
    }

    public function getNestedLayouts(array $settings): array
    {
        $layouts = [];

        foreach ((is_array($settings['blockTypes'] ?? null) ? $settings['blockTypes'] : []) as $key => $blockType) {
            if (is_array($blockType)) {
                $layouts[$key] = ['name' => (string)($blockType['name'] ?? ''), 'fieldLayout' => is_array($blockType['fieldLayout'] ?? null) ? $blockType['fieldLayout'] : []];
            }
        }

        return $layouts;
    }

    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array
    {
        $fieldName = (string)($fieldInfo['name'] ?? ($fieldInfo['handle'] ?? ''));

        foreach ((is_array($settings['blockTypes'] ?? null) ? $settings['blockTypes'] : []) as $i => $blockType) {
            if (!is_array($blockType)) {
                unset($settings['blockTypes'][$i]);

                continue;
            }

            $settings['blockTypes'][$i]['sortOrder'] ??= 0;

            if (!is_array($blockType['fieldLayout'] ?? null)) {
                unset($settings['blockTypes'][$i]['fieldLayout']);

                // Without a layout ID, Neo looks for the layout in the web request, which fails in a console import.
                // No layout has this ID, so Neo leaves the block type's layout empty.
                $settings['blockTypes'][$i]['fieldLayoutId'] = -1;

                continue;
            }

            $layoutConfig = $this->prepareImportedLayout($blockType['fieldLayout'], $context, $fieldName, (string)($blockType['name'] ?? ''));
            $fieldLayout = FieldManager::$plugin->getService()->createFieldLayoutFromConfig($layoutConfig, Block::class);

            // Neo builds block type layouts from POST data, which an import doesn't have, so save the layout
            // first and give the block type its ID.
            Craft::$app->getFields()->saveLayout($fieldLayout);
            $context->createdLayoutIds[] = $fieldLayout->id;

            unset($settings['blockTypes'][$i]['fieldLayout']);
            $settings['blockTypes'][$i]['fieldLayoutId'] = $fieldLayout->id;
        }

        return $settings;
    }

    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void
    {
        if (!$field instanceof NeoField || !$origin instanceof NeoField) {
            return;
        }

        $blockTypes = $this->cloneBlockTypeConfigs($origin);

        // Save each copied layout first and pass its ID: without one, Neo looks for the layout in POST data.
        foreach ($blockTypes as $key => $config) {
            $fieldLayout = $config['fieldLayout'] ?? null;
            unset($blockTypes[$key]['fieldLayout']);

            if ($fieldLayout instanceof FieldLayout) {
                Craft::$app->getFields()->saveLayout($fieldLayout);
                $context->createdLayoutIds[] = $fieldLayout->id;
                $blockTypes[$key]['fieldLayoutId'] = $fieldLayout->id;
            }
        }

        $field->setGroups($this->cloneGroupConfigs($origin));
        $field->setBlockTypes($blockTypes);
    }

    /**
     * Returns block type configs for a clone. Each layout is an unsaved copy with new UIDs; block types
     * backed by an entry type keep sharing it instead.
     */
    public function cloneBlockTypeConfigs(FieldInterface $origin): array
    {
        $blockTypes = [];

        foreach ($origin->getBlockTypes() as $i => $blockType) {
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

            if (!empty($blockType->entryTypeId)) {
                $config['entryType'] = $blockType->entryTypeId;
            } else {
                $config['fieldLayout'] = $this->cloneFieldLayout($blockType->getFieldLayout(), Block::class);
            }

            $blockTypes['new' . $i] = $config;
        }

        return $blockTypes;
    }

    public function cloneGroupConfigs(FieldInterface $origin): array
    {
        $groups = [];

        foreach ($origin->getGroups() as $i => $group) {
            $groups['new' . $i] = [
                'name' => $group->name,
                'sortOrder' => $group->sortOrder,
                'alwaysShowDropdown' => $group->alwaysShowDropdown,
            ];
        }

        return $groups;
    }
}
