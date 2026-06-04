<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Public API representation of site settings (excludes admin-only secrets such as Slack webhook).
 */
class SiteSettingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'company_name' => [
                'en' => $this->company_name_en,
                'ar' => $this->company_name_ar,
            ],
            'internal_name' => [
                'en' => $this->internal_name_en,
                'ar' => $this->internal_name_ar,
            ],
            'tagline' => [
                'en' => $this->tagline_en,
                'ar' => $this->tagline_ar,
            ],
            'location' => [
                'en' => $this->location_en,
                'ar' => $this->location_ar,
            ],
            'whatsapp' => $this->whatsapp,
            'email' => $this->email,
            'phone' => $this->phone,
            'website_url' => $this->website_url,
            'hero' => $this->hero_content,
            'about' => $this->about_content,
            'contact' => $this->contact_content,
            'footer' => $this->footer_content,
            'stats' => $this->stats_content,
            'sections_content' => $this->sections_content,
            'store_contact_messages' => $this->store_contact_messages,
            'logo_path' => $this->logo_path,
            'favicon_path' => $this->favicon_path,
            'turnstile' => [
                'enabled' => (bool) $this->turnstile_enabled,
                'site_key' => $this->when(
                    $this->turnstile_enabled,
                    $this->turnstile_site_key
                ),
            ],
            'integrations' => [
                'ga_measurement_id' => $this->ga_measurement_id,
                'gtm_id' => $this->gtm_id,
                'live_chat_enabled' => $this->isLiveChatEnabled(),
                'live_chat_script' => $this->when(
                    $this->isLiveChatEnabled(),
                    $this->live_chat_script
                ),
            ],
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
