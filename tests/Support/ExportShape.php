<?php

declare(strict_types=1);

namespace Tests\Support;

/**
 * Normalises export arrays for stable snapshots: UIDs, IDs and generated handles vary per run.
 */
final class ExportShape
{
    public static function normalize(array $export, array $knownUids = []): array
    {
        $map = [];
        $index = 0;

        foreach ($knownUids as $label => $uid) {
            $map[$uid] = '<uid:' . $label . '>';
        }

        $walk = static function(mixed $value, ?string $key = null) use (&$walk, &$map, &$index): mixed {
            if (is_array($value)) {
                $out = [];

                foreach ($value as $k => $v) {
                    $out[$k] = $walk($v, is_string($k) ? $k : null);
                }

                return $out;
            }

            if (is_string($value) && preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i', $value)) {
                return $map[$value] ??= '<uid:' . (++$index) . '>';
            }

            if (in_array($key, ['id', 'fieldLayoutId', 'dateAdded', 'craftVersion', 'pluginVersion'], true) && $value !== null) {
                return '<' . $key . '>';
            }

            return $value;
        };

        return $walk($export);
    }

    /**
     * Compares with tests/Fixtures/exports/<name>.json. A missing fixture is written and the test fails,
     * so a new or intentionally changed format is always reviewed in the diff before it's accepted.
     */
    public static function assertMatchesFixture(string $name, array $export): void
    {
        $path = dirname(__DIR__) . '/Fixtures/exports/' . $name . '.json';
        $json = json_encode($export, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR) . "\n";

        if (!is_file($path)) {
            if (!is_dir(dirname($path))) {
                mkdir(dirname($path), 0775, true);
            }
            file_put_contents($path, $json);
            \PHPUnit\Framework\Assert::fail('Created export fixture ' . $name . '.json. Review it and rerun.');
        }

        \PHPUnit\Framework\Assert::assertSame((string)file_get_contents($path), $json, 'Export format changed: ' . $name . '.json');
    }

    public static function stripSuffixes(array $export, array $handles): array
    {
        $json = json_encode($export, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);

        foreach ($handles as $handle => $label) {
            $json = str_replace($handle, $label, $json);
        }

        return json_decode($json, true, 512, JSON_THROW_ON_ERROR);
    }
}
