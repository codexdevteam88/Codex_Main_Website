<?php

namespace App\Models;

use App\Models\Concerns\HasSingleton;
use Illuminate\Database\Eloquent\Model;

/**
 * Singleton theme and brand color configuration.
 */
class ThemeSetting extends Model
{
    use HasSingleton;

    protected $fillable = [
        'primary_color',
        'dark_navy',
        'deep_navy',
        'cream',
        'font_family_en',
        'font_family_ar',
        'additional_colors',
    ];

    protected function casts(): array
    {
        return [
            'additional_colors' => 'array',
        ];
    }
}
