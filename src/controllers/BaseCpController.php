<?php
namespace verbb\fieldmanager\controllers;

use Craft;
use craft\web\Controller;

/**
 * Field Manager is for admins. Views only need an admin, so production sites where admin changes are off
 * can still be audited and exported; anything that changes fields also needs `allowAdminChanges`.
 */
abstract class BaseCpController extends Controller
{
    // Properties
    // =========================================================================

    /**
     * Action IDs that change fields, and so need admin changes to be allowed.
     */
    protected array $writeActions = [];


    // Public Methods
    // =========================================================================

    public function beforeAction($action): bool
    {
        if (!parent::beforeAction($action)) {
            return false;
        }

        $this->requireCpRequest();
        $this->requireAdmin(in_array($action->id, $this->writeActions, true));

        return true;
    }


    // Protected Methods
    // =========================================================================

    protected function canMakeChanges(): bool
    {
        return Craft::$app->getConfig()->getGeneral()->allowAdminChanges;
    }

    /**
     * Whether a field can be opened in Craft's field editor. Craft 5.6 added a read-only editor for when admin
     * changes are off; before that, there's nothing to open there.
     */
    protected function canOpenFields(): bool
    {
        return $this->canMakeChanges() || version_compare(Craft::$app->getVersion(), '5.6.0', '>=');
    }
}
