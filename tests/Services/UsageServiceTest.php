<?php

declare(strict_types=1);

use Tests\Support\Fixtures;
use verbb\fieldmanager\events\DefineFieldUsagesEvent;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\services\Usage;
use yii\base\Event;

beforeEach(fn() => FieldManager::$plugin->getUsage()->reset());

it('lists the entry type that uses a field, with a link', function() {
    $field = Fixtures::plainText();
    $entryType = Fixtures::entryType('Usage Owner', [$field]);
    FieldManager::$plugin->getUsage()->reset();

    $usages = FieldManager::$plugin->getUsage()->getFieldUsages()[$field->uid] ?? [];

    expect($usages)->toHaveCount(1)
        ->and($usages[0]['owner'])->toBe('Usage Owner')
        ->and($usages[0]['url'])->toEndWith('settings/entry-types/' . $entryType->id);
});

it('names the Matrix fields an entry type belongs to', function() {
    $matrix = Fixtures::matrix(['name' => 'Usage Builder']);
    FieldManager::$plugin->getUsage()->reset();
    $nested = $matrix->getEntryTypes()[0]->getFieldLayout()->getCustomFields()[0];

    $usages = FieldManager::$plugin->getUsage()->getFieldUsages()[$nested->uid];

    expect($usages[0]['nestedIn'])->toContain('Usage Builder');
});

it('counts the fields that each Matrix field’s entry types use (#105)', function() {
    $matrix = Fixtures::matrix();
    $empty = Fixtures::field(\craft\fields\Matrix::class, ['entryTypes' => [Fixtures::entryType('Empty Block')]]);

    $counts = FieldManager::$plugin->getUsage()->getNestedFieldCounts();

    // Heading is shared by both entry types, so the builder holds three distinct fields.
    expect($counts[$matrix->id])->toBe(3)
        ->and($counts[$empty->id])->toBe(0);
});

it('lets plugins report usages from layouts they store themselves', function() {
    $field = Fixtures::plainText();

    Event::on(Usage::class, Usage::EVENT_DEFINE_FIELD_USAGES, $listener = function(DefineFieldUsagesEvent $event) use ($field) {
        $event->usages[$field->uid][] = ['owner' => 'Custom builder', 'group' => 'Plugin', 'url' => null];
    });

    try {
        FieldManager::$plugin->getUsage()->reset();
        expect(FieldManager::$plugin->getUsage()->getUnusedFields())->not->toContain($field->uid);
    } finally {
        Event::off(Usage::class, Usage::EVENT_DEFINE_FIELD_USAGES, $listener);
        FieldManager::$plugin->getUsage()->reset();
    }
});
