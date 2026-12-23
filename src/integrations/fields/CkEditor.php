<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\models\FieldContext;

use Craft;
use craft\base\FieldInterface;
use craft\helpers\Component as ComponentHelper;

use Throwable;

use craft\ckeditor\CkeConfig;
use craft\ckeditor\Plugin as CkEditorPlugin;

class CkEditor extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return 'craft\ckeditor\Field';
    }


    // Constants
    // =========================================================================

    // CKEditor 4 shared config properties that CKEditor 5 stores on the field itself.
    public const FIELD_SETTINGS = ['toolbar', 'headingLevels', 'options', 'js', 'css'];


    // Public Methods
    // =========================================================================

    public function exportSettings(FieldInterface $field, array $settings): array
    {
        $ckeConfigUid = $settings['ckeConfig'] ?? null;

        // CKEditor 5 keeps its editor settings on the field itself; only 4.x has shared configs to inline.
        if ($ckeConfigUid && self::hasSharedConfigs()) {
            try {
                $ckeConfig = CkEditorPlugin::getInstance()->getCkeConfigs()->getByUid($ckeConfigUid);

                if ($ckeConfig) {
                    $settings['ckeConfig'] = $ckeConfig;
                }
            } catch (Throwable) {
            }
        }

        return $settings;
    }

    /**
     * CKEditor runs a field's config JavaScript and registers its CSS wherever the field is edited, and reads
     * config files from the site's `config/ckeditor` folder.
     */
    public function getCode(array $fieldInfo, array $settings): array
    {
        $labels = [
            'js' => Craft::t('field-manager', 'CKEditor config JavaScript'),
            'jsFile' => Craft::t('field-manager', 'CKEditor config file'),
            'css' => Craft::t('field-manager', 'CKEditor CSS'),
            'cssFile' => Craft::t('field-manager', 'CKEditor CSS file'),
        ];
        // A CKEditor 4 shared config, which the import copies onto the field or saves as a config.
        $sources = [$settings, is_array($settings['ckeConfig'] ?? null) ? $settings['ckeConfig'] : []];
        $code = parent::getCode($fieldInfo, $settings);

        foreach ($sources as $source) {
            foreach ($labels as $attribute => $label) {
                $value = $source[$attribute] ?? null;

                if (is_string($value) && trim($value) !== '' && !preg_match('/^return\s*\{\s*\}$/', trim($value))) {
                    $code[] = ['label' => $label, 'code' => $value];
                }
            }
        }

        return $code;
    }

    public function prepareImport(array $fieldInfo, array $settings, FieldContext $context): array
    {
        $ckeConfigData = $settings['ckeConfig'] ?? null;

        if ($ckeConfigData === null) {
            return $settings;
        }

        // CKEditor 5 removed shared configs and keeps their settings on each field, so map an
        // exported CKEditor 4 config onto the field. Settings the export already has on the field win.
        if (!self::hasSharedConfigs()) {
            unset($settings['ckeConfig']);

            if (is_array($ckeConfigData)) {
                foreach (self::FIELD_SETTINGS as $attribute) {
                    if (array_key_exists($attribute, $ckeConfigData) && !array_key_exists($attribute, $settings)) {
                        $settings[$attribute] = $ckeConfigData[$attribute];
                    }
                }
            }

            return $settings;
        }

        // Get or create the config from its UID
        $ckeConfigUid = is_array($ckeConfigData) ? ($ckeConfigData['uid'] ?? null) : null;

        if ($ckeConfigUid) {
            $configs = CkEditorPlugin::getInstance()->getCkeConfigs();

            try {
                $ckeConfig = $configs->getByUid($ckeConfigUid);
            } catch (Throwable) {
                $ckeConfig = null;
            }

            if (!$ckeConfig) {
                $ckeConfig = new CkeConfig(ComponentHelper::cleanseConfig($ckeConfigData));
                $configs->save($ckeConfig);
                $context->createdCkeConfigUids[] = $ckeConfig->uid;
            }

            $settings['ckeConfig'] = $ckeConfig->uid;
        }

        return $settings;
    }

    /**
     * Removes CKEditor 4 configs created for a field that then failed to save.
     */
    public function deleteConfigs(array $uids): void
    {
        if (!$uids || !self::hasSharedConfigs()) {
            return;
        }

        foreach ($uids as $uid) {
            CkEditorPlugin::getInstance()->getCkeConfigs()->delete($uid);
        }
    }

    /**
     * Whether the installed CKEditor has shared configs (4.x). CKEditor 5 removed them.
     */
    public static function hasSharedConfigs(): bool
    {
        return class_exists(CkeConfig::class);
    }
}
