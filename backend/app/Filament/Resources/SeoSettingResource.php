<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SeoSettingResource\Pages;
use App\Models\SeoSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;

class SeoSettingResource extends Resource
{
    protected static ?string $model = SeoSetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-magnifying-glass';

    protected static ?string $navigationGroup = 'Settings';

    protected static ?string $navigationLabel = 'SEO Settings';

    protected static ?int $navigationSort = 3;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('meta_title_en')->label('Meta Title (EN)'),
            Forms\Components\TextInput::make('meta_title_ar')->label('Meta Title (AR)'),
            Forms\Components\Textarea::make('meta_description_en')->label('Meta Description (EN)')->rows(3),
            Forms\Components\Textarea::make('meta_description_ar')->label('Meta Description (AR)')->rows(3),
            Forms\Components\TextInput::make('meta_keywords_en'),
            Forms\Components\TextInput::make('meta_keywords_ar'),
            Forms\Components\TextInput::make('og_image')->url(),
            Forms\Components\TextInput::make('twitter_handle'),
            Forms\Components\TextInput::make('canonical_url')->url(),
            Forms\Components\TextInput::make('google_site_verification')
                ->label('Google Site Verification')
                ->helperText('Paste the content value from Google Search Console meta tag (not the full tag).'),
            Forms\Components\Toggle::make('robots_index'),
            Forms\Components\Toggle::make('robots_follow'),
            Forms\Components\KeyValue::make('structured_data'),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ManageSeoSettings::route('/'),
        ];
    }

    public static function canCreate(): bool
    {
        return false;
    }
}
