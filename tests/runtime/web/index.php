<?php
// The bootstrap refuses to run outside this checkout's owned, disposable DDEV
// project. Browser tests use Craft's normal web application, session and CSRF.
require dirname(__DIR__) . '/bootstrap.php';

// Browser tests send this header to see the CP as a production site where admin changes are off.
// It can only take permissions away, and only in this disposable app.
if (($_SERVER['HTTP_X_VERBB_TEST_READ_ONLY'] ?? '') === '1') {
    putenv('CRAFT_ALLOW_ADMIN_CHANGES=false');
    $_ENV['CRAFT_ALLOW_ADMIN_CHANGES'] = $_SERVER['CRAFT_ALLOW_ADMIN_CHANGES'] = 'false';
}

$app = require CRAFT_VENDOR_PATH . '/craftcms/cms/bootstrap/web.php';
$app->run();
