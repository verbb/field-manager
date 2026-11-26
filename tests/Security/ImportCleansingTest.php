<?php

declare(strict_types=1);

use craft\fields\Matrix;
use craft\fields\PlainText;
use Tests\Support\CpRender;
use Tests\Support\Fixtures;
use Tests\Support\ImportProbe;
use verbb\fieldmanager\FieldManager;

/*
 * Locks in the 4.0.7 fix (September audit FM-SEC-002): Yii `on …` and `as …` keys in import JSON
 * never reach object configuration, at any depth.
 */

function hostileKeys(): array
{
    return [
        'on init' => [ImportProbe::class, 'trip'],
        'as probe' => ['class' => \yii\base\Behavior::class],
    ];
}

function hostileMatrixPayload(string $fieldUid): array
{
    $element = ['type' => \craft\fieldlayoutelements\CustomField::class, 'fieldUid' => $fieldUid, 'required' => false, 'width' => 100] + hostileKeys();
    $tab = ['name' => 'Content', 'elements' => [$element]] + hostileKeys();
    $layout = ['tabs' => [$tab]] + hostileKeys();

    return [
        'name' => 'Hostile Matrix',
        'handle' => 'hostileMatrix' . Fixtures::suffix(),
        'instructions' => '',
        'required' => false,
        'searchable' => false,
        'translationMethod' => 'site',
        'translationKeyFormat' => null,
        'type' => Matrix::class,
        'settings' => [
            'entryTypes' => [
                ['name' => 'Hostile Block', 'handle' => 'hostileBlock' . Fixtures::suffix(), 'fieldLayout' => $layout],
            ],
        ] + hostileKeys(),
    ] + hostileKeys();
}

function containsHostileKey(mixed $value): bool
{
    if (!is_array($value)) {
        return false;
    }

    foreach ($value as $key => $item) {
        if (is_string($key) && preg_match('/^(on|as) /', $key)) {
            return true;
        }

        if (containsHostileKey($item)) {
            return true;
        }
    }

    return false;
}

beforeEach(fn() => ImportProbe::reset());

it('strips event and behaviour keys from parsed import data at every depth', function() {
    $nested = Fixtures::plainText();
    $data = FieldManager::$plugin->getImport()->getData(json_encode([hostileMatrixPayload($nested->uid)]));

    expect($data)->toBeArray()->toHaveCount(1)
        ->and(containsHostileKey($data))->toBeFalse();
});

it('never runs an embedded handler while rendering the import map', function() {
    $nested = Fixtures::plainText();
    $data = FieldManager::$plugin->getImport()->getData(json_encode([hostileMatrixPayload($nested->uid)]));

    $html = CpRender::template('field-manager/import/map', ['fields' => $data, 'mapData' => FieldManager::$plugin->getImport()->getMapData($data), 'errors' => []]);

    expect($html)->toContain('Hostile Block')
        ->and(ImportProbe::$calls)->toBe(0);
});

it('never runs an embedded handler while importing', function() {
    $nested = Fixtures::plainText();
    $import = FieldManager::$plugin->getImport();
    $payload = hostileMatrixPayload($nested->uid);
    $data = $import->getData(json_encode([$payload]));
    $mapping = [['import' => 'import', 'name' => $payload['name'], 'handle' => $payload['handle'], 'settings' => ['entryTypes' => [['name' => 'Hostile Block', 'handle' => $payload['settings']['entryTypes'][0]['handle']]]]]];

    $import->import($import->prepFieldsForImport($mapping, $data));

    expect(ImportProbe::$calls)->toBe(0);
});

it('cleanses CKEditor config data before it is saved', function() {
    $data = FieldManager::$plugin->getImport()->getData(json_encode([[
        'name' => 'Hostile Editor',
        'handle' => 'hostileEditor' . Fixtures::suffix(),
        'type' => \craft\ckeditor\Field::class,
        'settings' => ['ckeConfig' => ['uid' => \craft\helpers\StringHelper::UUID(), 'name' => 'Hostile'] + hostileKeys()],
    ]]));

    expect(containsHostileKey($data))->toBeFalse();
});

it('only builds fields from registered field types', function() {
    $import = FieldManager::$plugin->getImport();
    $handle = 'notAField' . Fixtures::suffix();
    $data = $import->getData(json_encode([[
        'name' => 'Not a field', 'handle' => $handle, 'instructions' => '', 'required' => false, 'searchable' => false,
        'type' => \yii\base\Behavior::class, 'settings' => [],
    ]]));

    $import->import($import->prepFieldsForImport([['import' => 'import', 'name' => 'Not a field', 'handle' => $handle]], $data));

    expect(Craft::$app->getFields()->getFieldByHandle($handle))->toBeNull();
});
