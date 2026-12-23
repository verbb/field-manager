<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\models\FieldContext;

class Position extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return 'rias\positionfieldtype\fields\Position';
    }


    // Public Methods
    // =========================================================================

    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array
    {
        // Position field can't handle numbers for the toggle switches (this is probably incorrect in the plugin).
        // Exports before 4.1.0 wrote these as numbers, so keep converting them for older files.
        if (isset($settings['options']) && is_array($settings['options'])) {
            foreach ($settings['options'] as $key => $value) {
                $settings['options'][$key] = (string)$value;
            }
        }

        return $settings;
    }
}
