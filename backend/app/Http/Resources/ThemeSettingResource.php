<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ThemeSettingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'colors' => [
                'primary' => $this->primary_color,
                'dark_navy' => $this->dark_navy,
                'deep_navy' => $this->deep_navy,
                'cream' => $this->cream,
            ],
            'fonts' => [
                'en' => $this->font_family_en,
                'ar' => $this->font_family_ar,
            ],
            'additional_colors' => $this->additional_colors,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
