<?php

declare(strict_types=1);

use Tests\Support\CredentialField;
use Tests\Support\Fixtures;
use verbb\fieldmanager\FieldManager;

/*
 * Exports are shared with other sites and people, so settings that look like credentials are left out
 * unless they refer to an environment variable, and the import plan says which ones to set again.
 */

function credentialField(): CredentialField
{
    return new CredentialField([
        'name' => 'Map',
        'handle' => 'map' . Fixtures::suffix(),
        'uid' => \craft\helpers\StringHelper::UUID(),
        'apiKey' => 'live-key-123',
        'client_secret' => 'shh',
        'accessToken' => '$MAP_ACCESS_TOKEN',
        'service' => ['region' => 'eu', 'password' => 'hunter2', 'privateKey' => '@config/key.pem'],
        'tokenFormat' => 'Bearer {token}',
    ]);
}

it('leaves credential-like settings out of exports, keeping environment variable and alias references', function() {
    $export = FieldManager::$plugin->getExport()->exportField(credentialField());
    $settings = $export['settings'];

    expect($settings)->not->toHaveKey('apiKey')
        ->and($settings)->not->toHaveKey('client_secret')
        ->and($settings['accessToken'])->toBe('$MAP_ACCESS_TOKEN')
        ->and($settings['service'])->toBe(['region' => 'eu', 'privateKey' => '@config/key.pem'])
        ->and($settings['tokenFormat'])->toBe('Bearer {token}')
        ->and($export['_fieldManager']['strippedSettings'])->toBe(['apiKey', 'client_secret', 'service.password']);
});

it('keeps credential-like settings when asked', function() {
    $export = FieldManager::$plugin->getExport()->exportField(credentialField(), true);

    expect($export['settings']['apiKey'])->toBe('live-key-123')
        ->and($export['_fieldManager'])->not->toHaveKey('strippedSettings');
});

it('leaves no stripped-settings note on fields without credentials', function() {
    $field = Fixtures::plainText();

    expect(FieldManager::$plugin->getExport()->export([$field->id])[0]['_fieldManager'])->not->toHaveKey('strippedSettings');
});

it('lists the settings left out of an export in the import plan', function() {
    $import = FieldManager::$plugin->getImport();
    $field = Fixtures::plainText();
    $data = $import->getData(json_encode(FieldManager::$plugin->getExport()->export([$field->id])));
    $data[0]['_fieldManager']['strippedSettings'] = ['apiKey', 'service.password'];

    expect($import->createPlan($data)->items[0]->strippedSettings)->toBe(['apiKey', 'service.password']);
});
