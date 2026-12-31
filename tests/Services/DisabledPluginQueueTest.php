<?php

declare(strict_types=1);

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\queue\jobs\CalculateFillRates;

// Craft doesn’t load a disabled plugin, so it has no instance or translations.
function whileFieldManagerIsDisabled(Closure $callback): mixed
{
    $plugin = FieldManager::$plugin;
    $i18n = Craft::$app->getI18n();
    $translations = $i18n->translations['field-manager'];

    FieldManager::$plugin = null;
    unset($i18n->translations['field-manager']);

    try {
        return $callback();
    } finally {
        FieldManager::$plugin = $plugin;
        $i18n->translations['field-manager'] = $translations;
    }
}

it('keeps a waiting job without stopping the queue while Field Manager is disabled', function(string $jobClass, array $config, string $description) {
    $queue = Craft::$app->getQueue();
    $job = new $jobClass($config);
    $id = $queue->push($job);

    try {
        expect($job->getDescription())->toBe($description);

        whileFieldManagerIsDisabled(function() use ($queue, $id, $description) {
            expect($queue->getJobDetails($id)['job']->getDescription())->toBe($description)
                // An error while Craft names the job is thrown from here, and ends the whole run.
                ->and($queue->executeJob($id))->toBeTrue()
                ->and($queue->isFailed($id))->toBeTrue('The job is kept, so it can be retried once Field Manager is enabled.');
        });
    } finally {
        $queue->release($id);
    }
})->with([
    'fill rates' => [CalculateFillRates::class, [], 'Calculating field fill rates'],
]);
