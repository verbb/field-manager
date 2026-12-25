<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\models\FieldContext;

use Craft;
use craft\base\FieldInterface;
use craft\elements\ContentBlock as ContentBlockElement;
use craft\fields\ContentBlock as ContentBlockField;
use craft\helpers\StringHelper;

/**
 * Content Block fields (Craft 5.8 and later) keep one field layout in their settings, saved under its UID.
 */
class ContentBlock extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return 'craft\fields\ContentBlock';
    }


    // Public Methods
    // =========================================================================

    public function getNestedLayouts(array $settings): array
    {
        $layoutConfig = is_array($settings['fieldLayouts'] ?? null) ? reset($settings['fieldLayouts']) : null;

        return is_array($layoutConfig) ? [['name' => Craft::t('app', 'Field Layout'), 'fieldLayout' => $layoutConfig]] : [];
    }

    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array
    {
        $current = $context->existingField instanceof ContentBlockField ? $context->existingField->getFieldLayout() : null;

        if (is_array($settings['fieldLayouts'] ?? null)) {
            $fieldName = (string)($fieldInfo['name'] ?? ($fieldInfo['handle'] ?? ''));
            $layoutConfig = $this->prepareImportedLayout(reset($settings['fieldLayouts']), $context, $fieldName, Craft::t('app', 'Field Layout'), $current);

            // A layout with another field's UID would replace that field's layout. That goes for an empty one too.
            $settings['fieldLayouts'] = [($current?->uid ?? StringHelper::UUID()) => $layoutConfig];
        }

        return $settings;
    }

    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void
    {
        if (!$field instanceof ContentBlockField || !$origin instanceof ContentBlockField) {
            return;
        }

        $fieldLayout = $this->cloneFieldLayout(($context->nestedTypesChosen ? $field : $origin)->getFieldLayout(), ContentBlockElement::class);
        $fieldLayout->uid = StringHelper::UUID();
        $field->setFieldLayout($fieldLayout);
    }
}
