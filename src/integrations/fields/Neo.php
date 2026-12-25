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
use benf\neo\models\BlockType;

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
        $currentField = $context->existingField instanceof NeoField ? $context->existingField : null;
        $currentBlockTypes = [];

        // Block types belong to the field, so an update has to keep the ones it has, or their blocks are deleted.
        foreach (($currentField?->getBlockTypes() ?? []) as $currentBlockType) {
            $currentBlockTypes[$currentBlockType->handle] = $currentBlockType;
        }

        if (is_array($settings['blockTypes'] ?? null)) {
            $settings['groups'] = $this->_importedGroups($settings['groups'] ?? null, $currentField);
        } else {
            // Groups only make sense with the block types in them, and Neo would read their keys as IDs.
            unset($settings['blockTypes'], $settings['groups']);
        }

        foreach ((is_array($settings['blockTypes'] ?? null) ? $settings['blockTypes'] : []) as $i => $blockType) {
            if (!is_array($blockType)) {
                unset($settings['blockTypes'][$i]);

                continue;
            }

            $settings['blockTypes'][$i]['sortOrder'] ??= 0;
            $current = is_string($blockType['handle'] ?? null) ? ($currentBlockTypes[$blockType['handle']] ?? null) : null;

            if ($current) {
                unset($currentBlockTypes[$blockType['handle']]);
                $settings['blockTypes'][$i] = $this->_updatedBlockType($currentField, $current, $settings['blockTypes'][$i], $context, $fieldName);

                continue;
            }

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

        // Neo deletes a block type that's left out, along with its blocks, so keep the ones that aren't in the file.
        if ($currentBlockTypes && is_array($settings['blockTypes'] ?? null)) {
            $settings = $this->_addKeptBlockTypes($settings, $currentBlockTypes, $currentField);
        }

        return $settings;
    }

    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void
    {
        if (!$field instanceof NeoField || !$origin instanceof NeoField) {
            return;
        }

        $source = $context->nestedTypesChosen ? $field : $origin;
        $blockTypes = $this->cloneBlockTypeConfigs($source);
        $groups = $this->cloneGroupConfigs($source);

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

        $field->setGroups($groups);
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


    // Private Methods
    // =========================================================================

    /**
     * Keys exported groups so Neo creates them, or updates the field's own group of the same name. Neo reads a
     * number as the ID of an existing group, whichever field that belongs to.
     */
    private function _importedGroups(mixed $groups, ?NeoField $currentField): array
    {
        $currentIds = [];
        $imported = [];

        foreach (($currentField?->getGroups() ?? []) as $group) {
            $currentIds[$group->name] ??= $group->id;
        }

        foreach (array_values(array_filter(is_array($groups) ? $groups : [], 'is_array')) as $i => $group) {
            $name = (string)($group['name'] ?? '');
            $imported[$currentIds[$name] ?? 'new' . $i] = ['name' => $name, 'sortOrder' => (int)($group['sortOrder'] ?? 0)] + $group;
            unset($currentIds[$name]);
        }

        return $imported;
    }

    /**
     * Adds the field's other block types to the end of the groups they're in. Neo puts a block type in the group
     * before it, so the order decides. One whose group isn't in the file goes before the first group.
     *
     * @param BlockType[] $blockTypes
     */
    private function _addKeptBlockTypes(array $settings, array $blockTypes, NeoField $field): array
    {
        $groupNames = [];
        $sections = ['' => []];
        $items = [];

        foreach ($field->getGroups() as $group) {
            $groupNames[$group->id] = $group->name;
        }

        foreach ($settings['blockTypes'] as $key => $blockType) {
            $items[] = ['blockTypes', $key, (int)(is_array($blockType) ? $blockType['sortOrder'] : $blockType->sortOrder)];
        }

        foreach ($settings['groups'] as $key => $group) {
            $items[] = ['groups', $key, $group['sortOrder']];
        }

        usort($items, static fn(array $a, array $b) => $a[2] <=> $b[2]);
        $section = '';

        foreach ($items as [$type, $key]) {
            if ($type === 'groups') {
                $section = $key;
            }

            $sections[$section][] = [$type, $key];
        }

        foreach ($blockTypes as $blockType) {
            $groupName = $groupNames[$blockType->groupId] ?? null;
            $section = '';

            foreach ($settings['groups'] as $key => $group) {
                if ($groupName !== null && $group['name'] === $groupName) {
                    $section = $key;

                    break;
                }
            }

            $settings['blockTypes']['kept' . $blockType->id] = clone $blockType;
            $sections[$section][] = ['blockTypes', 'kept' . $blockType->id];
        }

        foreach (array_merge(...array_values($sections)) as $i => [$type, $key]) {
            if (is_array($settings[$type][$key])) {
                $settings[$type][$key]['sortOrder'] = $i + 1;
            } else {
                $settings[$type][$key]->sortOrder = $i + 1;
            }
        }

        return $settings;
    }

    /**
     * Returns one of the field's own block types with the settings and layout from the file.
     */
    private function _updatedBlockType(NeoField $field, BlockType $current, array $config, FieldContext $context, string $fieldName): BlockType
    {
        $layoutConfig = is_array($config['fieldLayout'] ?? null) ? $config['fieldLayout'] : null;
        unset($config['fieldLayout']);

        // An entry type gives its block type its name and layout, so that stays as it is here.
        if (!empty($current->entryTypeId)) {
            $config['entryType'] = $current->entryTypeId;
        } else {
            $config['fieldLayoutId'] = $current->fieldLayoutId ?: -1;
        }

        // Neo only accepts a saved layout in a config, so set the new one on the block type it makes.
        $holder = new NeoField(['id' => $field->id]);
        $holder->setBlockTypes([$current->id => $config]);
        $blockType = $holder->getBlockTypes()[0];
        $blockType->uid = $current->uid;

        if ($layoutConfig !== null && empty($current->entryTypeId)) {
            $currentLayout = $current->getFieldLayout();
            $layoutConfig = $this->prepareImportedLayout($layoutConfig, $context, $fieldName, (string)($config['name'] ?? ''), $currentLayout);
            $fieldLayout = FieldManager::$plugin->getService()->createFieldLayoutFromConfig($layoutConfig, Block::class);
            $fieldLayout->id = $current->fieldLayoutId;

            if ($currentLayout->uid) {
                $fieldLayout->uid = $currentLayout->uid;
            }

            $blockType->setFieldLayout($fieldLayout);
            $blockType->fieldLayoutId = $current->fieldLayoutId;
        }

        return $blockType;
    }
}
