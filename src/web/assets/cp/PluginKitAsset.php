<?php
namespace verbb\fieldmanager\web\assets\cp;

use craft\web\AssetBundle;

class PluginKitAsset extends AssetBundle
{
    // Public Methods
    // =========================================================================

    public function init(): void
    {
        $this->sourcePath = '@verbb/fieldmanager/web/assets/cp/dist';

        $this->depends = [
            FieldManagerAsset::class,
        ];

        // Every Plugin Kit component Field Manager uses, registered once per page.
        $this->js = [
            'plugin-kit.js',
        ];

        parent::init();
    }
}
