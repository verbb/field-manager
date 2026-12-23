<?php
namespace verbb\fieldmanager\models;

use craft\base\Model;

class Settings extends Model
{
    // Properties
    // =========================================================================

    public string $pluginName = 'Field Manager';
    public bool $cpSectionEnabled = true;

    /**
     * Handles of health checks to skip on the Health page (see `Insights::getCheckDefinitions()`).
     */
    public array $disabledHealthChecks = [];

    /**
     * Field UID => tag names, for organising fields on the Fields page.
     */
    public array $fieldTags = [];

    /**
     * The tags, in the order the Fields page lists them, each as `['name' => string, 'color' => ?string]`.
     * The colour is a `craft\enums\Color` value. Tag names in `$fieldTags` without an entry here still show,
     * after these and without a colour.
     */
    public array $tags = [];
}
