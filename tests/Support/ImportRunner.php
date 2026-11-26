<?php

declare(strict_types=1);

namespace Tests\Support;

use Craft;
use verbb\fieldmanager\FieldManager;

/**
 * Drives the import service the same way the map screen does: parse, map, then import.
 */
final class ImportRunner
{
    /**
     * Builds the mapping the import form posts, keeping every field and renaming handles when asked.
     */
    public static function mappingFor(array $data, array $handles = []): array
    {
        $mapping = [];

        foreach ($data as $key => $field) {
            $row = [
                'import' => 'import',
                'name' => $field['name'] ?? '',
                'handle' => $handles[$field['handle'] ?? ''] ?? ($field['handle'] ?? ''),
            ];

            foreach ($field['settings']['entryTypes'] ?? [] as $entryTypeKey => $entryType) {
                $row['settings']['entryTypes'][$entryTypeKey] = [
                    'import' => 'import',
                    'name' => $entryType['name'] ?? '',
                    'handle' => $entryType['handle'] ?? '',
                ];
            }

            foreach ($field['settings']['blockTypes'] ?? [] as $blockTypeKey => $blockType) {
                $row['settings']['blockTypes'][$blockTypeKey] = [
                    'import' => 'import',
                    'name' => $blockType['name'] ?? '',
                    'handle' => $blockType['handle'] ?? '',
                ];
            }

            $mapping[$key] = $row;
        }

        return $mapping;
    }

    /**
     * @return array{data: array|false, errors: array}
     */
    public static function run(string|array $json, array $handles = [], ?array $mapping = null): array
    {
        $import = FieldManager::$plugin->getImport();
        $data = $import->getData(is_array($json) ? json_encode($json, JSON_THROW_ON_ERROR) : $json);

        if ($data === false) {
            return ['data' => false, 'errors' => []];
        }

        $errors = $import->import($import->prepFieldsForImport($mapping ?? self::mappingFor($data, $handles), $data));
        Craft::$app->getFields()->refreshFields();

        return ['data' => $data, 'errors' => $errors];
    }

    /**
     * Mirrors the export controller's JSON encoding, so imports see exactly what a download contains.
     * `$legacy` reproduces exports before 4.0.14, which used JSON_NUMERIC_CHECK.
     */
    public static function exportJson(array $fieldIds, bool $legacy = false): string
    {
        return json_encode(FieldManager::$plugin->getExport()->export($fieldIds), JSON_PRETTY_PRINT | ($legacy ? JSON_NUMERIC_CHECK : 0));
    }
}
