<?php
namespace verbb\fieldmanager\models;

use craft\base\Model;

/**
 * One exported field in an import plan, and what importing it would do.
 */
class ImportPlanItem extends Model
{
    // Constants
    // =========================================================================

    // A new field is created.
    public const ACTION_CREATE = 'create';
    // An existing field (matched by UID, or chosen for a handle conflict) has its settings replaced.
    public const ACTION_UPDATE = 'update';
    // An existing field already matches; layouts that use this field point at it.
    public const ACTION_MAP = 'map';
    // Nothing is imported for this field.
    public const ACTION_SKIP = 'skip';

    public const STATUS_NEW = 'new';
    public const STATUS_UNCHANGED = 'unchanged';
    public const STATUS_CHANGED = 'changed';
    public const STATUS_CONFLICT = 'conflict';
    public const STATUS_BLOCKED = 'blocked';


    // Properties
    // =========================================================================

    public int|string|null $key = null;
    public string $name = '';
    public string $handle = '';
    public string $type = '';
    public string $typeName = '';
    public ?string $sourceUid = null;

    /**
     * One of the STATUS_* constants: how the field compares with this install.
     */
    public string $status = self::STATUS_NEW;

    /**
     * Why the field can't be imported, when `status` is blocked.
     */
    public ?string $issue = null;

    /**
     * The existing field this one matches (by UID) or clashes with (by handle).
     */
    public ?int $existingFieldId = null;
    public ?string $existingFieldName = null;
    public ?string $matchedBy = null;

    /**
     * Names of the settings that differ from the existing field.
     */
    public array $changes = [];

    /**
     * The settings that differ, each as `['setting' => string, 'here' => string, 'file' => string]`, with values
     * written out for display.
     */
    public array $diff = [];

    /**
     * Names of the entry types that are different in the file, but that an update leaves as they are here.
     */
    public array $keptEntryTypes = [];

    /**
     * Names of the Neo block types that aren't in the file, which an update keeps along with their content.
     */
    public array $keptBlockTypes = [];

    /**
     * What else to know before importing this field, such as entry types it uses that aren't on this site.
     */
    public array $warnings = [];

    /**
     * Settings that would run as code on this site, such as JavaScript, CSS, Twig or a template path, each as
     * `['label' => string, 'code' => string]`. Creating or updating the field needs `$allowCode` in `applyPlan()`.
     */
    public array $code = [];

    /**
     * Settings the exporting site left out because they looked like credentials, as dotted paths.
     */
    public array $strippedSettings = [];

    /**
     * Those of `$strippedSettings` that an update keeps this site's value for.
     */
    public array $keptSettings = [];

    /**
     * Source UIDs of other fields in the file this field's layouts use.
     */
    public array $dependencies = [];

    /**
     * Nested layouts, keyed as in the export: `['name' => string, 'rows' => array]`.
     */
    public array $nested = [];

    /**
     * The actions that make sense for this field, the first being the default.
     */
    public array $actions = [];

    /**
     * A free handle to suggest when a field here already has the handle, for creating this one beside it.
     */
    public ?string $suggestedHandle = null;

    /**
     * The exported field data.
     */
    public array $data = [];


    // Public Methods
    // =========================================================================

    public function getDefaultAction(): string
    {
        return $this->actions[0] ?? self::ACTION_SKIP;
    }
}
