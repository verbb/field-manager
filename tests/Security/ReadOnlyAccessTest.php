<?php

declare(strict_types=1);

use craft\fields\PlainText;
use Tests\Support\AdminUser;
use Tests\Support\CpActionRequest;
use Tests\Support\Fixtures;

/*
 * Decision D4: admins can view and export where admin changes are off; writes stay blocked.
 */

it('lets admins use read-only actions when admin changes are off', function(string $route) {
    $field = Fixtures::plainText();
    $result = CpActionRequest::run($route, AdminUser::findAdmin(), ['selectedFields' => [$field->id]], allowAdminChanges: false);

    expect($result['exception'])->toBeNull();
})->with(['index' => 'base/index', 'audit' => 'audit/index', 'export' => 'base/export']);

it('still blocks writes for admins when admin changes are off', function(string $route) {
    $field = Fixtures::plainText();
    $result = CpActionRequest::run($route, AdminUser::findAdmin(), [
        'fieldId' => $field->id, 'type' => PlainText::class, 'name' => 'Changed', 'handle' => 'changed' . Fixtures::suffix(),
    ], allowAdminChanges: false);

    expect($result['status'])->toBe(403);
})->with(['clone field' => 'base/clone-field', 'save field' => 'base/save-field', 'field modal' => 'base/get-field-modal-body', 'map fields' => 'base/map-fields', 'import' => 'base/import', 'settings' => 'base/settings']);
