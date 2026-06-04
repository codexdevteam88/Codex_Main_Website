<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/**
 * Legal page content (privacy policy, terms of service) with bilingual fields.
 */
class LegalPage extends Model
{
    public const SLUG_PRIVACY = 'privacy';

    public const SLUG_TERMS = 'terms';

    protected $fillable = [
        'slug',
        'title_en',
        'title_ar',
        'content_en',
        'content_ar',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public static function allowedSlugs(): array
    {
        return [self::SLUG_PRIVACY, self::SLUG_TERMS];
    }
}
