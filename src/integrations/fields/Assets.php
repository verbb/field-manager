<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;

use Craft;
use craft\fields\Assets as AssetsField;

class Assets extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return AssetsField::class;
    }


    // Public Methods
    // =========================================================================

    /**
     * Upload paths are Craft object templates, rendered on the server when a file is uploaded.
     */
    public function getCode(array $fieldInfo, array $settings): array
    {
        $code = parent::getCode($fieldInfo, $settings);

        foreach (['defaultUploadLocationSubpath', 'restrictedLocationSubpath', 'restrictedDefaultUploadSubpath'] as $attribute) {
            if (self::isTwigCode($settings[$attribute] ?? null)) {
                $code[] = [
                    'label' => Craft::t('field-manager', 'Upload path ({setting})', ['setting' => $attribute]),
                    'code' => $settings[$attribute],
                ];
            }
        }

        return $code;
    }
}
