<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\models\Settings;

use Craft;
use craft\enums\Color;

use yii\base\Component;

/**
 * Tags for organising fields on the Fields page. Both the tag list and which fields have which tags are plugin
 * settings, so they're stored in project config and deploy with the rest of the schema.
 */
class Tags extends Component
{
    // Public Methods
    // =========================================================================

    /**
     * Returns every tag: the defined ones in their order, then any that only appear on fields. Each is
     * `['name' => string, 'color' => ?string, 'count' => int]`, where `count` is how many fields have it.
     */
    public function getAllTags(): array
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();
        $counts = [];

        foreach ($settings->fieldTags as $names) {
            foreach ((array)$names as $name) {
                $counts[$name] = ($counts[$name] ?? 0) + 1;
            }
        }

        $tags = [];

        foreach ($this->_definitions($settings) as $tag) {
            $tags[$tag['name']] = $tag + ['count' => $counts[$tag['name']] ?? 0];
        }

        foreach ($counts as $name => $count) {
            if (!isset($tags[$name])) {
                $tags[$name] = ['name' => (string)$name, 'color' => null, 'count' => $count];
            }
        }

        return array_values($tags);
    }

    /**
     * Returns the tag names of the field with the given UID.
     */
    public function getFieldTags(string $fieldUid): array
    {
        return array_values((array)(FieldManager::$plugin->getSettings()->fieldTags[$fieldUid] ?? []));
    }

    /**
     * Adds tags to, and removes tags from, the given fields. Names that aren't in the tag list yet are added to it.
     */
    public function saveFieldTags(array $fieldUids, array $add, array $remove): bool
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();
        $add = $this->_cleanNames($add);
        $remove = $this->_cleanNames($remove);
        $fieldTags = $settings->fieldTags;

        foreach ($fieldUids as $fieldUid) {
            $current = (array)($fieldTags[$fieldUid] ?? []);
            $next = array_values(array_diff(array_unique([...$current, ...$add]), $remove));

            if ($next) {
                $fieldTags[$fieldUid] = $next;
            } else {
                unset($fieldTags[$fieldUid]);
            }
        }

        $definitions = $this->_definitions($settings);
        $defined = array_column($definitions, 'name');

        foreach ($add as $name) {
            if (!in_array($name, $defined, true)) {
                $definitions[] = ['name' => $name, 'color' => null];
            }
        }

        return FieldManager::$plugin->savePartialSettings([
            'fieldTags' => $fieldTags,
            'tags' => $definitions,
        ]);
    }

    /**
     * Adds a tag to the tag list, so it shows on the Fields page before any field has it.
     */
    public function createTag(string $name, ?string $color = null): bool
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();
        $name = $this->_cleanNames([$name])[0] ?? null;

        if ($name === null) {
            return false;
        }

        $definitions = $this->_definitions($settings);

        if (in_array($name, array_column($definitions, 'name'), true)) {
            return true;
        }

        $definitions[] = ['name' => $name, 'color' => Color::tryFrom((string)$color)?->value];

        return FieldManager::$plugin->savePartialSettings(['tags' => $definitions]);
    }

    /**
     * Works out the settings for a new tag list, applying renames and deletions to the fields' tags too.
     * Used when the Tags settings page is saved, which posts the full list.
     *
     * @param array $rows Each `['name' => string, 'color' => ?string, 'original' => ?string]`, in order. `original`
     * is the tag's name before this save, or empty for a new tag.
     * @param string[]|null $listed The tags the page listed, if they may have changed since. Tags added after that are kept.
     * @return array{tags: array, fieldTags: array}
     */
    public function prepareTagSettings(array $rows, ?array $listed = null): array
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();
        $definitions = [];
        $renames = [];

        foreach ($rows as $row) {
            $name = $this->_cleanNames([(string)($row['name'] ?? '')])[0] ?? null;

            if ($name === null) {
                continue;
            }

            $original = trim((string)($row['original'] ?? ''));

            // Renaming a tag to one that's already listed combines them, so the fields of both keep the tag.
            if ($original !== '') {
                $renames[$original] = $name;
            }

            if (!in_array($name, array_column($definitions, 'name'), true)) {
                $definitions[] = ['name' => $name, 'color' => Color::tryFrom((string)($row['color'] ?? ''))?->value];
            }
        }

        $current = $this->getAllTags();
        $listed ??= array_column($current, 'name');

        foreach ($current as $tag) {
            if (!in_array($tag['name'], $listed, true) && !in_array($tag['name'], array_column($definitions, 'name'), true)) {
                $definitions[] = ['name' => $tag['name'], 'color' => $tag['color']];
            }
        }

        // Tags that were listed before this save but aren't now have been deleted, so they come off fields too.
        $deleted = array_diff($listed, array_keys($renames));
        $fieldTags = [];

        foreach ($settings->fieldTags as $fieldUid => $names) {
            $next = [];

            foreach ((array)$names as $name) {
                if (in_array($name, $deleted, true)) {
                    continue;
                }

                $next[] = $renames[$name] ?? $name;
            }

            if ($next = array_values(array_unique($next))) {
                $fieldTags[$fieldUid] = $next;
            }
        }

        return ['tags' => $definitions, 'fieldTags' => $fieldTags];
    }

    /**
     * Forgets a deleted field's tags.
     */
    public function removeField(string $fieldUid): bool
    {
        /* @var Settings $settings */
        $settings = FieldManager::$plugin->getSettings();

        if (!isset($settings->fieldTags[$fieldUid])) {
            return true;
        }

        $fieldTags = $settings->fieldTags;
        unset($fieldTags[$fieldUid]);

        return FieldManager::$plugin->savePartialSettings(['fieldTags' => $fieldTags]);
    }


    // Private Methods
    // =========================================================================

    private function _definitions(Settings $settings): array
    {
        $definitions = [];

        foreach ($settings->tags as $tag) {
            $name = is_array($tag) ? trim((string)($tag['name'] ?? '')) : '';

            if ($name !== '' && !in_array($name, array_column($definitions, 'name'), true)) {
                $definitions[] = ['name' => $name, 'color' => Color::tryFrom((string)($tag['color'] ?? ''))?->value];
            }
        }

        return $definitions;
    }

    private function _cleanNames(array $names): array
    {
        return array_values(array_unique(array_filter(array_map(static fn($name) => trim((string)$name), $names), static fn(string $name) => $name !== '')));
    }
}
