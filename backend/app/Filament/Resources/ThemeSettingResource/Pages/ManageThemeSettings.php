<?php

namespace App\Filament\Resources\ThemeSettingResource\Pages;

use App\Filament\Resources\ThemeSettingResource;
use App\Models\ThemeSetting;
use Filament\Resources\Pages\EditRecord;

class ManageThemeSettings extends EditRecord
{
    protected static string $resource = ThemeSettingResource::class;

    protected static ?string $title = 'Theme Settings';

    public function mount(int|string $record = null): void
    {
        parent::mount(ThemeSetting::instance()->id);
    }
}
