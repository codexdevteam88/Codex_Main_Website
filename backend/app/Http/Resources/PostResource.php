<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $isDetail = $request->routeIs('api.posts.show');

        return [
            'id' => $this->id,
            'title' => [
                'en' => $this->title_en,
                'ar' => $this->title_ar,
            ],
            'slug' => $this->slug,
            'excerpt' => [
                'en' => $this->excerpt_en,
                'ar' => $this->excerpt_ar,
            ],
            'content' => $this->when(
                $isDetail,
                [
                    'en' => $this->content_en,
                    'ar' => $this->content_ar,
                ]
            ),
            'featured_image' => $this->featured_image,
            'og_image' => $this->og_image ?? $this->featured_image,
            'author_name' => $this->author_name,
            'published_at' => $this->published_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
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
            'focus_keyword' => [
                'en' => $this->focus_keyword_en,
                'ar' => $this->focus_keyword_ar,
            ],
            'canonical_url' => $this->canonical_url,
            'robots' => $this->when($isDetail, [
                'index' => $this->robots_index,
                'follow' => $this->robots_follow,
            ]),
            'reading_time_minutes' => $this->reading_time_minutes,
            'tags' => $this->tags ?? [],
            'sort_order' => $this->sort_order,
        ];
    }
}
