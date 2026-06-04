<?php

namespace App\Filament\Resources\BlogSettingResource\Pages;

use App\Filament\Resources\BlogSettingResource;
use App\Models\BlogSetting;
use Filament\Resources\Pages\EditRecord;

class ManageBlogSettings extends EditRecord
{
    protected static string $resource = BlogSettingResource::class;

    protected static ?string $title = 'Blog Settings';

    public function mount(int|string $record = null): void
    {
        parent::mount(BlogSetting::instance()->id);
    }
}
