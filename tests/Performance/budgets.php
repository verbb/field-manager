<?php

declare(strict_types=1);

// Query budgets: the cost measured on 4.0.13 (Craft 5.12.4) plus small headroom for Craft's mutex
// lock queries, which vary between runs. The revamp may lower these, never raise them.

// Two raw queries regardless of field count.
const BUDGET_UNUSED_FIELDS = 2;

// Measured 64: one owner query per layout (FM-PERF-002). Target after the fix: 12 or fewer.
const BUDGET_AUDIT_60 = 66;

// Measured 107: settings for every field type are rendered (FM-PERF-001). Target: Craft's own field screen plus two.
const BUDGET_FIELD_MODAL = 115;

// Measured 2.
const BUDGET_EXPORT_MATRIX = 4;

// Measured 5 to 7, depending on mutex lock queries.
const BUDGET_INDEX_100 = 9;
