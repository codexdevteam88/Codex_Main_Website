<?php

namespace App\Filament\Resources\SiteSettingResource\Pages;

use App\Filament\Resources\SiteSettingResource;
use App\Models\SiteSetting;
use App\Support\SiteSettingFormMapper;
use Filament\Resources\Pages\EditRecord;

/**
 * Edits the singleton site settings record with JSON field mapping.
 */
class ManageSiteSettings extends EditRecord
{
    protected static string $resource = SiteSettingResource::class;

    protected static ?string $title = 'Site Settings';

    public function mount(int|string $record = null): void
    {
        $settings = SiteSetting::instance();
        parent::mount($settings->id);
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        return SiteSettingFormMapper::flattenForForm($data);
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        return SiteSettingFormMapper::nestForSave(
            $data,
            $this->record->hero_content ?? [],
            $this->record->about_content ?? [],
            $this->record->footer_content ?? [],
        );
    }

    protected function getRedirectUrl(): string
    {
        return static::getResource()::getUrl('index');
    }
}
