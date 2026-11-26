<?php

declare(strict_types=1);

use verbb\fieldmanager\FieldManager;

it('installs the plugin into a clean Craft application', function() {
    expect(Craft::$app->getIsInstalled())->toBeTrue()
        ->and(Craft::$app->getPlugins()->isPluginEnabled('field-manager'))->toBeTrue()
        ->and(FieldManager::$plugin)->toBeInstanceOf(FieldManager::class);
});

it('installs the optional field-type plugins used by the integration tests', function(string $handle) {
    expect(Craft::$app->getPlugins()->isPluginEnabled($handle))->toBeTrue();
})->with(['ckeditor', 'neo', 'vizy', 'hyper', 'super-table']);
