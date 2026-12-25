<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;

use Craft;
use craft\base\FieldInterface;
use craft\fields\Link as LinkField;

class Link extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return LinkField::class;
    }


    // Public Methods
    // =========================================================================

    public function replaceMissingReferences(array $settings, ?FieldInterface $existing, array &$warnings = []): array
    {
        $current = $existing?->getSettings() ?? [];
        $labels = ['kept' => [], 'new' => []];

        foreach ((is_array($settings['typeSettings'] ?? null) ? $settings['typeSettings'] : []) as $type => $typeSettings) {
            if (!is_array($typeSettings) || !isset($typeSettings['sources']) || !in_array($type, (array)($settings['types'] ?? []), true)) {
                continue;
            }

            // The field here has nothing to keep for a link type it doesn't use.
            $owner = in_array($type, (array)($current['types'] ?? []), true) ? $existing : null;
            $missing = [];

            $sources = $this->resolveReferences(
                $typeSettings['sources'],
                $owner,
                $current['typeSettings'][$type]['sources'] ?? null,
                fn(mixed $source) => $this->_getSourceUid($type, $source),
                fn(string $uid) => $this->_hasSource($type, $uid),
                $missing,
            );

            if (!$missing) {
                continue;
            }

            // Without any, a link type allows them all.
            if ($sources === null) {
                unset($settings['typeSettings'][$type]['sources']);
            } else {
                $settings['typeSettings'][$type]['sources'] = $sources;
            }

            $labels[$owner ? 'kept' : 'new'][] = $this->_getSourceLabel($type, count($missing));
        }

        if ($labels['kept']) {
            $warnings[] = $this->getMissingReferencesWarning($labels['kept'], $existing);
        }

        if ($labels['new']) {
            $warnings[] = $existing
                ? Craft::t('field-manager', 'The file uses {missing} this site doesn’t have, for link types the field doesn’t use here. Choose others in its settings after an update.', ['missing' => implode(', ', $labels['new'])])
                : $this->getMissingReferencesWarning($labels['new'], null);
        }

        return $settings;
    }


    // Private Methods
    // =========================================================================

    private function _getSourceUid(string $type, mixed $source): ?string
    {
        $prefix = match ($type) {
            'asset' => 'volume',
            'category' => 'group',
            'entry' => 'section',
            default => null,
        };

        return $prefix && is_string($source) && preg_match("/^$prefix:([^\/]+)/", $source, $matches) ? $matches[1] : null;
    }

    private function _hasSource(string $type, string $uid): bool
    {
        return match ($type) {
            'asset' => Craft::$app->getVolumes()->getVolumeByUid($uid),
            'category' => Craft::$app->getCategories()->getGroupByUid($uid),
            'entry' => Craft::$app->getEntries()->getSectionByUid($uid),
        } !== null;
    }

    private function _getSourceLabel(string $type, int $count): string
    {
        return match ($type) {
            'asset' => Craft::t('field-manager', '{count, plural, =1{# volume} other{# volumes}}', ['count' => $count]),
            'category' => Craft::t('field-manager', '{count, plural, =1{# category group} other{# category groups}}', ['count' => $count]),
            'entry' => Craft::t('field-manager', '{count, plural, =1{# section} other{# sections}}', ['count' => $count]),
        };
    }
}
