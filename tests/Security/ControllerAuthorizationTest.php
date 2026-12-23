<?php

declare(strict_types=1);

use craft\fields\PlainText;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\Fixtures;
use Tests\Support\NonAdminUser;
use Tests\Support\PermittedCpUser;

/*
 * Locks in the 4.0.8 authorisation fix (September audit FM-SEC-001): every Field Manager action
 * requires a CP request from an admin, and every write needs allowAdminChanges.
 */

dataset('actions', [
    'index' => 'base/index',
    'settings view' => 'base/settings',
    'field modal' => 'base/get-field-modal-body',
    'clone field' => 'base/clone-field',
    'save field' => 'base/save-field',
    'export' => 'base/export',
    'map fields' => 'base/map-fields',
    'import' => 'base/import',
    'audit' => 'audit/index',
    'save settings' => 'settings/save-settings',
]);

function denies(array $result): void
{
    expect($result['exception'])->not->toBeNull()
        ->and($result['status'])->toBeIn([400, 403]);
}

function plainTextSaveBody(array $overrides = []): array
{
    return $overrides + [
        'type' => PlainText::class,
        'name' => 'Injected',
        'handle' => 'injected' . Fixtures::suffix(),
        'types' => [PlainText::class => ['multiline' => false]],
    ];
}

it('refuses guests', function(string $route) {
    denies(CpActionRequest::run($route, null, plainTextSaveBody()));
})->with('actions');

it('refuses logged-in front-end users on site requests', function(string $route) {
    denies(CpActionRequest::run($route, NonAdminUser::identity(), plainTextSaveBody(), cp: false));
})->with('actions');

it('refuses admins on site requests', function(string $route) {
    denies(CpActionRequest::run($route, AdminUser::findAdmin(), plainTextSaveBody(), cp: false));
})->with('actions');

it('refuses CP users without admin, even with every permission', function(string $route) {
    denies(CpActionRequest::run($route, PermittedCpUser::identity(), plainTextSaveBody()));
})->with('actions');

it('refuses admins changing fields when allowAdminChanges is off', function(string $route) {
    // Viewing, auditing and exporting stay available (decision D4); see ReadOnlyAccessTest.
    denies(CpActionRequest::run($route, AdminUser::findAdmin(), plainTextSaveBody(), allowAdminChanges: false));
})->with([
    'settings view' => 'base/settings',
    'field modal' => 'base/get-field-modal-body',
    'clone field' => 'base/clone-field',
    'save field' => 'base/save-field',
    'map fields' => 'base/map-fields',
    'import' => 'base/import',
    'save settings' => 'settings/save-settings',
]);

it('rejects an admin request with an invalid CSRF token', function() {
    denies(CpActionRequest::run('base/save-field', AdminUser::findAdmin(), plainTextSaveBody(), validCsrf: false));
});

it('creates no field when a denied user posts a save', function() {
    $handle = 'denied' . Fixtures::suffix();

    CpActionRequest::run('base/save-field', NonAdminUser::identity(), plainTextSaveBody(['handle' => $handle]), cp: false);
    CpActionRequest::run('base/save-field', PermittedCpUser::identity(), plainTextSaveBody(['handle' => $handle]));

    expect(Craft::$app->getFields()->getFieldByHandle($handle))->toBeNull();
});

it('leaves an existing field untouched when a denied user posts an edit', function() {
    $field = Fixtures::plainText(['name' => 'Original Name']);

    CpActionRequest::run('base/save-field', PermittedCpUser::identity(), plainTextSaveBody([
        'fieldId' => $field->id,
        'name' => 'Changed',
        'handle' => $field->handle,
        'instructions' => '<script>alert(1)</script>',
    ]));

    Craft::$app->getFields()->refreshFields();
    $reloaded = Craft::$app->getFields()->getFieldById($field->id);

    expect($reloaded->name)->toBe('Original Name')
        ->and((string)$reloaded->instructions)->not->toContain('script');
});

it('lets an admin save a field through the CP when allowAdminChanges is on', function() {
    $handle = 'allowed' . Fixtures::suffix();
    $result = CpActionRequest::run('base/save-field', AdminUser::findAdmin(), plainTextSaveBody(['handle' => $handle]));

    expect($result['exception'])->toBeNull();

    Craft::$app->getFields()->refreshFields();
    expect(Craft::$app->getFields()->getFieldByHandle($handle))->toBeInstanceOf(PlainText::class);
});
