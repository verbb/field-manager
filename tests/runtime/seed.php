<?php

// Optional field-type plugins are installed through their normal lifecycles so imports and clones see real classes.
require_once __DIR__ . '/bootstrap.php';
$app = require CRAFT_VENDOR_PATH . '/craftcms/cms/bootstrap/console.php';
$config = json_decode(file_get_contents(__DIR__ . '/suite.json'), true, 512, JSON_THROW_ON_ERROR);
if (getenv('DDEV_SITENAME') !== $config['project']) {
    throw new RuntimeException('Integration setup requires the isolated Field Manager test project.');
}
foreach (['ckeditor', 'neo', 'vizy', 'hyper', 'super-table'] as $handle) {
    if (!$app->getPlugins()->isPluginInstalled($handle)) {
        $app->getPlugins()->installPlugin($handle);
    }
}
$app->getProjectConfig()->saveModifiedConfigData();
echo 'Installed optional field-type plugins.' . PHP_EOL;
