<?php

declare(strict_types=1);

use craft\fields\Dropdown;
use craft\fields\Matrix;
use craft\fields\PlainText;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\ExportShape;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;

/*
 * Characterises the export JSON format. Decision D1 makes this format a public contract:
 * old files must keep importing and new files must import into older Field Manager versions.
 */

it('exports each field as the documented flat object', function() {
    $field = Fixtures::plainText(['name' => 'Summary', 'instructions' => 'Short text', 'translationMethod' => 'site']);
    $export = FieldManager::$plugin->getExport()->export([$field->id]);

    expect($export)->toHaveCount(1)
        ->and(array_keys($export[0]))->toBe(['name', 'handle', 'instructions', 'required', 'searchable', 'translationMethod', 'translationKeyFormat', 'type', 'settings'])
        ->and($export[0]['type'])->toBe(PlainText::class)
        ->and($export[0]['translationMethod'])->toBe('site')
        ->and($export[0]['instructions'])->toBe('Short text');
});

it('exports a top-level list, not an envelope, so older versions can import it', function() {
    $a = Fixtures::plainText();
    $b = Fixtures::plainText();

    expect(array_is_list(FieldManager::$plugin->getExport()->export([$a->id, $b->id])))->toBeTrue();
});

it('skips IDs that do not resolve to a field', function() {
    expect(FieldManager::$plugin->getExport()->export([999999]))->toBe([]);
});

it('keeps the plain text settings shape stable', function() {
    $field = Fixtures::plainText(['handle' => 'snapshotText', 'name' => 'Snapshot Text', 'multiline' => true, 'initialRows' => 6, 'charLimit' => 140, 'placeholder' => 'Type here']);
    $export = ExportShape::normalize(FieldManager::$plugin->getExport()->export([$field->id]));

    ExportShape::assertMatchesFixture('plain-text', $export);
});

it('exports Matrix entry types with their layout but not their nested field definitions', function() {
    $matrix = Fixtures::matrix();
    $export = FieldManager::$plugin->getExport()->export([$matrix->id]);
    $entryTypes = $export[0]['settings']['entryTypes'];

    $nestedUids = [];
    foreach ($matrix->getEntryTypes() as $entryType) {
        foreach ($entryType->getFieldLayout()->getCustomFields() as $nested) {
            $nestedUids[] = $nested->uid;
        }
    }

    $exportedUids = [];
    foreach ($entryTypes as $entryType) {
        foreach ($entryType['fieldLayout']['tabs'] as $tab) {
            foreach ($tab['elements'] as $element) {
                $exportedUids[] = $element['fieldUid'] ?? null;
            }
        }
    }

    expect($entryTypes)->toHaveCount(2)
        ->and(array_keys($entryTypes[0]))->toBe(['name', 'handle', 'fieldLayout'])
        ->and($exportedUids)->toBe($nestedUids)
        // Known gap FM-BUG-002: nested fields are referenced by UID only and never exported.
        ->and(json_encode($export))->not->toContain('"Caption"');
});

it('keeps the Matrix export shape stable', function() {
    $matrix = Fixtures::matrix(['handle' => 'snapshotBuilder', 'name' => 'Snapshot Builder']);
    $handles = [];
    foreach ($matrix->getEntryTypes() as $entryType) {
        $handles[$entryType->handle] = preg_replace('/[0-9a-f]{6}$/', '', $entryType->handle);
    }

    $export = ExportShape::normalize(ExportShape::stripSuffixes(FieldManager::$plugin->getExport()->export([$matrix->id]), $handles));

    ExportShape::assertMatchesFixture('matrix', $export);
});
