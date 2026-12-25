<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\models\FieldContext;

use craft\base\FieldInterface;

use verbb\hyper\fields\HyperField;

/**
 * Hyper saves a field layout for each of a field's own link types, under a UID in the field's settings.
 */
class Hyper extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return 'verbb\hyper\fields\HyperField';
    }


    // Public Methods
    // =========================================================================

    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array
    {
        // A new field needs its own layouts, or deleting it would delete the original's.
        if (!$context->existingField && is_array($settings['linkTypes'] ?? null)) {
            $settings['linkTypes'] = $this->_withoutLayoutUids($settings['linkTypes']);
        }

        return $settings;
    }

    public function prepareClone(FieldInterface $field, FieldInterface $origin, FieldContext $context): void
    {
        if ($field instanceof HyperField && ($linkTypes = $field->getSettings()['linkTypes'] ?? [])) {
            $field->setLinkTypes($this->_withoutLayoutUids($linkTypes));
        }
    }


    // Private Methods
    // =========================================================================

    /**
     * Hyper gives a link type a new layout UID when it doesn't have one.
     */
    private function _withoutLayoutUids(array $linkTypes): array
    {
        return array_map(static fn($linkType) => is_array($linkType) ? array_diff_key($linkType, ['layoutUid' => true]) : $linkType, $linkTypes);
    }
}
