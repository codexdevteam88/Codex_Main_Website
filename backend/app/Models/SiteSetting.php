<?php

namespace App\Models;

use App\Models\Concerns\HasSingleton;
use Illuminate\Database\Eloquent\Model;

/**
 * Singleton site-wide configuration including hero and about content.
 */
class SiteSetting extends Model
{
    use HasSingleton;

    protected $fillable = [
        'company_name_en',
        'company_name_ar',
        'internal_name_en',
        'internal_name_ar',
        'tagline_en',
        'tagline_ar',
        'location_en',
        'location_ar',
        'whatsapp',
        'email',
        'phone',
        'website_url',
        'hero_content',
        'about_content',
        'contact_content',
        'footer_content',
        'stats_content',
        'sections_content',
        'store_contact_messages',
        'slack_webhook_url',
        'logo_path',
        'favicon_path',
        'turnstile_site_key',
        'turnstile_secret_key',
        'turnstile_enabled',
        'ga_measurement_id',
        'gtm_id',
        'live_chat_script',
    ];

    /**
     * @var list<string>
     */
    protected $hidden = [
        'slack_webhook_url',
        'turnstile_secret_key',
    ];

    protected function casts(): array
    {
        return [
            'hero_content' => 'array',
            'about_content' => 'array',
            'contact_content' => 'array',
            'footer_content' => 'array',
            'stats_content' => 'array',
            'sections_content' => 'array',
            'store_contact_messages' => 'boolean',
            'turnstile_enabled' => 'boolean',
        ];
    }

    public function isLiveChatEnabled(): bool
    {
        return filled($this->live_chat_script);
    }
}
