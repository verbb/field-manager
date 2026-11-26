<?php

declare(strict_types=1);

use craft\fields\Matrix;
use craft\fields\PlainText;
use Tests\Support\Fixtures;
use Tests\Support\ImportRunner;
use verbb\fieldmanager\FieldManager;

/*
 * Characterises import behaviour before the 4.x import engine rework. Tests named "currently …"
 * pin known defects from the 2026 audits; Phase 1 flips them to the correct behaviour.
 */

it('rejects JSON that cannot be parsed', function(string $json) {
    expect(FieldManager::$plugin->getImport()->getData($json))->toBeFalse();
})->with(['not json' => '{nope', 'scalar' => '"text"', 'null' => 'null']);

it('accepts an object of fields as well as a list', function() {
    $data = FieldManager::$plugin->getImport()->getData(json_encode(['a' => ['handle' => 'one'], 'b' => ['handle' => 'two']]));

    expect($data)->toBe([['handle' => 'one'], ['handle' => 'two']]);
});

it('round-trips a plain text field under a new handle', function() {
    $source = Fixtures::plainText(['name' => 'Summary', 'instructions' => 'Keep it short', 'charLimit' => 140, 'multiline' => true, 'translationMethod' => 'language']);
    $newHandle = 'summaryCopy' . Fixtures::suffix();

    $result = ImportRunner::run(ImportRunner::exportJson([$source->id]), [$source->handle => $newHandle]);
    $imported = Craft::$app->getFields()->getFieldByHandle($newHandle);

    expect($result['errors'])->toBe([])
        ->and($imported)->toBeInstanceOf(PlainText::class)
        ->and($imported->id)->not->toBe($source->id)
        ->and($imported->instructions)->toBe('Keep it short')
        ->and($imported->charLimit)->toBe(140)
        ->and($imported->multiline)->toBeTrue()
        ->and($imported->translationMethod)->toBe('language');
});

it('reports a handle clash instead of overwriting the existing field', function() {
    $source = Fixtures::plainText(['name' => 'Original']);

    $result = ImportRunner::run(ImportRunner::exportJson([$source->id]));

    expect($result['errors'])->toHaveKey($source->handle)
        ->and(Craft::$app->getFields()->getFieldById($source->id)->name)->toBe('Original');
});

it('skips fields the mapping marks as not imported', function() {
    $source = Fixtures::plainText();
    $newHandle = 'skipped' . Fixtures::suffix();

    ImportRunner::run(ImportRunner::exportJson([$source->id]), mapping: [['import' => 'noimport', 'name' => 'Skipped', 'handle' => $newHandle]]);

    expect(Craft::$app->getFields()->getFieldByHandle($newHandle))->toBeNull();
});

it('still imports exports written before 4.0.14 with numbers in place of numeric strings', function() {
    $source = Fixtures::field(\craft\fields\Dropdown::class, ['options' => [
        ['label' => 'First', 'value' => '01', 'default' => false],
        ['label' => 'Second', 'value' => 'b', 'default' => false],
    ]]);
    $newHandle = 'legacyOptions' . Fixtures::suffix();

    $result = ImportRunner::run(ImportRunner::exportJson([$source->id], legacy: true), [$source->handle => $newHandle]);

    expect($result['errors'])->toBe([])
        ->and(Craft::$app->getFields()->getFieldByHandle($newHandle))->not->toBeNull();
});
