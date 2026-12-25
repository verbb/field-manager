<?php
namespace verbb\fieldmanager\integrations\fields;

use verbb\fieldmanager\base\FieldHandler;

use Craft;
use craft\base\FieldInterface;
use craft\fields\Entries as EntriesField;

class Entries extends FieldHandler
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return EntriesField::class;
    }


    // Public Methods
    // =========================================================================

    public function replaceMissingReferences(array $settings, ?FieldInterface $existing, array &$warnings = []): array
    {
        if (!array_key_exists('sources', $settings)) {
            return $settings;
        }

        $missing = [];
        $settings['sources'] = $this->resolveReferences(
            $settings['sources'],
            $existing,
            $existing?->getSettings()['sources'] ?? null,
            static fn(mixed $source) => is_string($source) && preg_match('/^section:(.+)$/', $source, $matches) ? $matches[1] : null,
            static fn(string $uid) => Craft::$app->getEntries()->getSectionByUid($uid) !== null,
            $missing,
        );

        if ($missing) {
            $warnings[] = $this->getMissingReferencesWarning([
                Craft::t('field-manager', '{count, plural, =1{# section} other{# sections}}', ['count' => count($missing)]),
            ], $existing);
        }

        return $settings;
    }
}
