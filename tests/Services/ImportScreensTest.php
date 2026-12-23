<?php

declare(strict_types=1);

use craft\fields\PlainText;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\CpRender;
use Tests\Support\Fixtures;
use Tests\Support\NonAdminUser;
use verbb\fieldmanager\FieldManager;

function exportedJson(array $fieldIds): string
{
    return json_encode(FieldManager::$plugin->getExport()->export($fieldIds, true));
}

it('shows the import plan with each field’s status and choices', function() {
    $existing = Fixtures::plainText();
    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode([
        ['name' => 'Brand New', 'handle' => 'brandNew' . Fixtures::suffix(), 'type' => PlainText::class, 'settings' => [], 'uid' => \craft\helpers\StringHelper::UUID()],
        ['name' => 'Old', 'handle' => 'old', 'type' => 'PlainText'],
    ]));
    $data[] = $import->getData(exportedJson([$existing->id]))[0];

    $html = CpRender::template('field-manager/import/plan', ['plan' => $import->createPlan($data), 'json' => json_encode($data), 'fileName' => null, 'source' => null, 'icons' => []]);

    expect($html)->toContain('Brand New')
        ->and($html)->toContain('Same as Here')
        ->and($html)->toContain('Craft 2')
        ->and($html)->toContain('name="decisions[0][action]"')
        // The field this site has can be created as a copy, so its name and handle inputs are there, hidden.
        ->and($html)->toContain('data-plan-names hidden');
});

it('applies an import from the plan screen and shows the results', function() {
    $handle = 'fromPlan' . Fixtures::suffix();
    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode([['name' => 'From Plan', 'handle' => $handle, 'type' => PlainText::class, 'settings' => [], 'uid' => \craft\helpers\StringHelper::UUID()]]));
    $plan = $import->createPlan($data);

    $result = CpActionRequest::run('base/apply-import', AdminUser::findAdmin(), [
        'data' => json_encode($data),
        'hash' => $plan->hash,
        'decisions' => [0 => ['action' => 'create', 'name' => 'Renamed On Import', 'handle' => $handle]],
    ]);

    Craft::$app->getFields()->refreshFields();
    $field = Craft::$app->getFields()->getFieldByHandle($handle);
    $variables = CpActionRequest::templateVariables($result['response']);

    expect($result['exception'])->toBeNull()
        ->and($field?->name)->toBe('Renamed On Import')
        ->and($variables['result']->getIsSuccessful())->toBeTrue();

    $html = CpRender::template('field-manager/import/result', $variables);
    expect($html)->toContain('Import complete')->toContain('Renamed On Import');
});

it('keeps an import while it’s reviewed, so its Review step has its own URL', function() {
    $handle = 'kept' . Fixtures::suffix();
    $json = json_encode([['name' => 'Kept', 'handle' => $handle, 'type' => PlainText::class, 'settings' => [], 'uid' => \craft\helpers\StringHelper::UUID()]]);

    $planned = CpActionRequest::run('base/plan-import', AdminUser::findAdmin(), ['data' => $json]);
    $location = urldecode((string)$planned['response']?->getHeaders()->get('Location'));
    preg_match('/[?&]id=([a-zA-Z0-9]+)/', $location, $match);
    $id = $match[1] ?? '';

    expect($planned['exception'])->toBeNull()
        ->and($location)->toContain('field-manager/import/review')
        ->and($id)->not->toBe('');

    // Opening the Review URL again, as a refresh does, builds the same plan.
    $reviewed = CpActionRequest::run('base/review-import', AdminUser::findAdmin(), query: ['id' => $id]);
    $variables = CpActionRequest::templateVariables($reviewed['response']);

    expect($reviewed['exception'])->toBeNull()
        ->and($variables['importId'])->toBe($id)
        ->and($variables['plan']->items[0]->handle)->toBe($handle);
});

it('doesn’t open another user’s import, or one that’s expired', function() {
    $import = FieldManager::$plugin->getImport();
    $id = CpActionRequest::within(AdminUser::findAdmin(), fn() => $import->savePendingImport([['name' => 'Private']], null));

    expect(CpActionRequest::within(AdminUser::findAdmin(), fn() => $import->getPendingImport($id)))->not->toBeNull()
        ->and(CpActionRequest::within(NonAdminUser::identity(), fn() => $import->getPendingImport($id)))->toBeNull()
        ->and(CpActionRequest::within(AdminUser::findAdmin(), fn() => $import->getPendingImport('aaaaaaaaaaaaaaaa')))->toBeNull()
        ->and(CpActionRequest::within(AdminUser::findAdmin(), fn() => $import->getPendingImport('../not-an-id')))->toBeNull();
});

it('renders the import page with file upload and paste', function() {
    $html = CpRender::template('field-manager/import/index');

    expect($html)->toContain('name="file"')
        ->and($html)->toContain('field-manager/base/plan-import');
});

it('refuses an import posted with someone else’s plan hash', function() {
    $import = FieldManager::$plugin->getImport();
    $data = $import->getData(json_encode([['name' => 'Stale', 'handle' => 'stale' . Fixtures::suffix(), 'type' => PlainText::class, 'settings' => []]]));

    $plan = $import->createPlan($data);
    $plan->hash = 'not-the-hash';
    $result = $import->applyPlan($plan);

    expect($result->error)->not->toBeNull()
        ->and($result->applied)->toBe([]);
});
