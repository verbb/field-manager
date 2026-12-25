<?php
namespace verbb\fieldmanager;

use verbb\fieldmanager\base\PluginTrait;
use verbb\fieldmanager\models\Settings;
use verbb\fieldmanager\variables\FieldManagerVariable;

use Craft;
use craft\base\Model;
use craft\base\Plugin;
use craft\controllers\FieldsController;
use craft\events\FieldEvent;
use craft\events\RegisterUrlRulesEvent;
use craft\events\TemplateEvent;
use craft\helpers\Html;
use craft\helpers\ProjectConfig as ProjectConfigHelper;
use craft\helpers\UrlHelper;
use craft\services\Fields;
use craft\services\ProjectConfig;
use craft\web\CpScreenResponseBehavior;
use craft\web\Response;
use craft\web\UrlManager;
use craft\web\View;
use craft\web\twig\variables\CraftVariable;

use yii\base\ActionEvent;
use yii\base\Controller;
use yii\base\Event;

class FieldManager extends Plugin
{
    // Properties
    // =========================================================================

    public bool $hasCpSection = true;
    public bool $hasCpSettings = true;
    public string $schemaVersion = '1.0.0';


    // Traits
    // =========================================================================

    use PluginTrait;


    // Public Methods
    // =========================================================================

    public function init(): void
    {
        parent::init();

        self::$plugin = $this;

        $this->_registerVariables();

        $this->_registerSaveAsNewField();

        $this->_registerFieldsPageButton();

        $this->_registerFieldCleanup();

        if (Craft::$app->getRequest()->getIsCpRequest()) {
            $this->_registerCpRoutes();
        }

        // Field Manager stays available read-only where admin changes are off, so production can be audited.
        $this->hasCpSection = $this->getService()->isCpSectionEnabled();
    }

    /**
     * Saves some of the plugin's settings and keeps the rest. Craft's `savePluginSettings()` replaces the stored
     * settings with just the ones it's given.
     */
    public function savePartialSettings(array $settings): bool
    {
        $stored = Craft::$app->getProjectConfig()->get(ProjectConfig::PATH_PLUGINS . '.' . $this->handle . '.settings') ?? [];

        return Craft::$app->getPlugins()->savePluginSettings($this, array_replace(ProjectConfigHelper::unpackAssociativeArrays($stored), $settings));
    }

    public function getPluginName(): string
    {
        // An empty name would leave the navigation item with only its icon.
        return Craft::t('field-manager', trim($this->getSettings()->pluginName) ?: 'Field Manager');
    }

    public function getCpNavItem(): ?array
    {
        // Every Field Manager screen is admin-only, so non-admins granted plugin access don't get a dead link.
        if (!Craft::$app->getUser()->getIsAdmin()) {
            return null;
        }

        $item = parent::getCpNavItem();
        $item['label'] = $this->getPluginName();

        $canMakeChanges = Craft::$app->getConfig()->getGeneral()->allowAdminChanges;
        $fields = ['label' => Craft::t('field-manager', 'Fields'), 'url' => 'field-manager'];
        $health = ['label' => Craft::t('field-manager', 'Health'), 'url' => 'field-manager/health'];

        // Where admin changes are off, such as on production, nothing can change, but fill rates count the site's live
        // content. So Field Manager opens on Health there (`field-manager` redirects to it), Fields keeps its own
        // address, and Import and Settings, which change project config, go. The nav item keeps `field-manager` as its
        // URL so Craft still marks it as current on every Field Manager page.
        if (!$canMakeChanges) {
            $item['subnav'] = ['health' => $health, 'fields' => ['url' => 'field-manager/fields'] + $fields];

            return $item;
        }

        $item['subnav'] = [
            'fields' => $fields,
            'health' => $health,
            'import' => ['label' => Craft::t('field-manager', 'Import'), 'url' => 'field-manager/import'],
            'settings' => ['label' => Craft::t('app', 'Settings'), 'url' => 'field-manager/settings'],
        ];

        return $item;
    }

    public function getSettingsResponse(): mixed
    {
        return Craft::$app->getResponse()->redirect(UrlHelper::cpUrl('field-manager/settings'));
    }


    // Protected Methods
    // =========================================================================

    protected function createSettingsModel(): Settings
    {
        return new Settings();
    }


    // Private Methods
    // =========================================================================

    private function _registerCpRoutes(): void
    {
        Event::on(UrlManager::class, UrlManager::EVENT_REGISTER_CP_URL_RULES, function(RegisterUrlRulesEvent $event) {
            $event->rules = array_merge($event->rules, [
                'field-manager' => 'field-manager/base/index',
                // Fields' own address, for where `field-manager` opens Health instead.
                'field-manager/fields' => 'field-manager/base/index',
                // Layouts replaced the Audit page in 4.2; its old URL still opens it.
                'field-manager/audit' => 'field-manager/audit/index',
                'field-manager/layouts' => 'field-manager/audit/index',
                'field-manager/health' => 'field-manager/health/index',
                'field-manager/import/review' => 'field-manager/base/review-import',
                'field-manager/settings' => 'field-manager/base/settings',
                'field-manager/settings/tags' => 'field-manager/base/settings-tags',
            ]);
        });
    }

    /**
     * Adds "Save as a new field" to Craft's own field edit screen, next to "Save and continue editing".
     */
    private function _registerSaveAsNewField(): void
    {
        Event::on(FieldsController::class, Controller::EVENT_AFTER_ACTION, function(ActionEvent $event) {
            $response = $event->result;
            $fieldId = $event->action->controller->actionParams['fieldId'] ?? null;

            if ($event->action->id !== 'edit-field' || !$fieldId || !$response instanceof Response || !$response->getBehavior(CpScreenResponseBehavior::NAME)) {
                return;
            }

            if (!Craft::$app->getRequest()->getIsCpRequest() || !Craft::$app->getUser()->getIsAdmin() || !Craft::$app->getConfig()->getGeneral()->allowAdminChanges) {
                return;
            }

            $response->addAltAction(Craft::t('field-manager', 'Save as a new field'), [
                'action' => 'field-manager/base/save-as-new-field',
            ]);
        });
    }

    /**
     * Adds a button to Craft's own Fields page that opens Field Manager's Fields page, beside "New field".
     */
    private function _registerFieldsPageButton(): void
    {
        Event::on(View::class, View::EVENT_BEFORE_RENDER_PAGE_TEMPLATE, function(TemplateEvent $event) {
            if (!in_array(trim($event->template, '/'), ['settings/fields', 'settings/fields/index'], true)) {
                return;
            }

            // Matches the nav item, which is only shown to admins while the CP section is on.
            if (!$this->hasCpSection || !Craft::$app->getRequest()->getIsCpRequest() || !Craft::$app->getUser()->getIsAdmin()) {
                return;
            }

            // `field-manager/fields` opens Fields whether or not admin changes are allowed.
            $button = Html::a(Craft::t('field-manager', 'Open {name}', ['name' => $this->getPluginName()]), UrlHelper::cpUrl('field-manager/fields'), [
                'class' => 'btn',
            ]);

            $event->variables['additionalButtons'] = ($event->variables['additionalButtons'] ?? '') . $button;
        });
    }

    /**
     * Forgets a deleted field's tags. Where project config changes are being applied from another environment,
     * that environment already removed them, so nothing is written here.
     */
    private function _registerFieldCleanup(): void
    {
        Event::on(Fields::class, Fields::EVENT_AFTER_DELETE_FIELD, function(FieldEvent $event) {
            $projectConfig = Craft::$app->getProjectConfig();

            if (!$event->field->uid || $projectConfig->getIsApplyingExternalChanges() || $projectConfig->readOnly) {
                return;
            }

            $this->getTags()->removeField($event->field->uid);
        });
    }

    private function _registerVariables(): void
    {
        Event::on(CraftVariable::class, CraftVariable::EVENT_INIT, function(Event $event) {
            $event->sender->set('fieldManager', FieldManagerVariable::class);
        });
    }
}
