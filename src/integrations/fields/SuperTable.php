<?php
namespace verbb\fieldmanager\integrations\fields;

/**
 * Super Table 4 fields extend Matrix and use entry types, so they're handled exactly like Matrix fields.
 */
class SuperTable extends Matrix
{
    // Static Methods
    // =========================================================================

    public static function fieldType(): string
    {
        return 'verbb\supertable\fields\SuperTableField';
    }
}
