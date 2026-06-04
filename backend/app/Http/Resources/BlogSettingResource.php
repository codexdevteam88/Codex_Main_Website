<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BlogSettingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'page_badge' => [
                'en' => $this->page_badge_en,
                'ar' => $this->page_badge_ar,
            ],
            'page_title' => [
                'en' => $this->page_title_en,
                'ar' => $this->page_title_ar,
            ],
            'page_subtitle' => [
                'en' => $this->page_subtitle_en,
                'ar' => $this->page_subtitle_ar,
            ],
            'page_description' => [
                'en' => $this->page_description_en,
                'ar' => $this->page_description_ar,
            ],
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
            'show_in_header' => $this->show_in_header,
            'is_active' => $this->is_active,
        ];
    }
}
