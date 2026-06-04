<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SeoSettingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'meta_title' => [
                'en' => $this->meta_title_en,
                'ar' => $this->meta_title_ar,
            ],
            'meta_description' => [
                'en' => $this->meta_description_en,
                'ar' => $this->meta_description_ar,
            ],
            'meta_keywords' => [
                'en' => $this->meta_keywords_en,
                'ar' => $this->meta_keywords_ar,
            ],
            'og_image' => $this->og_image,
            'twitter_handle' => $this->twitter_handle,
            'canonical_url' => $this->canonical_url,
            'google_site_verification' => $this->google_site_verification,
            'structured_data' => $this->structured_data,
            'robots' => [
                'index' => $this->robots_index,
                'follow' => $this->robots_follow,
            ],
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
