<?php
namespace verbb\fieldmanager\services;

use verbb\fieldmanager\FieldManager;

use yii\base\Component;

class Audit extends Component
{
    // Public Methods
    // =========================================================================

    /**
     * Returns the Audit page's groups: group name => list of `['name', 'url', 'tabs']`, or `['error']` for
     * layouts whose owner no longer exists. Owners come from Craft's own layout providers.
     */
    public function getElementInfo(): array
    {
        return FieldManager::$plugin->getUsage()->getAuditGroups();
    }
}
