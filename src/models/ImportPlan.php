<?php
namespace verbb\fieldmanager\models;

use craft\base\Model;

class ImportPlan extends Model
{
    // Properties
    // =========================================================================

    /**
     * @var ImportPlanItem[] In the order they'll be applied: fields that others use come first.
     */
    public array $items = [];

    /**
     * A hash of the parts of this install the plan depends on. Applying refuses to run if it's changed.
     */
    public string $hash = '';

    /**
     * Item key => UID of the field an earlier try at this import created for it.
     */
    public array $created = [];


    // Public Methods
    // =========================================================================

    public function getItem(int|string $key): ?ImportPlanItem
    {
        foreach ($this->items as $item) {
            if ($item->key === $key) {
                return $item;
            }
        }

        return null;
    }

    /**
     * Whether any field that can be imported carries settings that run as code on this site.
     */
    public function getHasCode(): bool
    {
        foreach ($this->items as $item) {
            if ($item->code) {
                return true;
            }
        }

        return false;
    }

    public function getCounts(): array
    {
        $counts = [];

        foreach ($this->items as $item) {
            $counts[$item->status] = ($counts[$item->status] ?? 0) + 1;
        }

        return $counts;
    }
}
