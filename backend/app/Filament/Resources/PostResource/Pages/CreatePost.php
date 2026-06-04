<?php

namespace App\Filament\Resources\PostResource\Pages;

use App\Filament\Resources\PostResource;
use App\Support\PostReadingTime;
use Filament\Resources\Pages\CreateRecord;

class CreatePost extends CreateRecord
{
    protected static string $resource = PostResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        return $this->applyReadingTime($data);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function applyReadingTime(array $data): array
    {
        if (empty($data['reading_time_minutes'])) {
            $data['reading_time_minutes'] = PostReadingTime::estimate(
                $data['content_en'] ?? null,
                $data['content_ar'] ?? null,
            );
        }

        return $data;
    }
}
