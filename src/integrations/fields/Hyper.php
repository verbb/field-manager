<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;
use verbb\fieldmanager\models\FieldContext;

use Craft;
use craft\base\FieldInterface;
use craft\helpers\ArrayHelper;

use verbb\hyper\Hyper as HyperPlugin;
use verbb\hyper\fields\HyperField;
use verbb\hyper\services\LinkTypeConfigs;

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

    public function replaceMissingReferences(array $settings, ?FieldInterface $existing, array &$warnings = []): array
    {
        $config = $settings['linkTypeConfig'] ?? null;

        // A field either has its own link types or uses a shared set, and even the default set has a different UID on each site.
        if (is_string($config) && !$this->_hasLinkTypeConfig($config)) {
            if (!$existing instanceof HyperField) {
                unset($settings['linkTypeConfig'], $settings['linkTypes']);

                if (!ArrayHelper::firstWhere((new HyperField())->getLinkTypes(), 'handle', $settings['defaultLinkType'] ?? null)) {
                    unset($settings['defaultLinkType']);
                }

                $warnings[] = Craft::t('field-manager', 'The file uses a set of link types this site doesn’t have, so a new field uses the default set.');

                return $settings;
            }

            // Both can refer to the same missing set, which an import doesn't change.
            if ($existing->linkTypeConfig === $config) {
                return $settings;
            }

            $current = $existing->getSettings();
            $settings = array_intersect_key($current, array_flip(['linkTypeConfig', 'linkTypes'])) + $settings;

            if (!ArrayHelper::firstWhere($existing->getLinkTypes(), 'handle', $settings['defaultLinkType'] ?? null)) {
                $settings['defaultLinkType'] = $existing->defaultLinkType;
            }

            $warnings[] = Craft::t('field-manager', 'The file uses a set of link types this site doesn’t have, so an update keeps the ones the field uses here.');

            return $settings;
        }

        $missing = 0;

        foreach ((is_array($settings['linkTypes'] ?? null) ? $settings['linkTypes'] : []) as $linkType) {
            foreach ($this->getLayoutFieldUids(is_array($linkType) ? ($linkType['layoutConfig'] ?? null) : null) as $uid) {
                $missing += Craft::$app->getFields()->getFieldByUid($uid) ? 0 : 1;
            }
        }

        if ($missing) {
            $warnings[] = Craft::t('field-manager', '{count, plural, =1{# field in the link types’ layouts isn’t} other{# fields in the link types’ layouts aren’t}} imported. Add {count, plural, =1{it} other{them}} in the field’s settings.', ['count' => $missing]);
        }

        return $settings;
    }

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

    private function _hasLinkTypeConfig(string $config): bool
    {
        // Hyper 2 has no shared sets.
        if (!class_exists(LinkTypeConfigs::class) || in_array($config, [LinkTypeConfigs::DEFAULT_HANDLE, LinkTypeConfigs::CUSTOM_HANDLE], true)) {
            return true;
        }

        $configs = HyperPlugin::$plugin->getLinkTypeConfigs();

        return ($configs->getConfigByUid($config) ?? $configs->getConfigByHandle($config)) !== null;
    }

    /**
     * Hyper gives a link type a new layout UID when it doesn't have one.
     */
    private function _withoutLayoutUids(array $linkTypes): array
    {
        return array_map(static fn($linkType) => is_array($linkType) ? array_diff_key($linkType, ['layoutUid' => true]) : $linkType, $linkTypes);
    }
}
