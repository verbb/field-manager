<?php

declare(strict_types=1);

use craft\fields\Matrix;
use craft\fields\PlainText;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;

/*
 * Characterises cloning before the 4.x clone rework. Tests named "currently …" pin known defects.
 */

function cloneOf(\craft\base\FieldInterface $origin, array $overrides = []): \craft\base\FieldInterface
{
    $fields = Craft::$app->getFields();
    $clone = $fields->createField([
        'type' => $origin::class,
        'name' => $overrides['name'] ?? $origin->name . ' Copy',
        'handle' => $overrides['handle'] ?? $origin->handle . 'Copy',
        'instructions' => $origin->instructions,
        'searchable' => $origin->searchable,
        'translationMethod' => $overrides['translationMethod'] ?? $origin->translationMethod,
        'translationKeyFormat' => $origin->translationKeyFormat,
        'settings' => $origin->getSettings(),
    ]);

    expect(FieldManager::$plugin->getService()->cloneField($clone, $origin))->toBeTrue();
    $fields->refreshFields();

    return $fields->getFieldByHandle($clone->handle);
}

it('clones a plain text field with its settings', function() {
    $origin = Fixtures::plainText(['charLimit' => 80, 'placeholder' => 'Name', 'translationMethod' => 'site']);
    $clone = cloneOf($origin);

    expect($clone)->toBeInstanceOf(PlainText::class)
        ->and($clone->id)->not->toBe($origin->id)
        ->and($clone->charLimit)->toBe(80)
        ->and($clone->placeholder)->toBe('Name')
        ->and($clone->translationMethod)->toBe('site');
});
