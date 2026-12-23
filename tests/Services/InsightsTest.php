<?php

declare(strict_types=1);

use craft\fields\Entries as EntriesField;
use craft\fields\Link as LinkField;
use craft\fields\PlainText;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\services\Insights;

/*
 * Phase 3 schema hygiene: fill rates, duplicates and health checks.
 */

function insights(): Insights
{
    return FieldManager::$plugin->getInsights();
}

it('counts how many entries have a value for a field (#63)', function() {
    $field = Fixtures::plainText();
    $section = Fixtures::section(Fixtures::entryType('Fill Owner', [$field]));
    Fixtures::entry($section, [$field->handle => 'Filled']);
    Fixtures::entry($section, [$field->handle => '']);
    Fixtures::entry($section);

    $rate = insights()->calculateFillRates()['fields'][$field->uid];

    expect($rate['counted'])->toBeTrue()
        ->and($rate['filled'])->toBe(1)
        ->and($rate['total'])->toBe(3)
        ->and($rate['instances'][0]['owner'])->toBe('Fill Owner');
});

it('counts fields that store several values under one key, such as Link fields', function() {
    $field = Fixtures::field(LinkField::class);
    $section = Fixtures::section(Fixtures::entryType('Link Owner', [$field]));
    Fixtures::entry($section, [$field->handle => ['type' => 'url', 'value' => 'https://example.com']]);
    Fixtures::entry($section);

    $rate = insights()->calculateFillRates()['fields'][$field->uid];

    expect($rate['counted'])->toBeTrue()
        ->and($rate['filled'])->toBe(1)
        ->and($rate['total'])->toBe(2);
});

it('stores fill rates for the Health page and the Fields table', function() {
    Craft::$app->getCache()->delete(Insights::CACHE_KEY);
    expect(insights()->getFillRates())->toBeNull();

    insights()->calculateFillRates();

    expect(insights()->getFillRates())->toHaveKeys(['generatedAt', 'fields']);
});

it('counts relation fields from the relations table, with the most items on one element (#63)', function() {
    $target = Fixtures::plainText();
    $targetSection = Fixtures::section(Fixtures::entryType('Targets', [$target]));
    $one = Fixtures::entry($targetSection);
    $two = Fixtures::entry($targetSection);

    $related = Fixtures::field(EntriesField::class);
    $section = Fixtures::section(Fixtures::entryType('Relaters', [$related]));
    Fixtures::entry($section, [$related->handle => [$one->id]]);
    Fixtures::entry($section, [$related->handle => [$one->id, $two->id]]);
    Fixtures::entry($section);

    $rate = insights()->calculateFillRates()['fields'][$related->uid];

    expect($rate['filled'])->toBe(2)
        ->and($rate['maxRelated'])->toBe(2);
});

it('counts values for a set of fields before a risky change', function() {
    $field = Fixtures::plainText();
    $section = Fixtures::section(Fixtures::entryType('Impact Owner', [$field]));
    Fixtures::entry($section, [$field->handle => 'One']);
    Fixtures::entry($section, [$field->handle => 'Two']);

    expect(insights()->getValueCounts([$field->id]))->toBe([$field->id => 2]);
});

it('groups fields with identical settings as mergeable duplicates (#101)', function() {
    $a = Fixtures::plainText(['name' => 'Summary', 'charLimit' => 77]);
    $b = Fixtures::plainText(['name' => 'Summary 2', 'charLimit' => 77]);

    $group = collect(insights()->getDuplicateGroups())->first(fn($g) => in_array($a->handle, array_column($g['fields'], 'handle'), true));

    expect($group)->not->toBeNull()
        ->and($group['identicalSettings'])->toBeTrue()
        ->and($group['mergeable'])->toBeTrue()
        ->and($group['command'])->toBe("php craft fields/merge {$a->handle} {$b->handle}");
});

it('leaves out fields that only share settings, such as defaults', function() {
    $suffix = Fixtures::suffix();
    $a = Fixtures::plainText(['name' => 'Kicker', 'handle' => 'kicker' . $suffix . 'x', 'charLimit' => 61]);
    $b = Fixtures::plainText(['name' => 'Footnote', 'handle' => 'footnote' . $suffix . 'x', 'charLimit' => 61]);

    $grouped = array_merge(...array_map(fn($g) => array_column($g['fields'], 'id'), insights()->getDuplicateGroups()) ?: [[]]);

    expect($grouped)->not->toContain($a->id)
        ->and($grouped)->not->toContain($b->id);
});

it('groups fields with identical settings and the same instructions', function() {
    $suffix = Fixtures::suffix();
    $a = Fixtures::plainText(['name' => 'Standfirst', 'handle' => 'standfirst' . $suffix . 'x', 'charLimit' => 62, 'instructions' => 'Shown under the headline.']);
    $b = Fixtures::plainText(['name' => 'Intro', 'handle' => 'intro' . $suffix . 'x', 'charLimit' => 62, 'instructions' => 'Shown under the  headline.']);

    $group = collect(insights()->getDuplicateGroups())->first(fn($g) => in_array($a->id, array_column($g['fields'], 'id'), true));

    expect($group)->not->toBeNull()
        ->and($group['identicalSettings'])->toBeTrue()
        ->and(array_column($group['fields'], 'id'))->toEqualCanonicalizing([$a->id, $b->id]);
});

it('groups fields whose name matches another field’s handle', function() {
    $a = Fixtures::plainText(['name' => 'Pull Quote', 'handle' => 'pullQuote' . Fixtures::suffix() . 'x', 'charLimit' => 63]);
    $b = Fixtures::plainText(['name' => 'Quote Block', 'handle' => 'pullQuote' . random_int(100000, 999999), 'charLimit' => 63]);

    $group = collect(insights()->getDuplicateGroups())->first(fn($g) => in_array($b->id, array_column($g['fields'], 'id'), true));

    expect($group)->not->toBeNull()
        ->and(array_column($group['fields'], 'id'))->toContain($a->id);
});

it('groups fields with similar names but different settings separately', function() {
    $a = Fixtures::plainText(['name' => 'Caption Text', 'charLimit' => 10]);
    $b = Fixtures::plainText(['name' => 'Caption Text 3', 'charLimit' => 20]);

    $group = collect(insights()->getDuplicateGroups())->first(fn($g) => in_array($b->handle, array_column($g['fields'], 'handle'), true));

    expect($group['identicalSettings'])->toBeFalse();
});

it('flags fields not in any layout and unused entry types', function() {
    $unused = Fixtures::plainText();
    $entryType = Fixtures::entryType('Unused Type ' . Fixtures::suffix());

    $checks = insights()->runChecks();

    expect(array_column($checks['unused']['items'], 'label'))->toContain($unused->name . ' (' . $unused->handle . ')')
        ->and(array_column($checks['unusedEntryTypes']['items'], 'url'))->toContain(\craft\helpers\UrlHelper::cpUrl('settings/entry-types/' . $entryType->id));
});

it('flags a field in a layout that no entry fills in, once fill rates are calculated', function() {
    $field = Fixtures::plainText();
    $section = Fixtures::section(Fixtures::entryType('Never Filled', [$field]));
    Fixtures::entry($section);

    Craft::$app->getCache()->delete(Insights::CACHE_KEY);
    expect(insights()->runChecks()['neverFilled']['items'])->toBeNull();

    insights()->calculateFillRates();
    expect(array_column(insights()->runChecks()['neverFilled']['items'], 'label'))->toContain($field->name . ' (' . $field->handle . ')');
});

it('flags handles that break the site’s camelCase convention', function() {
    Fixtures::plainText();
    Fixtures::plainText();
    $snake = Fixtures::plainText(['handle' => 'snake_case_' . Fixtures::suffix()]);

    expect(array_column(insights()->runChecks()['handleStyle']['items'], 'label'))->toContain($snake->name . ' (' . $snake->handle . ')');
});

it('skips checks that are turned off', function() {
    $plugin = FieldManager::$plugin;
    $previous = $plugin->getSettings()->disabledHealthChecks;
    $plugin->getSettings()->disabledHealthChecks = ['unused'];

    try {
        expect(insights()->runChecks())->not->toHaveKey('unused');
    } finally {
        $plugin->getSettings()->disabledHealthChecks = $previous;
    }
});

it('replaces a field in entry type layouts, keeping its label and handle (FM bulk swap)', function() {
    $old = Fixtures::plainText(['name' => 'Old Summary']);
    $new = Fixtures::plainText(['name' => 'New Summary']);
    $entryType = Fixtures::entryType('Swap Owner', [$old]);

    $result = FieldManager::$plugin->getCloning()->replaceFieldInLayouts($old, $new);
    $element = Craft::$app->getEntries()->getEntryTypeById($entryType->id)->getFieldLayout()->getCustomFieldElements()[0];

    expect($result['replaced'])->toBe(1)
        ->and($element->getFieldUid())->toBe($new->uid)
        ->and($element->label)->toBe('Old Summary')
        ->and($element->handle)->toBe($old->handle);
});

it('lists layouts it can’t replace a field in', function() {
    $old = Fixtures::plainText();
    $new = Fixtures::plainText();
    $layout = Fixtures::layout([$old], \craft\elements\User::class);
    Craft::$app->getFields()->saveLayout($layout);

    $result = FieldManager::$plugin->getCloning()->replaceFieldInLayouts($old, $new);

    expect($result['replaced'])->toBe(0)
        ->and($result['skipped'])->not->toBeEmpty();
});
