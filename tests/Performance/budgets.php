<?php

declare(strict_types=1);

// Query budgets: the cost measured on 4.0.13 (Craft 5.12.4) plus small headroom for Craft's mutex
// lock queries, which vary between runs. The revamp may lower these, never raise them.

// Constant regardless of field count: layouts, fields and entry type owners (3 since 4.2.0; 2 before owners were resolved).
const BUDGET_UNUSED_FIELDS = 3;

// 4.0.13 ran one owner query per layout (64 at 60 layouts, FM-PERF-002). Since 4.2.0 owners come from Craft's
// layout providers: measured 2. The budget is the plan's target, so it can't regress to per-layout queries.
const BUDGET_AUDIT_60 = 12;

// Measured 107: settings for every field type are rendered (FM-PERF-001). Target: Craft's own field screen plus two.
const BUDGET_FIELD_MODAL = 115;

// Measured 2.
const BUDGET_EXPORT_MATRIX = 4;

// Measured 5 to 7, depending on mutex lock queries.
const BUDGET_INDEX_100 = 9;
