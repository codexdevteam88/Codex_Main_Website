<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ThemeSettingResource\Pages;
use App\Models\ThemeSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;

class ThemeSettingResource extends Resource
{
    protected static ?string $model = ThemeSetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-swatch';

    protected static ?string $navigationGroup = 'Settings';

    protected static ?string $navigationLabel = 'Theme Settings';

    protected static ?int $navigationSort = 2;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\ColorPicker::make('primary_color')->label('Primary Teal')->default('#43C1B6'),
            Forms\Components\ColorPicker::make('dark_navy')->default('#123A5A'),
            Forms\Components\ColorPicker::make('deep_navy')->default('#071827'),
            Forms\Components\ColorPicker::make('cream')->default('#F8F3E7'),
            Forms\Components\TextInput::make('font_family_en')->label('Font Family (EN)'),
            Forms\Components\TextInput::make('font_family_ar')->label('Font Family (AR)'),
            Forms\Components\KeyValue::make('additional_colors'),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ManageThemeSettings::route('/'),
        ];
    }

    public static function canCreate(): bool
    {
        return false;
    }
}
