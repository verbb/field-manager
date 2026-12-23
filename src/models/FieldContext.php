<?php
namespace verbb\fieldmanager\models;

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
