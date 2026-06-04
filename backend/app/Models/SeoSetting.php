<?php

namespace App\Models;

use App\Models\Concerns\HasSingleton;
use Illuminate\Database\Eloquent\Model;

/**
 * Singleton SEO and meta tag configuration.
 */
class SeoSetting extends Model
{
    use HasSingleton;

    protected $fillable = [
        'meta_title_en',
        'meta_title_ar',
        'meta_description_en',
        'meta_description_ar',
        'meta_keywords_en',
        'meta_keywords_ar',
        'og_image',
        'twitter_handle',
        'canonical_url',
        'google_site_verification',
        'structured_data',
        'robots_index',
        'robots_follow',
    ];

    protected function casts(): array
    {
        return [
            'structured_data' => 'array',
            'robots_index' => 'boolean',
            'robots_follow' => 'boolean',
        ];
    }
}
