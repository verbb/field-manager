<?php

declare(strict_types=1);

use Tests\Support\Fixtures;
use Tests\Support\ImportRunner;
use verbb\fieldmanager\FieldManager;

/*
 * Characterises third-party field types before the field-type handler registry replaces this code.
 */

it('exports Neo block types with Neo 5 limits and their layouts', function() {
    $neo = Fixtures::neo();
    $export = FieldManager::$plugin->getExport()->export([$neo->id]);
    $blockTypes = array_values($export[0]['settings']['blockTypes']);

    expect($blockTypes)->toHaveCount(2)
        ->and($blockTypes[0]['minBlocks'])->toBe(1)
        ->and($blockTypes[0]['maxBlocks'])->toBe(3)
        ->and($blockTypes[0]['fieldLayout']['tabs'][0]['elements'])->toHaveCount(2);
});

it('imports a Neo field into the same install with its block type layouts', function() {
    $neo = Fixtures::neo();
    $newHandle = 'neoImported' . Fixtures::suffix();

    $result = ImportRunner::run(ImportRunner::exportJson([$neo->id]), [$neo->handle => $newHandle]);
    $imported = Craft::$app->getFields()->getFieldByHandle($newHandle);

    expect($result['errors'])->toBe([])
        ->and($imported)->toBeInstanceOf(\benf\neo\Field::class)
        ->and($imported->getBlockTypes())->toHaveCount(2)
        ->and($imported->getBlockTypes()[0]->getFieldLayout()->getCustomFields())->toHaveCount(2);
});

it('exports a Super Table 4 field as a Matrix field with entry types (N3)', function() {
    $text = Fixtures::plainText();
    $entryType = Fixtures::entryType('Row', [$text]);
    $field = Fixtures::field(\verbb\supertable\fields\SuperTableField::class, ['entryTypes' => [$entryType]]);

    $export = FieldManager::$plugin->getExport()->export([$field->id]);

    expect($export[0]['type'])->toBe(\verbb\supertable\fields\SuperTableField::class)
        ->and($export[0]['settings']['entryTypes'])->toHaveCount(1)
        ->and($export[0]['settings']['entryTypes'][0]['name'])->toBe('Row')
        ->and($export[0]['settings'])->not->toHaveKey('blockTypes');
});

it('clones a Super Table 4 field with copies of its entry types (N3)', function() {
    $text = Fixtures::plainText();
    $entryType = Fixtures::entryType('Row', [$text]);
    $origin = Fixtures::field(\verbb\supertable\fields\SuperTableField::class, ['entryTypes' => [$entryType]]);
    $clone = Craft::$app->getFields()->createField([
        'type' => \verbb\supertable\fields\SuperTableField::class,
        'name' => 'Table Copy',
        'handle' => 'tableCopy' . Fixtures::suffix(),
        'settings' => $origin->getSettings(),
    ]);

    expect(FieldManager::$plugin->getService()->cloneField($clone, $origin))->toBeTrue();

    $copy = Craft::$app->getFields()->getFieldById($clone->id)->getEntryTypes()[0];

    expect($copy->id)->not->toBe($entryType->id)
        ->and($copy->name)->toBe('Row Copy')
        ->and(array_map(fn($f) => $f->handle, $copy->getFieldLayout()->getCustomFields()))->toBe([$text->handle]);
});

it('imports a Super Table 4 field as a Matrix-shaped field (N3)', function() {
    $text = Fixtures::plainText();
    $entryType = Fixtures::entryType('Row', [$text]);
    $source = Fixtures::field(\verbb\supertable\fields\SuperTableField::class, ['entryTypes' => [$entryType]]);
    $newHandle = 'tableImported' . Fixtures::suffix();

    $result = ImportRunner::run(ImportRunner::exportJson([$source->id]), [$source->handle => $newHandle]);
    $imported = Craft::$app->getFields()->getFieldByHandle($newHandle);

    expect($result['errors'])->toBe([])
        ->and($imported)->toBeInstanceOf(\verbb\supertable\fields\SuperTableField::class)
        ->and($imported->getEntryTypes())->toHaveCount(1);
});

it('imports a Neo block type that has no sort order (N8)', function() {
    $neo = Fixtures::neo();
    $export = FieldManager::$plugin->getExport()->export([$neo->id]);
    foreach ($export[0]['settings']['blockTypes'] as $key => $blockType) {
        unset($export[0]['settings']['blockTypes'][$key]['sortOrder']);
    }
    $newHandle = 'neoUnsorted' . Fixtures::suffix();

    $result = ImportRunner::run(json_encode($export), [$neo->handle => $newHandle]);

    expect($result['errors'])->toBe([])
        ->and(Craft::$app->getFields()->getFieldByHandle($newHandle)?->getBlockTypes())->toHaveCount(2);
});

it('imports a Neo block type that has no fields from the console', function() {
    $neo = Fixtures::neo();
    $export = FieldManager::$plugin->getExport()->export([$neo->id]);
    $export[0]['settings']['blockTypes']['new2']['fieldLayout'] = null;
    $newHandle = 'neoEmptyLayout' . Fixtures::suffix();
    $layoutsBefore = count(Craft::$app->getFields()->getAllLayouts());

    expect(Craft::$app->getRequest()->getIsConsoleRequest())->toBeTrue();

    $result = ImportRunner::run($export, [$neo->handle => $newHandle]);
    $blockTypes = Craft::$app->getFields()->getFieldByHandle($newHandle)?->getBlockTypes() ?? [];

    expect($result['errors'])->toBe([])
        ->and(array_map(fn($type) => count($type->getFieldLayout()->getCustomFields()), $blockTypes))->toBe([2, 0])
        // Only the first block type has a layout to save.
        ->and(count(Craft::$app->getFields()->getAllLayouts()))->toBe($layoutsBefore + 1);
});

it('removes the layouts it saved when a Neo import fails (FM-BUG-003)', function() {
    $neo = Fixtures::neo();
    $json = ImportRunner::exportJson([$neo->id]);
    $layoutsBefore = count(Craft::$app->getFields()->getAllLayouts());

    // The field's own name and handle are valid, so the block type layouts get saved; with no block type
    // allowed at the top level, Neo then refuses the field.
    $data = json_decode($json, true);
    $data[0]['handle'] = 'neoBroken' . Fixtures::suffix();
    foreach ($data[0]['settings']['blockTypes'] as $key => $blockType) {
        $data[0]['settings']['blockTypes'][$key]['topLevel'] = false;
    }

    $result = ImportRunner::run($data);

    expect($result['errors'])->toHaveKey($data[0]['handle']);

    Craft::$app->getFields()->refreshFields();
    expect(count(Craft::$app->getFields()->getAllLayouts()))->toBe($layoutsBefore);
});
