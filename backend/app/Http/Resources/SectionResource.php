<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SectionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'key' => $this->key,
            'label' => [
                'en' => $this->label_en,
                'ar' => $this->label_ar,
            ],
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
            'show_in_nav' => $this->show_in_nav,
        ];
    }
}
