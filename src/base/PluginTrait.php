<?php
namespace verbb\fieldmanager\base;

use verbb\fieldmanager\FieldManager;
use verbb\fieldmanager\services\Audit;
use verbb\fieldmanager\services\Cloning;
use verbb\fieldmanager\services\Export;
use verbb\fieldmanager\services\FieldHandlers;
use verbb\fieldmanager\services\Import;
use verbb\fieldmanager\services\Insights;
use verbb\fieldmanager\services\Service;
use verbb\fieldmanager\services\Tags;
use verbb\fieldmanager\services\Usage;

use verbb\base\LogTrait;
use verbb\base\helpers\Plugin;

trait PluginTrait
{
    // Properties
    // =========================================================================

    public static ?FieldManager $plugin = null;


    // Traits
    // =========================================================================

    use LogTrait;


    // Static Methods
    // =========================================================================

    public static function config(): array
    {
        Plugin::bootstrapPlugin('field-manager');

        return [
            'components' => [
                'audit' => Audit::class,
                'cloning' => Cloning::class,
                'export' => Export::class,
                'fieldHandlers' => FieldHandlers::class,
                'import' => Import::class,
                'insights' => Insights::class,
                'service' => Service::class,
                'tags' => Tags::class,
                'usage' => Usage::class,
            ],
        ];
    }


    // Public Methods
    // =========================================================================

    public function getAudit(): Audit
    {
        return $this->get('audit');
    }

    public function getCloning(): Cloning
    {
        return $this->get('cloning');
    }

    public function getFieldHandlers(): FieldHandlers
    {
        return $this->get('fieldHandlers');
    }

    public function getInsights(): Insights
    {
        return $this->get('insights');
    }

    public function getTags(): Tags
    {
        return $this->get('tags');
    }

    public function getUsage(): Usage
    {
        return $this->get('usage');
    }

    public function getImport(): Import
    {
        return $this->get('import');
    }

    /**
     * @deprecated in 4.2.0. Use `getCloning()` and `getUsage()`.
     */
    public function getService(): Service
    {
        return $this->get('service');
    }

    public function getExport(): Export
    {
        return $this->get('export');
    }

}
