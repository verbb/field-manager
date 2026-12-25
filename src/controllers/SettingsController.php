<?php
namespace verbb\fieldmanager\controllers;

use verbb\fieldmanager\FieldManager;

use verbb\base\controllers\SettingsController as BaseSettingsController;

class SettingsController extends BaseSettingsController
{
    // Protected Methods
    // =========================================================================

    /**
     * The Tags page posts its table as `tagRows`. Rows keyed `t0`, `t1` and so on are the tags it listed, in order,
     * so renames and deletions can be carried over to the fields that have them. It posts their names as `listedTags`,
     * as the tags may have changed since the page was opened.
     */
    protected function prepareSubmittedSettings(array $settings): array
    {
        if (!array_key_exists('tagRows', $settings)) {
            return $settings;
        }

        $tags = FieldManager::$plugin->getTags();
        $listed = array_column($tags->getAllTags(), 'name');

        if (array_key_exists('listedTags', $settings)) {
            $listed = is_array($settings['listedTags']) ? array_values($settings['listedTags']) : [];
        }

        $rows = [];

        foreach ((array)($settings['tagRows'] ?: []) as $key => $row) {
            $index = preg_match('/^t(\d+)$/', (string)$key, $match) ? (int)$match[1] : null;

            $rows[] = [
                'name' => $row['name'] ?? '',
                'color' => $row['color'] ?? null,
                'original' => $index !== null ? ($listed[$index] ?? null) : null,
            ];
        }

        unset($settings['tagRows'], $settings['listedTags']);

        return array_merge($settings, $tags->prepareTagSettings($rows, $listed));
    }
}
