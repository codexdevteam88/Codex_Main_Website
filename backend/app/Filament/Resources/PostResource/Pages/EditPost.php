<?php

namespace App\Filament\Resources\PostResource\Pages;

use App\Filament\Resources\PostResource;
use App\Support\PostReadingTime;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditPost extends EditRecord
{
    protected static string $resource = PostResource::class;

    protected function getHeaderActions(): array
    {
        return [Actions\DeleteAction::make()];
    }

    protected function mutateFormDataBeforeSave(array $data): array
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
