<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class FaqResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'question' => [
                'en' => $this->question_en,
                'ar' => $this->question_ar,
            ],
            'answer' => [
                'en' => $this->answer_en,
                'ar' => $this->answer_ar,
            ],
            'category' => $this->category,
            'sort_order' => $this->sort_order,
        ];
    }
}
