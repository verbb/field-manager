<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;

use Craft;
use craft\base\FieldInterface;
use craft\fields\Assets as AssetsField;

class Assets extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return AssetsField::class;
    }


    // Constants
    // =========================================================================

    // The settings for each location's volume, and the ones that go with it.
    private const LOCATION_SETTINGS = [
        'restrictedLocationSource' => ['restrictedLocationSubpath', 'allowSubfolders', 'restrictedDefaultUploadSubpath'],
        'defaultUploadLocationSource' => ['defaultUploadLocationSubpath'],
    ];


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

    public function replaceMissingReferences(array $settings, ?FieldInterface $existing, array &$warnings = []): array
    {
        $current = $existing?->getSettings() ?? [];
        $isRestricted = !empty($settings['restrictLocation']);
        $sourcesMissing = [];

        if (array_key_exists('sources', $settings)) {
            $settings['sources'] = $this->_resolveVolumes($settings['sources'], $existing, $current['sources'] ?? null, $sourcesMissing);
        }

        // A field that's restricted to a location doesn't use its sources.
        $missing = $isRestricted ? [] : $sourcesMissing;
        $keepLocation = $missing && !empty($current['restrictLocation']);

        // Each location is a volume and a path in it. A field only uses one of them, so the other doesn't need a warning.
        $used = $isRestricted ? 'restrictedLocationSource' : 'defaultUploadLocationSource';

        foreach (self::LOCATION_SETTINGS as $setting => $related) {
            $locationMissing = [];
            $settings[$setting] = $this->_resolveVolumes($settings[$setting] ?? null, $existing, $current[$setting] ?? null, $locationMissing);

            if ($existing && $locationMissing) {
                $settings = array_intersect_key($current, array_flip($related)) + $settings;
            }

            if ($setting === $used && $locationMissing) {
                $missing += $locationMissing;
                $keepLocation = true;
            }
        }

        // The field here may use the other location, so an update keeps that choice and both locations.
        if ($existing && $keepLocation) {
            $kept = ['restrictLocation', ...array_keys(self::LOCATION_SETTINGS), ...array_merge(...array_values(self::LOCATION_SETTINGS))];
            $kept = $isRestricted ? ['sources', ...$kept] : $kept;
            $settings = array_intersect_key($current, array_flip($kept)) + $settings;
        }

        if ($missing) {
            $warnings[] = $this->getMissingReferencesWarning([
                Craft::t('field-manager', '{count, plural, =1{# volume} other{# volumes}}', ['count' => count($missing)]),
            ], $existing);
        }

        return $settings;
    }


    // Private Methods
    // =========================================================================

    private function _resolveVolumes(mixed $value, ?FieldInterface $existing, mixed $current, array &$missing): mixed
    {
        return $this->resolveReferences(
            $value,
            $existing,
            $current,
            static fn(mixed $source) => is_string($source) && preg_match('/^volume:([^\/]+)/', $source, $matches) ? $matches[1] : null,
            static fn(string $uid) => Craft::$app->getVolumes()->getVolumeByUid($uid) !== null,
            $missing,
        );
    }
}
