<?php
namespace verbb\fieldmanager\queue\jobs;

use verbb\fieldmanager\FieldManager;

use Craft;
use craft\queue\BaseJob;

/**
 * Counts how many elements have a value for each field, for the Health page and the Fields table.
 */
class CalculateFillRates extends BaseJob
{
    // Public Methods
    // =========================================================================

    public function execute($queue): void
    {
        FieldManager::$plugin->getInsights()->calculateFillRates();
    }


    // Protected Methods
    // =========================================================================

    protected function defaultDescription(): ?string
    {
        // Craft also asks for this just before running the job, where an error would stop the rest of the queue. Field Manager’s
        // translations aren’t available while it’s disabled.
        return FieldManager::$plugin ? Craft::t('field-manager', 'Calculating field fill rates') : 'Calculating field fill rates';
    }
}
