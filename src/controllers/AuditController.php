<?php
namespace verbb\fieldmanager\controllers;

use verbb\fieldmanager\FieldManager;

use craft\helpers\UrlHelper;

use yii\web\Response;

/**
 * The old Audit page, and the Layouts page from earlier 4.2 builds before layouts became sources on the Fields page. Both
 * `field-manager/audit` and `field-manager/layouts` still work, and open the Fields page (`field-manager/fields`) on
 * the layout asked for.
 */
class AuditController extends BaseCpController
{
    // Public Methods
    // =========================================================================

    public function actionIndex(?int $layout = null, ?int $field = null): Response
    {
        $layoutIds = array_column(FieldManager::$plugin->getUsage()->getLayouts(false), 'tabs', 'id');
        $selected = $layout && isset($layoutIds[$layout]) ? $layout : null;

        // Without a layout, open the first layout that uses the field asked for.
        if (!$selected && $field) {
            foreach ($layoutIds as $id => $tabs) {
                foreach ($tabs as $tab) {
                    if (in_array($field, array_column($tab['fields'], 'fieldId'), true)) {
                        $selected = $id;

                        break 2;
                    }
                }
            }
        }

        return $this->redirect(UrlHelper::cpUrl('field-manager/fields', $selected ? ['source' => 'layout:' . $selected] : []));
    }
}
