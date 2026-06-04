<?php

namespace App\Filament\Resources\MarketingServiceResource\Pages;

use App\Filament\Resources\MarketingServiceResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditMarketingService extends EditRecord
{
    protected static string $resource = MarketingServiceResource::class;

    protected function getHeaderActions(): array
    {
        return [Actions\DeleteAction::make()];
    }
}
