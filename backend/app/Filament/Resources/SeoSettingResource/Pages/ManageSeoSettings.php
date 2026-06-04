<?php

namespace App\Filament\Resources\SeoSettingResource\Pages;

use App\Filament\Resources\SeoSettingResource;
use App\Models\SeoSetting;
use Filament\Resources\Pages\EditRecord;

class ManageSeoSettings extends EditRecord
{
    protected static string $resource = SeoSettingResource::class;

    protected static ?string $title = 'SEO Settings';

    public function mount(int|string $record = null): void
    {
        parent::mount(SeoSetting::instance()->id);
    }
}
