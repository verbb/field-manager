<?php

declare(strict_types=1);

use Tests\Support\Fixtures;

require_once __DIR__ . '/Performance/budgets.php';

uses(Tests\General\TestCase::class)
    ->in('Services', 'Security', 'Performance');

uses()
    ->beforeEach(fn() => Fixtures::snapshot())
    ->afterEach(fn() => Fixtures::cleanUp())
    ->in('Services', 'Security', 'Performance');
