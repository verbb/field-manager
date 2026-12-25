<?php

declare(strict_types=1);

use craft\fields\Matrix;
use craft\fields\Color;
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

it('imports a Matrix field into the same install with working entry types', function() {
    $matrix = Fixtures::matrix();
    $newHandle = 'builderCopy' . Fixtures::suffix();

    $result = ImportRunner::run(ImportRunner::exportJson([$matrix->id]), [$matrix->handle => $newHandle]);
    $imported = Craft::$app->getFields()->getFieldByHandle($newHandle);

    expect($result['errors'])->toBe([])
        ->and($imported)->toBeInstanceOf(Matrix::class);

    $sourceTypes = $matrix->getEntryTypes();
    $importedTypes = $imported->getEntryTypes();

    expect($importedTypes)->toHaveCount(2);

    foreach ($importedTypes as $i => $entryType) {
        $sourceHandles = array_map(fn($f) => $f->handle, $sourceTypes[$i]->getFieldLayout()->getCustomFields());
        $importedHandles = array_map(fn($f) => $f->handle, $entryType->getFieldLayout()->getCustomFields());

        expect($entryType->id)->not->toBe($sourceTypes[$i]->id)
            ->and($importedHandles)->toBe($sourceHandles)
            // A taken entry type handle gets the lowest free number instead of a random suffix.
            ->and($entryType->handle)->toBe($sourceTypes[$i]->handle . '2');
    }
});

it('warns when a Matrix import refers to nested fields this site does not have (FM-BUG-002, #89)', function() {
    $matrix = Fixtures::matrix();
    $json = ImportRunner::exportJson([$matrix->id]);
    $matrixHandle = $matrix->handle;

    // Simulate a different install: the Matrix and its nested fields don't exist there.
    $fields = Craft::$app->getFields();
    $nested = [];
    foreach ($matrix->getEntryTypes() as $entryType) {
        foreach ($entryType->getFieldLayout()->getCustomFields() as $field) {
            $nested[$field->id] = $field;
        }
    }
    $fields->deleteField($matrix);
    foreach ($nested as $field) {
        $fields->deleteField($field);
    }
    $fields->refreshFields();

    $result = ImportRunner::run($json);
    $warnings = FieldManager::$plugin->getImport()->getWarnings();

    // The import still completes, but no longer looks complete: each entry type with missing fields is named.
    // Exporting and remapping nested fields is the 4.2 import engine's job.
    expect($result['errors'])->toBe([])
        ->and($fields->getFieldByHandle($matrixHandle))->toBeInstanceOf(Matrix::class)
        ->and($warnings)->toHaveCount(2)
        ->and($warnings[0])->toContain('Text Block')->toContain('2 fields')
        ->and($warnings[1])->toContain('Image Block');
});

it('reports nothing to warn about when every nested field exists', function() {
    $matrix = Fixtures::matrix();
    ImportRunner::run(ImportRunner::exportJson([$matrix->id]), [$matrix->handle => 'builderWarn' . Fixtures::suffix()]);

    expect(FieldManager::$plugin->getImport()->getWarnings())->toBe([]);
});

it('leaves no entry types behind when a Matrix import fails (FM-BUG-003)', function() {
    $matrix = Fixtures::matrix();
    $before = count(Craft::$app->getEntries()->getAllEntryTypes());

    // Importing under the existing handle clashes; the clash is found before any entry type is created.
    $result = ImportRunner::run(ImportRunner::exportJson([$matrix->id]));

    expect($result['errors'])->toHaveKey($matrix->handle)
        ->and(count(Craft::$app->getEntries()->getAllEntryTypes()))->toBe($before);
});

it('leaves out Matrix entry types the mapping skips', function() {
    $matrix = Fixtures::matrix();
    $newHandle = 'builderPartial' . Fixtures::suffix();
    $json = ImportRunner::exportJson([$matrix->id]);
    $data = FieldManager::$plugin->getImport()->getData($json);
    $mapping = ImportRunner::mappingFor($data, [$matrix->handle => $newHandle]);
    $mapping[0]['settings']['entryTypes'][1]['import'] = 'noimport';

    ImportRunner::run($json, mapping: $mapping);
    $imported = Craft::$app->getFields()->getFieldByHandle($newHandle);

    expect($imported->getEntryTypes())->toHaveCount(1)
        ->and($imported->getEntryTypes()[0]->name)->toBe('Text Block');
});

it('still imports exports written before 4.1.0 with numbers in place of numeric strings', function() {
    $source = Fixtures::field(\craft\fields\Dropdown::class, ['options' => [
        ['label' => 'First', 'value' => '01', 'default' => false],
        ['label' => 'Second', 'value' => 'b', 'default' => false],
    ]]);
    $newHandle = 'legacyOptions' . Fixtures::suffix();

    $result = ImportRunner::run(ImportRunner::exportJson([$source->id], legacy: true), [$source->handle => $newHandle]);

    expect($result['errors'])->toBe([])
        ->and(Craft::$app->getFields()->getFieldByHandle($newHandle))->not->toBeNull();
});

it('reports a field whose type is not installed instead of skipping it silently (N5)', function() {
    $handle = 'missingType' . Fixtures::suffix();

    $result = ImportRunner::run([[
        'name' => 'Missing Type', 'handle' => $handle, 'instructions' => '', 'required' => false,
        'searchable' => false, 'type' => 'vendor\\missing\\SomeField', 'settings' => [],
    ]]);

    expect($result['errors'][$handle]['type'][0] ?? '')->toContain('isn’t installed')
        ->and(Craft::$app->getFields()->getFieldByHandle($handle))->toBeNull();
});

it('rejects a Craft 4 Matrix export that uses block types, explaining why (FM-BUG-007)', function() {
    $handle = 'legacyMatrix' . Fixtures::suffix();
    $before = count(Craft::$app->getEntries()->getAllEntryTypes());
    $payload = [[
        'name' => 'Legacy Matrix', 'handle' => $handle, 'instructions' => '', 'required' => false,
        'searchable' => false, 'translationMethod' => 'site', 'type' => Matrix::class,
        'settings' => ['minBlocks' => 0, 'maxBlocks' => null, 'blockTypes' => ['new1' => [
            'name' => 'Text', 'handle' => 'text',
            'fields' => ['new1' => ['name' => 'Body', 'handle' => 'body', 'type' => PlainText::class, 'typesettings' => []]],
        ]]],
    ]];

    $result = ImportRunner::run($payload);

    expect($result['errors'][$handle]['type'][0] ?? '')->toContain('Craft 4 or earlier')
        ->and(Craft::$app->getFields()->getFieldByHandle($handle))->toBeNull()
        ->and(count(Craft::$app->getEntries()->getAllEntryTypes()))->toBe($before);
});

it('flags a Craft 4 Matrix export on the map screen before anything is imported', function() {
    $data = FieldManager::$plugin->getImport()->getData(json_encode([[
        'name' => 'Legacy Matrix', 'handle' => 'legacyMap', 'type' => Matrix::class,
        'settings' => ['blockTypes' => ['new1' => ['name' => 'Text', 'handle' => 'text', 'fields' => []]]],
    ]]));

    $html = Tests\Support\CpRender::template('field-manager/import/map', ['fields' => $data, 'mapData' => FieldManager::$plugin->getImport()->getMapData($data), 'errors' => []]);

    expect($html)->toContain('Craft 4 or earlier')
        ->and($html)->not->toContain('name="fields[0][import]"');
});

it('rejects a Craft 2 export, explaining why (decision D5)', function() {
    $handle = 'craftTwo' . Fixtures::suffix();

    $result = ImportRunner::run([[
        'name' => 'Craft Two', 'handle' => $handle, 'instructions' => '', 'required' => false,
        'searchable' => false, 'translatable' => true, 'type' => 'PlainText',
        'settings' => ['placeholder' => '', 'maxLength' => 50, 'multiline' => false, 'initialRows' => 4],
    ]]);

    expect($result['errors'][$handle]['type'][0] ?? '')->toContain('Craft 2')
        ->and(Craft::$app->getFields()->getFieldByHandle($handle))->toBeNull();
});

it('round-trips a CKEditor 5 field with its editor settings', function() {
    $source = Fixtures::field(\craft\ckeditor\Field::class, ['toolbar' => ['heading', 'bold', 'link'], 'characterLimit' => 300]);
    $newHandle = 'editorCopy' . Fixtures::suffix();

    $result = ImportRunner::run(ImportRunner::exportJson([$source->id]), [$source->handle => $newHandle]);
    $field = Craft::$app->getFields()->getFieldByHandle($newHandle);

    expect($result['errors'])->toBe([])
        ->and($field)->toBeInstanceOf(\craft\ckeditor\Field::class)
        ->and($field->toolbar)->toBe(['heading', 'bold', 'link'])
        ->and($field->characterLimit)->toBe(300);
});

it('imports a CKEditor 4 export on CKEditor 5 by moving its config onto the field (N10)', function() {
    $handle = 'legacyEditor' . Fixtures::suffix();

    $result = ImportRunner::run([[
        'name' => 'Legacy Editor', 'handle' => $handle, 'instructions' => '', 'required' => false,
        'searchable' => true, 'translationMethod' => 'none', 'type' => \craft\ckeditor\Field::class,
        'settings' => ['ckeConfig' => [
            'uid' => \craft\helpers\StringHelper::UUID(), 'name' => 'Simple',
            'toolbar' => ['bold', 'italic', 'link'], 'headingLevels' => [2, 3],
        ]],
    ]]);

    $field = Craft::$app->getFields()->getFieldByHandle($handle);

    expect($result['errors'])->toBe([])
        ->and($field)->toBeInstanceOf(\craft\ckeditor\Field::class)
        ->and($field->toolbar)->toBe(['bold', 'italic', 'link'])
        ->and($field->headingLevels)->toBe([2, 3]);
});

it('keeps settings already on the field over the old shared CKEditor config', function() {
    $handle = 'mixedEditor' . Fixtures::suffix();

    ImportRunner::run([[
        'name' => 'Mixed Editor', 'handle' => $handle, 'type' => \craft\ckeditor\Field::class,
        'settings' => ['toolbar' => ['heading'], 'ckeConfig' => ['toolbar' => ['bold']]],
    ]]);

    expect(Craft::$app->getFields()->getFieldByHandle($handle)->toolbar)->toBe(['heading']);
});

it('gives settings the file is too old to have the value Craft gives older fields', function() {
    $handle = 'oldColor' . Fixtures::suffix();
    $file = json_encode([['name' => 'Old Color', 'handle' => $handle, 'type' => Color::class, 'settings' => ['palette' => [], 'defaultColor' => null]]]);

    $result = ImportRunner::run($file);
    $fields = Craft::$app->getFields();
    $field = $fields->getFieldByHandle($handle);

    expect($result['errors'])->toBe([])
        ->and($field)->toBeInstanceOf(Color::class)
        ->and($field->allowCustomColors)->toBeTrue();
});

it('keeps an existing field’s value for settings the file is too old to have', function() {
    $handle = 'keptColor' . Fixtures::suffix();
    $fields = Craft::$app->getFields();
    $palette = [['color' => '#ff0000', 'label' => 'Red', 'default' => true]];
    $field = $fields->createField(['type' => Color::class, 'name' => 'Kept Color', 'handle' => $handle, 'settings' => ['palette' => $palette, 'allowCustomColors' => false]]);
    expect($fields->saveField($field))->toBeTrue();

    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode([['name' => 'Kept Color', 'handle' => $handle, 'type' => Color::class, 'settings' => ['palette' => [['color' => '#00ff00', 'label' => 'Green', 'default' => true]]]]]));
    $plan = $import->createPlan($data);
    $result = $import->applyPlan($plan, [$plan->items[0]->key => ['action' => 'update']], true);
    $fields->refreshFields();
    $updated = $fields->getFieldByHandle($handle);

    expect($result->failed)->toBe([])
        ->and($updated->id)->toBe($field->id)
        ->and($updated->palette[0]['color'])->toBe('#00ff00')
        ->and($updated->allowCustomColors)->toBeFalse();
});

it('turns custom colors on, and says so, when an older file would leave a Color field with no colors', function() {
    $handle = 'emptyColor' . Fixtures::suffix();
    $fields = Craft::$app->getFields();
    $field = $fields->createField(['type' => Color::class, 'name' => 'Empty Color', 'handle' => $handle, 'settings' => ['palette' => [['color' => '#ff0000', 'label' => 'Red', 'default' => true]], 'allowCustomColors' => false]]);
    expect($fields->saveField($field))->toBeTrue();

    $import = FieldManager::$plugin->getImport();
    $plan = $import->createPlan($import->getData(json_encode([['name' => 'Empty Color', 'handle' => $handle, 'type' => Color::class, 'settings' => ['presets' => [], 'defaultColor' => null]]])));
    $result = $import->applyPlan($plan, [$plan->items[0]->key => ['action' => 'update']], true);
    $fields->refreshFields();

    expect(array_column($plan->items[0]->diff, 'setting'))->toContain('allowCustomColors')
        ->and($result->failed)->toBe([])
        ->and($fields->getFieldByHandle($handle)->allowCustomColors)->toBeTrue();
});
