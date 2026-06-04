<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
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
            'client_name' => $this->client_name,
            'industry' => new IndustryResource($this->whenLoaded('industry')),
            'technologies' => TechnologyResource::collection($this->whenLoaded('technologies')),
            'featured_image' => $this->featured_image,
            'gallery' => $this->gallery,
            'project_url' => $this->project_url,
            'completed_at' => $this->completed_at?->format('Y-m-d'),
            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
        ];
    }
}
