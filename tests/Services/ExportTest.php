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
use verbb\fieldmanager\services\Cloning;

/*
 * Characterises the export JSON format. Decision D1 makes this format a public contract:
 * old files must keep importing and new files must import into older Field Manager versions.
 */

it('exports each field as the documented flat object', function() {
    $field = Fixtures::plainText(['name' => 'Summary', 'instructions' => 'Short text', 'translationMethod' => 'site']);
    $export = FieldManager::$plugin->getExport()->export([$field->id]);

    expect($export)->toHaveCount(1)
        // The original keys every Field Manager version reads, then the 4.2 additions older versions ignore.
        ->and(array_keys($export[0]))->toBe(['name', 'handle', 'instructions', 'required', 'searchable', 'translationMethod', 'translationKeyFormat', 'type', 'settings', 'uid', '_fieldManager', ...Cloning::newerFieldAttributes()])
        ->and($export[0]['uid'])->toBe($field->uid)
        ->and($export[0]['_fieldManager']['formatVersion'])->toBe(2)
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

it('exports Matrix entry types with their layout, and nested fields only when asked', function() {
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
        ->and(array_keys($entryTypes[0]))->toBe(['name', 'handle', 'fieldLayout', 'uid', 'settings', 'overrides'])
        ->and($exportedUids)->toBe($nestedUids)
        // Without `$includeNestedFields`, nested fields are referenced by UID only.
        ->and(json_encode($export))->not->toContain('"Caption"')
        ->and(json_encode(FieldManager::$plugin->getExport()->export([$matrix->id], true)))->toContain('"Caption"');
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

it('exports a CKEditor 5 field with its editor settings on the field', function() {
    $field = Fixtures::field(\craft\ckeditor\Field::class, ['toolbar' => ['bold', 'italic'], 'characterLimit' => 500]);
    $settings = FieldManager::$plugin->getExport()->export([$field->id])[0]['settings'];

    // CKEditor 5 dropped shared configs; settings now live on the field itself.
    expect($settings['toolbar'])->toBe(['bold', 'italic'])
        ->and($settings['characterLimit'])->toBe(500)
        ->and($settings)->not->toHaveKey('ckeConfig');
});

it('keeps numeric-looking option values as strings in the export action (FM-BUG-004)', function() {
    $field = Fixtures::field(Dropdown::class, ['options' => [
        ['label' => 'First', 'value' => '01', 'default' => false],
        ['label' => 'Price', 'value' => '1.50', 'default' => false],
    ]]);

    $result = CpActionRequest::run('base/export', AdminUser::findAdmin(), ['selectedFields' => [$field->id]]);
    $json = CpActionRequest::templateVariables($result['response'])['json'] ?? null;

    expect($json)->toBeString();

    $options = json_decode($json, true)[0]['settings']['options'];

    expect($options[0]['value'])->toBe('01')
        ->and($options[1]['value'])->toBe('1.50');
});

it('round-trips numeric-looking option values byte for byte', function() {
    $source = Fixtures::field(Dropdown::class, ['options' => [
        ['label' => 'First', 'value' => '01', 'default' => false],
        ['label' => 'Price', 'value' => '1.50', 'default' => false],
    ]]);
    $newHandle = 'optionsCopy' . Fixtures::suffix();

    $result = Tests\Support\ImportRunner::run(Tests\Support\ImportRunner::exportJson([$source->id]), [$source->handle => $newHandle]);
    $imported = Craft::$app->getFields()->getFieldByHandle($newHandle);

    expect($result['errors'])->toBe([])
        ->and(array_column($imported->options, 'value'))->toBe(['01', '1.50']);
});

it('exports Neo block type colours and icons', function() {
    $neo = Fixtures::neo();
    $blockTypes = array_values(FieldManager::$plugin->getExport()->export([$neo->id])[0]['settings']['blockTypes']);

    expect($blockTypes[0])->toHaveKeys(['iconFilename', 'color']);
});
