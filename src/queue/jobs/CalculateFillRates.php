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
        return Craft::t('field-manager', 'Calculating field fill rates');
    }
}
