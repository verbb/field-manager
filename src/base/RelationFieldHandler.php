<?php
namespace verbb\fieldmanager\base;

use craft\base\FieldInterface;

/**
 * Handles relation fields, which refer to the sections or groups they're limited to by UID.
 */
abstract class RelationFieldHandler extends FieldHandler
{
    // Public Methods
    // =========================================================================

    public function replaceMissingReferences(array $settings, ?FieldInterface $existing, array &$warnings = []): array
    {
        $setting = $this->getSourceSetting();

        if (!array_key_exists($setting, $settings)) {
            return $settings;
        }

        $prefix = $this->getSourcePrefix();
        $missing = [];

        $settings[$setting] = $this->resolveReferences(
            $settings[$setting],
            $existing,
            $existing?->getSettings()[$setting] ?? null,
            static fn(mixed $source) => is_string($source) && str_starts_with($source, $prefix) ? substr($source, strlen($prefix)) : null,
            fn(string $uid) => $this->hasSource($uid),
            $missing,
        );

        if ($missing) {
            $warnings[] = $this->getMissingReferencesWarning([$this->getSourceLabel(count($missing))], $existing);
        }

        return $settings;
    }


    // Protected Methods
    // =========================================================================

    /**
     * Returns the setting the sources are in. Craft uses `source` for a field that only has one.
     */
    protected function getSourceSetting(): string
    {
        return 'sources';
    }

    /**
     * Returns what comes before the UID in a source, such as `section:`.
     */
    abstract protected function getSourcePrefix(): string;

    /**
     * Whether this site has the section or group with that UID.
     */
    abstract protected function hasSource(string $uid): bool;

    /**
     * Returns a number of sources for a message, such as “2 sections”.
     */
    abstract protected function getSourceLabel(int $count): string;
}
