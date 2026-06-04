<?php

namespace App\Models\Concerns;

/**
 * Trait for singleton configuration tables (single row).
 */
trait HasSingleton
{
    public static function instance(): static
    {
        return static::firstOrCreate([]);
    }

    public static function getSettings(): ?static
    {
        return static::first();
    }
}
