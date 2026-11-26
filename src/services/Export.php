<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\helpers\Plugin;

use Craft;
use craft\helpers\Json;
use craft\fields\Matrix;

use yii\base\Component;

use Throwable;

use benf\neo\Plugin as Neo;
use benf\neo\Field as NeoField;

use craft\ckeditor\CkeConfig;
use craft\ckeditor\Field as CkEditorField;
use craft\ckeditor\Plugin as CkEditor;

class Export extends Component
{
    // Public Methods
    // =========================================================================

    public function export(array $fieldIds): array
    {
        $fields = [];

        foreach ($fieldIds as $fieldId) {
            $field = Craft::$app->getFields()->getFieldById($fieldId);

            if ($field) {
                $newField = [
                    'name' => $field->name,
                    'handle' => $field->handle,
                    'instructions' => $field->instructions,
                    'required' => $field->required,
                    'searchable' => $field->searchable,
                    'translationMethod' => $field->translationMethod,
                    'translationKeyFormat' => $field->translationKeyFormat,
                    'type' => $field::class,
                    'settings' => $field->settings,
                ];

                // Includes Super Table 4 fields, which extend Matrix and use entry types.
                if ($field instanceof Matrix) {
                    $newField['settings'] = $this->processMatrix($field);
                }

                if (Plugin::isPluginInstalledAndEnabled('neo')) {
                    if ($field instanceof NeoField) {
                        $newField['settings'] = $this->processNeo($field);
                    }
                }

                if (Plugin::isPluginInstalledAndEnabled('ckeditor')) {
                    if ($field instanceof CkEditorField) {
                        $newField['settings'] = $this->processCkEditor($field);
                    }
                }

                $fields[] = $newField;
            }
        }

        return $fields;
    }

    public function processMatrix($field): array
    {
        $fieldSettings = $field->settings;

        $entryTypes = $field->getEntryTypes();

        foreach ($entryTypes as $entryTypeKey => $entryType) {
            $fieldSettings['entryTypes'][$entryTypeKey] = [
                'name' => $entryType->name,
                'handle' => $entryType->handle,
                'fieldLayout' => $entryType->fieldLayout->getConfig(),
            ];
        }

        return $fieldSettings;
    }

    public function processNeo($field): array
    {
        $fieldSettings = $field->settings;

        $blockTypes = Neo::$plugin->blockTypes->getByFieldId($field->id);
        $groups = Neo::$plugin->blockTypes->getGroupsByFieldId($field->id);

        foreach ($groups as $group) {
            $fieldSettings['groups'][] = [
                'name' => $group->name,
                'sortOrder' => $group->sortOrder,
                'alwaysShowDropdown' => $group->alwaysShowDropdown,
            ];
        }

        foreach ($blockTypes as $i => $blockType) {
            $childBlocks = $blockType->childBlocks;

            if (!is_array($childBlocks)) {
                $childBlocks = Json::decodeIfJson((string)$childBlocks);
            }

            $fieldSettings['blockTypes']['new' . ($i + 1)] = [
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
                'fieldLayout' => $blockType->fieldLayout->getConfig(),
                'conditions' => $blockType->conditions,
                'sortOrder' => (int)$blockType->sortOrder,
            ];
        }

        return $fieldSettings;
    }

    /**
     * @deprecated in 4.0.14. Super Table 4 fields extend Matrix and are exported by `processMatrix()`.
     */
    public function processSuperTable($field): array
    {
        return $this->processMatrix($field);
    }

    public function processCkEditor($field): array
    {
        $fieldSettings = $field->settings;
        $ckeConfigUid = $fieldSettings['ckeConfig'] ?? null;

        // CKEditor 5 keeps its editor settings on the field itself; only 4.x has shared configs to inline.
        if ($ckeConfigUid && class_exists(CkeConfig::class)) {
            try {
                $ckeConfig = CkEditor::getInstance()->getCkeConfigs()->getByUid($ckeConfigUid);

                if ($ckeConfig) {
                    $fieldSettings['ckeConfig'] = $ckeConfig;
                }
            } catch (Throwable) {
            }
        }

        return $fieldSettings;
    }
}
