<?php

namespace App\Models;

use App\Models\Concerns\HasSingleton;
use Illuminate\Database\Eloquent\Model;

/**
 * Singleton configuration for the public blog listing page and SEO.
 */
class BlogSetting extends Model
{
    use HasSingleton;

    protected $fillable = [
        'page_badge_en',
        'page_badge_ar',
        'page_title_en',
        'page_title_ar',
        'page_subtitle_en',
        'page_subtitle_ar',
        'page_description_en',
        'page_description_ar',
        'meta_title_en',
        'meta_title_ar',
        'meta_description_en',
        'meta_description_ar',
        'meta_keywords_en',
        'meta_keywords_ar',
        'og_image',
        'show_in_header',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'show_in_header' => 'boolean',
            'is_active' => 'boolean',
        ];
    }
}
