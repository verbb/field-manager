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

it('returns a readable message when a clone fails', function() {
    $origin = Fixtures::plainText();

    $result = CpActionRequest::run('base/clone-field', AdminUser::findAdmin(), [
        'fieldId' => $origin->id,
        'type' => PlainText::class,
        'name' => 'Copy',
        'handle' => $origin->handle,
    ]);

    $message = $result['response']?->data['message'] ?? null;

    expect($message)->toBeString()
        ->and($message)->not->toStartWith('{');
});

it('refuses to clone a field that does not exist', function() {
    $result = CpActionRequest::run('base/clone-field', AdminUser::findAdmin(), [
        'fieldId' => 999999,
        'type' => PlainText::class,
        'name' => 'Ghost',
        'handle' => 'ghost' . Fixtures::suffix(),
    ]);

    expect($result['status'])->toBe(400);
});

it('keeps the translation method when a save from an older modal leaves it out (N1)', function() {
    $field = Fixtures::plainText(['translationMethod' => 'site']);

    $result = CpActionRequest::run('base/save-field', AdminUser::findAdmin(), [
        'fieldId' => $field->id,
        'type' => PlainText::class,
        'name' => $field->name,
        'handle' => $field->handle,
        'types' => [PlainText::class => ['multiline' => false]],
    ]);

    Craft::$app->getFields()->refreshFields();

    expect($result['exception'])->toBeNull()
        ->and(Craft::$app->getFields()->getFieldById($field->id)->translationMethod)->toBe('site');
});

it('saves the translation method chosen in the edit modal (N1)', function() {
    $field = Fixtures::plainText(['translationMethod' => 'site']);

    CpActionRequest::run('base/save-field', AdminUser::findAdmin(), [
        'fieldId' => $field->id,
        'type' => PlainText::class,
        'name' => $field->name,
        'handle' => $field->handle,
        'translationMethod' => 'custom',
        'translationKeyFormat' => '{site.handle}',
        'types' => [PlainText::class => ['multiline' => false]],
    ]);

    Craft::$app->getFields()->refreshFields();
    $saved = Craft::$app->getFields()->getFieldById($field->id);

    expect($saved->translationMethod)->toBe('custom')
        ->and($saved->translationKeyFormat)->toBe('{site.handle}');
});

it('shows the current translation method in the edit modal (N1)', function() {
    $field = Fixtures::plainText(['translationMethod' => 'language']);

    $result = CpActionRequest::run('base/get-field-modal-body', AdminUser::findAdmin(), ['fieldId' => $field->id]);
    $html = $result['response']->data['html'] ?? '';

    expect($html)->toContain('name="translationMethod"')
        ->and($html)->toMatch('/<option value="language"[^>]*selected/');
});

it('keeps the translation method of the original when cloning without one (N1)', function() {
    $origin = Fixtures::plainText(['translationMethod' => 'site']);
    $handle = 'cloned' . Fixtures::suffix();

    CpActionRequest::run('base/clone-field', AdminUser::findAdmin(), [
        'fieldId' => $origin->id,
        'type' => PlainText::class,
        'name' => 'Cloned',
        'handle' => $handle,
    ]);

    Craft::$app->getFields()->refreshFields();

    expect(Craft::$app->getFields()->getFieldByHandle($handle)?->translationMethod)->toBe('site');
});

it('rejects saving a field that does not exist or an unknown type (FM-BUG-006)', function(array $body) {
    $result = CpActionRequest::run('base/save-field', AdminUser::findAdmin(), $body + [
        'type' => PlainText::class,
        'name' => 'Ghost',
        'handle' => 'ghost' . Fixtures::suffix(),
    ]);

    expect($result['status'])->toBe(400);
})->with([
    'missing field' => [['fieldId' => 999999]],
    'unknown type' => [['type' => \yii\base\Behavior::class]],
]);
