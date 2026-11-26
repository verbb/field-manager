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
