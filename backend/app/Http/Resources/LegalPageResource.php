<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LegalPageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'title' => [
                'en' => $this->title_en,
                'ar' => $this->title_ar,
            ],
            'content' => [
                'en' => $this->content_en,
                'ar' => $this->content_ar,
            ],
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
