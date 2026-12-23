<?php
namespace verbb\fieldmanager\models;

use craft\base\Model;

class ImportResult extends Model
{
    // Properties
    // =========================================================================

    /**
     * Plan item key => `['action' => string, 'fieldId' => ?int, 'handle' => string, 'name' => string]`.
     */
    public array $applied = [];

    /**
     * Plan item key => list of error messages.
     */
    public array $failed = [];

    public array $warnings = [];

    /**
     * Set when the plan couldn't be applied at all, such as when the site changed after it was made.
     */
    public ?string $error = null;


    // Public Methods
    // =========================================================================

    public function getIsSuccessful(): bool
    {
        return $this->error === null && !$this->failed;
    }

    public function countByAction(string $action): int
    {
        return count(array_filter($this->applied, static fn(array $applied) => $applied['action'] === $action));
    }
}
