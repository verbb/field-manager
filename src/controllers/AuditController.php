<?php
namespace verbb\fieldmanager\controllers;

use verbb\fieldmanager\FieldManager;

use Craft;
use craft\db\Query;
use craft\helpers\UrlHelper;
use craft\web\Controller;

class AuditController extends Controller
{
    // Public Methods
    // =========================================================================

    public function beforeAction($action)
    {
        if (!parent::beforeAction($action)) {
            return false;
        }

        $this->requireCpRequest();
        $this->requireAdmin();

        return true;
    }

    public function actionIndex()
    {
        $elementInfo = FieldManager::$plugin->getAudit()->getElementInfo();

        return $this->renderTemplate('field-manager/audit', [
            'elementInfo' => $elementInfo,
        ]);
    }

}
