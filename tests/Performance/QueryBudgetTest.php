<?php

declare(strict_types=1);

use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\CpRender;
use Tests\Support\Fixtures;
use Tests\Support\Performance\QueryProfiler;
use verbb\fieldmanager\FieldManager;

/*
 * Query baselines for the screens the revamp rebuilds. Budgets are the measured 4.0.13 cost plus
 * headroom; the revamp must not exceed them, and the targets in the plan should bring them down.
 * Each run writes its measurements to the test app's storage/perf-baselines.json for comparison.
 */

function recordBaseline(string $name, array $profile): void
{
    // Measurements are diagnostics only: a failed write must never fail the budget assertion.
    $path = CRAFT_STORAGE_PATH . '/perf-baselines.json';

    try {
        $all = is_file($path) ? (json_decode((string)file_get_contents($path), true) ?: []) : [];
        $all[$name] = ['queries' => $profile['queries'], 'duplicatePatterns' => $profile['duplicatePatterns'], 'durationMs' => $profile['durationMs'], 'topPatterns' => $profile['topPatterns']];
        file_put_contents($path, json_encode($all, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . "\n");
    } catch (Throwable $e) {
        fwrite(STDERR, 'Could not record performance baseline ' . $name . ': ' . $e->getMessage() . PHP_EOL);
    }
}

it('works out unused fields for 200 fields in a bounded number of queries', function() {
    for ($i = 0; $i < 200; $i++) {
        $field = Fixtures::plainText();
        if ($i % 2 === 0) {
            Fixtures::entryType('Perf ' . $i, [$field]);
        }
    }

    $profile = QueryProfiler::profile(fn() => FieldManager::$plugin->getService()->getUnusedFields());
    recordBaseline('unused-fields-200', $profile);

    expect($profile['resultSize'])->toBe(100)
        // Constant regardless of field count.
        ->and($profile['queries'])->toBeLessThanOrEqual(BUDGET_UNUSED_FIELDS);
})->group('perf');

it('builds the Audit page for 60 entry type layouts within budget', function() {
    $shared = Fixtures::plainText();
    for ($i = 0; $i < 60; $i++) {
        Fixtures::entryType('Audit Perf ' . $i, [$shared]);
    }
    Craft::$app->getFields()->refreshFields();

    $profile = QueryProfiler::profile(fn() => FieldManager::$plugin->getAudit()->getElementInfo());
    recordBaseline('audit-60-layouts', $profile);

    // 4.0.13 runs one owner query per layout (FM-PERF-002); the plan's target is 12 or fewer at 300 layouts.
    expect($profile['queries'])->toBeLessThanOrEqual(BUDGET_AUDIT_60);
})->group('perf');

it('opens the edit modal for a plain text field within budget', function() {
    $field = Fixtures::plainText();

    $profile = QueryProfiler::profile(fn() => CpActionRequest::run('base/get-field-modal-body', AdminUser::findAdmin(), ['fieldId' => $field->id]));
    recordBaseline('field-modal-plain-text', $profile);

    // 4.0.13 renders settings for every field type (FM-PERF-001).
    expect($profile['queries'])->toBeLessThanOrEqual(BUDGET_FIELD_MODAL);
})->group('perf');

it('exports a Matrix field within budget', function() {
    $matrix = Fixtures::matrix();
    Craft::$app->getFields()->refreshFields();

    $profile = QueryProfiler::profile(fn() => FieldManager::$plugin->getExport()->export([$matrix->id]));
    recordBaseline('export-matrix', $profile);

    expect($profile['queries'])->toBeLessThanOrEqual(BUDGET_EXPORT_MATRIX);
})->group('perf');

it('renders the fields index for 100 fields within budget', function() {
    for ($i = 0; $i < 100; $i++) {
        Fixtures::plainText();
    }
    Craft::$app->getFields()->refreshFields();

    // The page's action works out each field's usage, fill rate and tags, so it's profiled with the render.
    $profile = QueryProfiler::profile(function() {
        $result = CpActionRequest::run('base/index', AdminUser::findAdmin());

        return CpRender::template('field-manager/index', CpActionRequest::templateVariables($result['response']));
    });
    recordBaseline('index-100-fields', $profile);

    expect($profile['queries'])->toBeLessThanOrEqual(BUDGET_INDEX_100);
})->group('perf');
