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

it('clones a Matrix field keeping each entry type layout in its original order (#95)', function() {
    $origin = Fixtures::matrix();
    $clone = cloneOf($origin);

    $originTypes = $origin->getEntryTypes();
    $cloneTypes = $clone->getEntryTypes();

    expect($clone)->toBeInstanceOf(Matrix::class)
        ->and($cloneTypes)->toHaveCount(count($originTypes));

    foreach ($cloneTypes as $i => $entryType) {
        $originHandles = array_map(fn($f) => $f->handle, $originTypes[$i]->getFieldLayout()->getCustomFields());
        $cloneHandles = array_map(fn($f) => $f->handle, $entryType->getFieldLayout()->getCustomFields());

        expect($cloneHandles)->toBe($originHandles);
    }
});

it('names duplicated Matrix entry types as readable copies', function() {
    $origin = Fixtures::matrix();
    $clone = cloneOf($origin);

    // Reusing the original entry types instead is a 4.1 clone option (FM-FEAT-001).
    foreach ($clone->getEntryTypes() as $i => $entryType) {
        $source = $origin->getEntryTypes()[$i];

        expect($entryType->id)->not->toBe($source->id)
            ->and($entryType->name)->toBe($source->name . ' Copy')
            ->and($entryType->handle)->toBe($source->handle . 'Copy');
    }
});

it('numbers a copy handle that is already taken', function() {
    $origin = Fixtures::matrix();
    $first = cloneOf($origin, ['handle' => $origin->handle . 'One']);
    $second = cloneOf($origin, ['handle' => $origin->handle . 'Two']);

    $handle = $origin->getEntryTypes()[0]->handle;

    expect($first->getEntryTypes()[0]->handle)->toBe($handle . 'Copy')
        ->and($second->getEntryTypes()[0]->handle)->toBe($handle . 'Copy2');
});

it('carries entry type settings onto the copies', function() {
    $text = Fixtures::plainText();
    $source = Fixtures::entryType('Titled', [$text], [
        'hasTitleField' => false,
        'titleFormat' => '{dateCreated|date}',
        'showSlugField' => false,
        'description' => 'A described entry type',
    ]);
    $origin = Fixtures::field(Matrix::class, ['entryTypes' => [$source]]);

    $copy = cloneOf($origin)->getEntryTypes()[0];

    expect($copy->hasTitleField)->toBeFalse()
        ->and($copy->titleFormat)->toBe('{dateCreated|date}')
        ->and($copy->showSlugField)->toBeFalse()
        ->and($copy->description)->toBe('A described entry type');
});

it('gives cloned layouts their own tab and element UIDs', function() {
    $origin = Fixtures::matrix();
    $clone = cloneOf($origin);

    $uids = static function(\craft\models\FieldLayout $layout): array {
        $uids = [];
        foreach ($layout->getTabs() as $tab) {
            $uids[] = $tab->uid;
            foreach ($tab->getElements() as $element) {
                $uids[] = $element->uid;
            }
        }

        return $uids;
    };

    expect(array_intersect(
        $uids($clone->getEntryTypes()[0]->getFieldLayout()),
        $uids($origin->getEntryTypes()[0]->getFieldLayout()),
    ))->toBe([]);
});

it('keeps Matrix entry type groups when cloning', function() {
    if (!property_exists(\craft\models\EntryType::class, 'group')) {
        expect(true)->toBeTrue();

        return;
    }

    $a = Fixtures::entryType('Grouped A', [Fixtures::plainText()]);
    $b = Fixtures::entryType('Grouped B', [Fixtures::plainText()]);
    $origin = Fixtures::field(Matrix::class, ['entryTypes' => [['id' => $a->id, 'group' => 'Layout'], ['id' => $b->id, 'group' => 'Media']]]);
    $clone = cloneOf($origin);

    expect(array_map(fn($t) => $t->group, $clone->getEntryTypes()))->toBe(['Layout', 'Media']);
});

it('leaves no entry types behind when a Matrix clone fails validation (N4)', function() {
    $origin = Fixtures::matrix();
    $before = count(Craft::$app->getEntries()->getAllEntryTypes());

    $clone = Craft::$app->getFields()->createField([
        'type' => Matrix::class,
        'name' => 'Clashing Copy',
        // The clone modal pre-fills the original handle, so the first attempt usually clashes.
        'handle' => $origin->handle,
        'settings' => $origin->getSettings(),
    ]);

    expect(FieldManager::$plugin->getService()->cloneField($clone, $origin))->toBeFalse()
        ->and($clone->getErrors('handle'))->not->toBeEmpty()
        ->and(count(Craft::$app->getEntries()->getAllEntryTypes()))->toBe($before);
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

it('clones a Neo field with its block types, limits and layouts on Neo 5 (N2)', function() {
    $origin = Fixtures::neo();
    $clone = Craft::$app->getFields()->createField(['type' => \benf\neo\Field::class, 'name' => 'Neo Copy', 'handle' => 'neoCopy' . Fixtures::suffix()]);

    expect(FieldManager::$plugin->getService()->cloneField($clone, $origin))->toBeTrue();

    Craft::$app->getFields()->refreshFields();
    $saved = Craft::$app->getFields()->getFieldById($clone->id);
    $blockTypes = $saved->getBlockTypes();
    $originBlockTypes = $origin->getBlockTypes();

    expect($blockTypes)->toHaveCount(2)
        ->and($blockTypes[0]->minBlocks)->toBe(1)
        ->and($blockTypes[0]->maxBlocks)->toBe(3)
        ->and(array_map(fn($f) => $f->handle, $blockTypes[0]->getFieldLayout()->getCustomFields()))
            ->toBe(array_map(fn($f) => $f->handle, $originBlockTypes[0]->getFieldLayout()->getCustomFields()))
        ->and($blockTypes[0]->getFieldLayout()->id)->not->toBe($originBlockTypes[0]->getFieldLayout()->id);
});
