<?php

declare(strict_types=1);

use Tests\Support\Fixtures;
use yii\console\ExitCode;

function runCommand(string $route, array $args = []): int
{
    ob_start();

    try {
        return (int)Craft::$app->runAction($route, $args + ['interactive' => false]);
    } finally {
        ob_end_clean();
    }
}

it('exports fields to a file from the command line', function() {
    $field = Fixtures::plainText();
    $file = CRAFT_STORAGE_PATH . '/cli-export-' . Fixtures::suffix() . '.json';

    expect(runCommand('field-manager/export/index', [$field->handle, 'output' => $file]))->toBe(ExitCode::OK);

    $data = json_decode((string)file_get_contents($file), true);
    @unlink($file);

    expect($data[0]['handle'])->toBe($field->handle);
});

it('reports a missing handle when exporting', function() {
    expect(runCommand('field-manager/export/index', ['notAField' . Fixtures::suffix()]))->toBe(ExitCode::DATAERR);
});

it('imports nothing without --apply', function() {
    $file = CRAFT_STORAGE_PATH . '/cli-import-' . Fixtures::suffix() . '.json';
    $handle = 'cliDry' . Fixtures::suffix();
    file_put_contents($file, json_encode([['name' => 'Dry', 'handle' => $handle, 'type' => \craft\fields\PlainText::class, 'settings' => []]]));

    expect(runCommand('field-manager/import/index', [$file]))->toBe(ExitCode::OK)
        ->and(Craft::$app->getFields()->getFieldByHandle($handle))->toBeNull();

    @unlink($file);
});

it('imports fields with --apply', function() {
    $file = CRAFT_STORAGE_PATH . '/cli-import-' . Fixtures::suffix() . '.json';
    $handle = 'cliApplied' . Fixtures::suffix();
    file_put_contents($file, json_encode([['name' => 'Applied', 'handle' => $handle, 'type' => \craft\fields\PlainText::class, 'settings' => []]]));

    expect(runCommand('field-manager/import/index', [$file, 'apply' => true]))->toBe(ExitCode::OK);

    Craft::$app->getFields()->refreshFields();
    expect(Craft::$app->getFields()->getFieldByHandle($handle))->not->toBeNull();

    @unlink($file);
});

it('skips handle conflicts instead of guessing on the command line', function() {
    $existing = Fixtures::plainText(['name' => 'Kept']);
    $file = CRAFT_STORAGE_PATH . '/cli-import-' . Fixtures::suffix() . '.json';
    file_put_contents($file, json_encode([['name' => 'Incoming', 'handle' => $existing->handle, 'type' => \craft\fields\PlainText::class, 'settings' => [], 'uid' => \craft\helpers\StringHelper::UUID()]]));

    runCommand('field-manager/import/index', [$file, 'apply' => true]);
    Craft::$app->getFields()->refreshFields();

    expect(Craft::$app->getFields()->getFieldByHandle($existing->handle . '2'))->toBeNull()
        ->and(Craft::$app->getFields()->getFieldById($existing->id)->name)->toBe('Kept');

    @unlink($file);
});

it('fails the audit in CI when a field is not in any layout', function() {
    Fixtures::plainText();
    \verbb\fieldmanager\FieldManager::$plugin->getUsage()->reset();

    expect(runCommand('field-manager/audit/index', ['failOn' => 'unused']))->toBe(ExitCode::UNSPECIFIED_ERROR);
});
