<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IndustryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => [
                'en' => $this->name_en,
                'ar' => $this->name_ar,
            ],
            'slug' => $this->slug,
            'description' => [
                'en' => $this->description_en,
                'ar' => $this->description_ar,
            ],
            'icon' => $this->icon,
            'sort_order' => $this->sort_order,
        ];
    }
}
