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
