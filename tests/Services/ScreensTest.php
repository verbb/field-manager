<?php

declare(strict_types=1);

use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\CpRender;
use Tests\Support\Fixtures;
use verbb\fieldmanager\controllers\AuditController;
use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\services\Insights;

/*
 * The 4.2 screens: the Fields page's usage, layout sources and Health column, and Health's per-check switch.
 */

/**
 * The Fields page's template variables.
 */
function fieldsPage(bool $allowAdminChanges = true): array
{
    $result = CpActionRequest::run('base/index', AdminUser::findAdmin(), allowAdminChanges: $allowAdminChanges);

    return CpActionRequest::templateVariables($result['response']) ?? [];
}

it('lists where each field is used, with its tab, on the Fields page', function() {
    $field = Fixtures::plainText(['name' => 'Used Field']);
    $entryType = Fixtures::entryType('Used Article', [$field]);

    $variables = fieldsPage();
    $row = collect($variables['rows'])->firstWhere('id', $field->id);
    $html = CpRender::template('field-manager/index', $variables);

    expect($row['uses'][0]['owner'])->toBe($entryType->name)
        ->and($row['uses'][0]['tab'])->toBe('Content')
        ->and($html)->toContain('Where Used Field is used')
        ->toContain('Content tab')
        ->toContain('data-open-field="' . $field->id . '"');
});

it('lists each layout as a source, with its fields in layout order', function() {
    $first = Fixtures::plainText(['name' => 'First Placed']);
    $second = Fixtures::plainText(['name' => 'Second Placed']);
    Fixtures::entryType('Sourced Article', [$first, $second]);

    $variables = fieldsPage();
    $layout = collect($variables['layouts'])->firstWhere('label', 'Sourced Article');
    $html = CpRender::template('field-manager/index', $variables);

    expect($layout)->not->toBeNull()
        ->and(array_column($layout['fields'], 'fieldId'))->toBe([$first->id, $second->id])
        ->and($layout['fields'][0]['key'])->toBe('l' . $layout['id'] . '-0')
        ->and($layout['fields'][0]['tab'])->toBe('Content')
        ->and($html)->toContain('slot="cell-string-l' . $layout['id'] . '-0-name"');
});

it('opens fields where admin changes are off, on Craft 5.6 and later', function() {
    $variables = fieldsPage(false);

    expect($variables['canOpenFields'])->toBe(version_compare(Craft::$app->getVersion(), '5.6.0', '>='));
});

it('words what Health found about each field', function() {
    $field = Fixtures::plainText(['name' => 'Uninstructed Field', 'instructions' => '']);
    Fixtures::entryType('Uninstructed Article', [$field]);
    $lonely = Fixtures::plainText(['name' => 'Lonely Worded Field']);

    $rows = collect(fieldsPage()['rows']);

    expect($rows->firstWhere('id', $field->id)['findings'])->toContain('No instructions')
        // Not being in a layout is left to the Used In column.
        ->and($rows->firstWhere('id', $lonely->id)['findings'])->not->toContain('Fields not in any layout');
});

it('lists every layout with its tabs, native fields and element count', function() {
    $field = Fixtures::plainText(['name' => 'Layout Field']);
    $entryType = Fixtures::entryType('Layout Article', [$field]);
    $section = Fixtures::section($entryType);
    Fixtures::entry($section, []);

    $layout = collect(FieldManager::$plugin->getUsage()->getLayouts())->firstWhere('label', 'Layout Article');

    expect($layout)->not->toBeNull()
        ->and($layout['usedIn'])->toContain($section->name)
        ->and($layout['elementCount'])->toBe(1)
        ->and($layout['tabs'][0]['name'])->toBe('Content')
        ->and(array_column($layout['tabs'][0]['fields'], 'fieldId'))->toContain($field->id);
});

it('opens the Fields page on a layout from the old Layouts and Audit URLs', function() {
    $field = Fixtures::plainText(['name' => 'Audited Field']);
    Fixtures::entryType('Audited Type', [$field]);
    $layoutId = collect(FieldManager::$plugin->getUsage()->getLayouts())->firstWhere('label', 'Audited Type')['id'];

    $result = CpActionRequest::within(AdminUser::findAdmin(), function(\craft\web\Request $request) use ($field) {
        $request->setBodyParams([$request->csrfParam => $request->getCsrfToken()]);

        return (new AuditController('audit', FieldManager::$plugin))->runAction('index', ['field' => $field->id]);
    });

    expect($result->getStatusCode())->toBe(302)
        ->and(urldecode($result->getHeaders()->get('Location')))->toContain('source=layout:' . $layoutId);
});

it('turns a health check off and on again', function() {
    $plugin = FieldManager::$plugin;

    try {
        $off = CpActionRequest::run('health/toggle-check', AdminUser::findAdmin(), ['check' => Insights::CHECK_UNUSED, 'enabled' => 0]);
        expect($off['exception'])->toBeNull()
            ->and($plugin->getSettings()->disabledHealthChecks)->toContain(Insights::CHECK_UNUSED);

        CpActionRequest::run('health/toggle-check', AdminUser::findAdmin(), ['check' => Insights::CHECK_UNUSED, 'enabled' => 1]);
        expect($plugin->getSettings()->disabledHealthChecks)->not->toContain(Insights::CHECK_UNUSED);

        expect(CpActionRequest::run('health/toggle-check', AdminUser::findAdmin(), ['check' => 'nope', 'enabled' => 0])['status'])->toBe(400);
    } finally {
        Craft::$app->getPlugins()->savePluginSettings($plugin, ['disabledHealthChecks' => []]);
    }
});

it('flags the fields health checks find', function() {
    $lonely = Fixtures::plainText(['name' => 'Flagged Field']);

    $flagged = FieldManager::$plugin->getInsights()->getFlaggedFields();

    expect($flagged[$lonely->id] ?? [])->toContain('Fields not in any layout');
});

it('marks fields flagged by Health on the Fields page', function() {
    $lonely = Fixtures::plainText(['name' => 'Unplaced Field']);

    $rows = CpActionRequest::run('base/fields-table-data', AdminUser::findAdmin())['response']->data['rows'];
    $row = collect($rows)->firstWhere('id', $lonely->id);

    expect($row['flagged'])->toContain('Fields not in any layout')
        ->and($row['usedBy'])->toBe(0);
});
