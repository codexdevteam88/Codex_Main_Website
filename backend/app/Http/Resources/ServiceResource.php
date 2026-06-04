<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ServiceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => [
                'en' => $this->title_en,
                'ar' => $this->title_ar,
            ],
            'slug' => $this->slug,
            'description' => [
                'en' => $this->description_en,
                'ar' => $this->description_ar,
            ],
            'short_description' => [
                'en' => $this->short_description_en,
                'ar' => $this->short_description_ar,
            ],
            'icon' => $this->icon,
            'image' => $this->image,
            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
        ];
    }
}
