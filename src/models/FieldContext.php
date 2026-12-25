<?php
namespace verbb\fieldmanager\models;

use craft\base\FieldInterface;
use craft\base\Model;
use craft\models\EntryType;

/**
 * Tracks what an import or clone of one field creates, and how exported field UIDs map to this install.
 */
class FieldContext extends Model
{
    // Properties
    // =========================================================================

    /**
     * Exported field UID => UID of the field it was imported as (or mapped to) on this install.
     */
    public array $uidMap = [];

    /**
     * Exported entry type UID => UID of the entry type used for it on this install.
     */
    public array $entryTypeMap = [];

    /**
     * The field an import is updating, so its own entry types and block types can be matched.
     */
    public ?FieldInterface $existingField = null;

    /**
     * Whether a clone already has the entry types or block types chosen for it, as after Craft's field editor.
     * If not, it gets the original's.
     */
    public bool $nestedTypesChosen = false;

    /**
     * @var EntryType[]
     */
    public array $createdEntryTypes = [];

    public array $createdLayoutIds = [];
    public array $createdCkeConfigUids = [];
    public array $warnings = [];

    /**
     * Whether Matrix fields should share existing entry types (matched by UID on import) instead of creating copies.
     */
    public bool $reuseExistingEntryTypes = false;


    // Public Methods
    // =========================================================================

    public function resolveFieldUid(string $uid): string
    {
        return $this->uidMap[$uid] ?? $uid;
    }

    /**
     * Clears what's been created, keeping the UID map and warnings, ready for the next field.
     */
    public function resetCreated(): void
    {
        $this->createdEntryTypes = [];
        $this->createdLayoutIds = [];
        $this->createdCkeConfigUids = [];
    }
}
