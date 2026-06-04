<?php

namespace App\Filament\Resources;

use App\Filament\Concerns\HasBilingualFields;
use App\Filament\Resources\BlogSettingResource\Pages;
use App\Models\BlogSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;

/**
 * Singleton blog listing page content and SEO settings.
 */
class BlogSettingResource extends Resource
{
    use HasBilingualFields;

    protected static ?string $model = BlogSetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-cog-6-tooth';

    protected static ?string $navigationGroup = 'Blog';

    protected static ?string $navigationLabel = 'Blog Settings';

    protected static ?int $navigationSort = 0;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Page Header')->schema([
                ...static::bilingualTextInput('page_badge', 'Badge'),
                ...static::bilingualTextInput('page_title', 'Page Title'),
                ...static::bilingualTextInput('page_subtitle', 'Subtitle'),
                ...static::bilingualTextarea('page_description', 'Page Description'),
            ]),
            Forms\Components\Section::make('Listing Page SEO')->schema([
                ...static::bilingualTextInput('meta_title', 'Meta Title'),
                ...static::bilingualTextarea('meta_description', 'Meta Description'),
                ...static::bilingualTextInput('meta_keywords', 'Meta Keywords'),
                Forms\Components\FileUpload::make('og_image')
                    ->label('Social Share Image (OG)')
                    ->image()
                    ->disk('public')
                    ->directory('blog')
                    ->imageEditor()
                    ->helperText('Used when /blog is shared on social media. 1200×630 recommended.'),
            ]),
            Forms\Components\Section::make('Visibility')->schema([
                Forms\Components\Toggle::make('show_in_header')
                    ->label('Show Blog link in site header')
                    ->default(true),
                Forms\Components\Toggle::make('is_active')
                    ->label('Blog section active')
                    ->default(true),
            ]),
        ]);
    }

    public static function table(\Filament\Tables\Table $table): \Filament\Tables\Table
    {
        return $table->columns([]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ManageBlogSettings::route('/'),
        ];
    }

    public static function canCreate(): bool
    {
        return false;
    }
}
