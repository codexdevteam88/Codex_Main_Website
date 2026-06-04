<?php

namespace App\Filament\Resources\WhyChooseItemResource\Pages;

use App\Filament\Resources\WhyChooseItemResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditWhyChooseItem extends EditRecord
{
    protected static string $resource = WhyChooseItemResource::class;

    protected function getHeaderActions(): array
    {
        return [Actions\DeleteAction::make()];
    }
}
