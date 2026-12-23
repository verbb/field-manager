<?php

declare(strict_types=1);

use craft\fields\Matrix;
use craft\fields\PlainText;
use craft\helpers\Html;
use craft\helpers\Json;
use craft\web\CpScreenResponseBehavior;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\Fixtures;

/*
 * The 4.2 field actions: Clone in Craft's field editor and the export preview.
 */

/**
 * Posts the clone screen the way Craft's field editor does, with the type's settings under `types[<id>]`.
 */
function saveClone(\craft\base\FieldInterface $origin, array $body, array $settings): array
{
    return CpActionRequest::run('fields/save-clone', AdminUser::findAdmin(), $body + [
        'originFieldId' => $origin->id,
        'type' => $origin::class,
        'types' => [Html::id($origin::class) => $settings],
    ]);
}

it('opens Craft’s field editor filled in from the field, saving to the clone action', function() {
    $origin = Fixtures::plainText(['name' => 'Clone Source', 'charLimit' => 42, 'instructions' => 'Keep it short.']);

    $result = CpActionRequest::run('fields/clone', AdminUser::findAdmin(), ['fieldId' => $origin->id]);
    /** @var CpScreenResponseBehavior $screen */
    $screen = $result['response']->getBehavior(CpScreenResponseBehavior::NAME);
    $html = CpActionRequest::within(AdminUser::findAdmin(), fn() => ($screen->contentHtml)());

    expect($screen->action)->toBe('field-manager/fields/save-clone')
        ->and($screen->title)->toBe('Clone “Clone Source”')
        ->and($screen->altActions)->toBe([])
        ->and($html)->toContain('name="originFieldId"')
        ->toContain('Copying every setting from Clone Source.')
        ->toContain('value="Clone Source Copy"')
        ->toContain('Keep it short.')
        ->toContain('value="42"');
});

it('asks whether a Matrix clone copies or shares its entry types', function() {
    $origin = Fixtures::matrix();

    $result = CpActionRequest::run('fields/clone', AdminUser::findAdmin(), ['fieldId' => $origin->id]);
    $screen = $result['response']->getBehavior(CpScreenResponseBehavior::NAME);
    $html = CpActionRequest::within(AdminUser::findAdmin(), fn() => ($screen->contentHtml)());

    expect($html)->toContain('name="entryTypes"')->toContain('Share them with Page Builder');
});

it('saves the clone screen as a new field with the settings it was given', function() {
    $origin = Fixtures::plainText(['charLimit' => 42]);
    $handle = 'savedClone' . Fixtures::suffix();

    $result = saveClone($origin, ['name' => 'Saved Clone', 'handle' => $handle, 'instructions' => 'Changed.'], ['charLimit' => 99]);
    $clone = Craft::$app->getFields()->getFieldByHandle($handle);

    expect($result['status'])->toBe(200)
        ->and($result['response']->data['field']['id'] ?? null)->toBe($clone?->id)
        ->and($clone)->toBeInstanceOf(PlainText::class)
        ->and($clone->charLimit)->toBe(99)
        ->and($clone->instructions)->toBe('Changed.');
});

it('copies a Matrix clone’s entry types unless they’re shared', function() {
    $origin = Fixtures::matrix();
    $originTypeIds = array_map(fn($type) => $type->id, $origin->getEntryTypes());
    $settings = $origin->getSettings();
    $copied = 'copiedBuilder' . Fixtures::suffix();
    $shared = 'sharedBuilder' . Fixtures::suffix();

    saveClone($origin, ['name' => 'Copied Builder', 'handle' => $copied], $settings);
    saveClone($origin, ['name' => 'Shared Builder', 'handle' => $shared, 'entryTypes' => 'share'], $settings);

    /** @var Matrix $copy */
    $copy = Craft::$app->getFields()->getFieldByHandle($copied);
    /** @var Matrix $share */
    $share = Craft::$app->getFields()->getFieldByHandle($shared);

    expect(array_intersect(array_map(fn($type) => $type->id, $copy->getEntryTypes()), $originTypeIds))->toBe([])
        ->and(array_map(fn($type) => $type->id, $share->getEntryTypes()))->toBe($originTypeIds);
});

it('refuses the clone screen where admin changes are off', function() {
    $origin = Fixtures::plainText();

    expect(CpActionRequest::run('fields/clone', AdminUser::findAdmin(), ['fieldId' => $origin->id], allowAdminChanges: false)['status'])->toBe(403);
});

it('previews an export with the fields a Matrix field’s entry types use, listed first', function() {
    $origin = Fixtures::matrix();

    $data = CpActionRequest::run('base/export-preview', AdminUser::findAdmin(), ['fieldIds' => [$origin->id]], allowAdminChanges: false)['response']->data;
    $exported = array_column(Json::decode($data['json']), 'handle');

    expect(array_column($data['fields'], 'id'))->toBe([$origin->id])
        ->and(array_column($data['nested'], 'name'))->toEqualCanonicalizing(['Heading', 'Body', 'Caption'])
        ->and($data['nested'][0]['usedBy'])->toBe(['Page Builder'])
        ->and(end($exported))->toBe($origin->handle)
        ->and($exported)->toHaveCount(4);
});

it('leaves out the nested fields an export preview isn’t given', function() {
    $origin = Fixtures::matrix();
    $heading = collect($origin->getEntryTypes()[0]->getFieldLayout()->getCustomFields())->firstWhere('name', 'Heading');

    $data = CpActionRequest::run('base/export-preview', AdminUser::findAdmin(), ['fieldIds' => [$origin->id], 'nestedIds' => [$heading->id]])['response']->data;

    expect(array_column(Json::decode($data['json']), 'handle'))->toBe([$heading->handle, $origin->handle])
        ->and($data['exportIds'])->toBe([$heading->id, $origin->id]);
});
