<?php

declare(strict_types=1);

use craft\events\FieldEvent;
use craft\fields\PlainText;
use craft\services\Fields;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\CpRender;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;
use yii\base\Event;

function adminAction(string $route, array $body = [], bool $allowAdminChanges = true): array
{
    return CpActionRequest::run($route, AdminUser::findAdmin(), $body, allowAdminChanges: $allowAdminChanges);
}

it('renders the Health page with duplicates and checks', function() {
    Fixtures::plainText(['name' => 'Twin', 'charLimit' => 31]);
    Fixtures::plainText(['name' => 'Twin 2', 'charLimit' => 31]);

    $result = adminAction('health/index');
    $html = CpRender::template('field-manager/health', CpActionRequest::templateVariables($result['response']));

    // The merge command travels to the dialog in a data attribute, so check for the group and its button.
    expect($html)->toContain('data-check="duplicates"')
        ->and($html)->toContain('Duplicate fields')
        ->and($html)->toContain('Twin 2')
        ->and($html)->toContain('Merge…')
        ->and($html)->toContain('Fields not in any layout');
});

it('queues a fill rate calculation, even where admin changes are off', function() {
    $queue = Craft::$app->getQueue();
    $before = $queue->getTotalJobs();

    $result = adminAction('health/calculate-fill-rates', [], allowAdminChanges: false);

    expect($result['exception'])->toBeNull()
        ->and($queue->getTotalJobs())->toBe($before + 1);

    $queue->releaseAll();
});

it('saves which health checks run', function() {
    $plugin = FieldManager::$plugin;

    try {
        adminAction('health/save-checks', ['enabledChecks' => ['unused', 'duplicates']]);

        expect($plugin->getSettings()->disabledHealthChecks)->toContain('handleStyle')
            ->and($plugin->getSettings()->disabledHealthChecks)->not->toContain('unused');
    } finally {
        Craft::$app->getPlugins()->savePluginSettings($plugin, ['disabledHealthChecks' => []]);
    }
});

it('bulk edits settings shared by every field type', function() {
    $a = Fixtures::plainText(['searchable' => true]);
    $b = Fixtures::plainText(['searchable' => true]);

    $result = adminAction('base/bulk-edit', ['fieldIds' => [$a->id, $b->id], 'searchable' => '0', 'instructions' => 'Shared help']);
    Craft::$app->getFields()->refreshFields();

    expect($result['exception'])->toBeNull()
        ->and(Craft::$app->getFields()->getFieldById($a->id)->searchable)->toBeFalse()
        ->and(Craft::$app->getFields()->getFieldById($b->id)->instructions)->toBe('Shared help');
});

it('leaves a field’s translation method alone when its type doesn’t support the chosen one', function() {
    $matrix = Fixtures::matrix();

    adminAction('base/bulk-edit', ['fieldIds' => [$matrix->id], 'translationMethod' => 'language']);
    Craft::$app->getFields()->refreshFields();

    expect(Craft::$app->getFields()->getFieldById($matrix->id)->translationMethod)->not->toBe('language');
});

it('refuses a bulk edit with nothing to change', function() {
    $field = Fixtures::plainText();

    expect(adminAction('base/bulk-edit', ['fieldIds' => [$field->id]])['status'])->toBe(400);
});

it('tags fields and shows the tags in the Fields table (#81)', function() {
    $plugin = FieldManager::$plugin;
    $field = Fixtures::plainText();

    try {
        adminAction('base/save-tags', ['fieldIds' => [$field->id], 'tags' => 'SEO, Legacy']);
        expect($plugin->getSettings()->fieldTags[$field->uid])->toBe(['SEO', 'Legacy']);

        $rows = adminAction('base/fields-table-data')['response']->data['rows'];
        $row = collect($rows)->firstWhere('handle', $field->handle);
        expect($row['tags'])->toBe(['SEO', 'Legacy']);

        adminAction('base/save-tags', ['fieldIds' => [$field->id], 'tags' => 'Legacy', 'remove' => 1]);
        expect($plugin->getSettings()->fieldTags[$field->uid])->toBe(['SEO']);
    } finally {
        Craft::$app->getPlugins()->savePluginSettings($plugin, ['fieldTags' => []]);
    }
});

it('reports how many elements hold a value before a delete', function() {
    $field = Fixtures::plainText();
    $section = Fixtures::section(Fixtures::entryType('Impact', [$field]));
    Fixtures::entry($section, [$field->handle => 'Value']);

    $result = adminAction('base/field-impact', ['fieldIds' => [$field->id]], allowAdminChanges: false);

    expect($result['response']->data['counts'])->toBe([$field->id => 1]);
});

it('replaces a field in layouts from the Fields table', function() {
    $old = Fixtures::plainText();
    $new = Fixtures::plainText();
    Fixtures::entryType('Replace Owner', [$old]);

    $result = adminAction('base/replace-field', ['fieldId' => $old->id, 'replacementId' => $new->id]);

    expect($result['exception'])->toBeNull()
        ->and($result['response']->data['replaced'])->toBe(1);
});

it('deletes several fields in one request, and skips one that has already gone', function() {
    $a = Fixtures::plainText();
    $b = Fixtures::plainText();
    $kept = Fixtures::plainText();

    $result = adminAction('base/delete-fields', ['fieldIds' => [$a->id, $b->id, 999999]]);
    $fields = Craft::$app->getFields();

    expect($result['exception'])->toBeNull()
        ->and($result['response']->data)->toBe(['deleted' => 2, 'failed' => []])
        ->and($fields->getFieldById($a->id))->toBeNull()
        ->and($fields->getFieldById($b->id))->toBeNull()
        ->and($fields->getFieldById($kept->id))->not->toBeNull();
});

it('carries on deleting fields when one can’t be deleted', function() {
    $a = Fixtures::plainText();
    $guarded = Fixtures::plainText(['name' => 'Guarded Field']);
    $c = Fixtures::plainText();
    $guard = function(FieldEvent $event) use ($guarded) {
        if ($event->field->id === $guarded->id) {
            throw new RuntimeException('Guarded.');
        }
    };

    Event::on(Fields::class, Fields::EVENT_BEFORE_DELETE_FIELD, $guard);

    try {
        $result = adminAction('base/delete-fields', ['fieldIds' => [$a->id, $guarded->id, $c->id]]);
    } finally {
        Event::off(Fields::class, Fields::EVENT_BEFORE_DELETE_FIELD, $guard);
    }

    $fields = Craft::$app->getFields();

    expect($result['exception'])->toBeNull()
        ->and($result['response']->data)->toBe(['deleted' => 2, 'failed' => ['Guarded Field']])
        ->and($fields->getFieldById($guarded->id))->not->toBeNull()
        ->and($fields->getFieldById($c->id))->toBeNull();
});

it('blocks Phase 3 changes where admin changes are off', function(string $route) {
    $field = Fixtures::plainText();
    $other = Fixtures::plainText();

    $result = adminAction($route, ['fieldIds' => [$field->id], 'fieldId' => $field->id, 'replacementId' => $other->id, 'tags' => 'x', 'searchable' => '1', 'enabledChecks' => []], allowAdminChanges: false);

    expect($result['status'])->toBe(403);
})->with(['bulk edit' => 'base/bulk-edit', 'delete' => 'base/delete-fields', 'replace' => 'base/replace-field', 'tags' => 'base/save-tags', 'checks' => 'health/save-checks']);
