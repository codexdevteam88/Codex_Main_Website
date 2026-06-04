<?php

namespace App\Filament\Resources;

use App\Filament\Concerns\HasBilingualFields;
use App\Filament\Resources\MarketingServiceResource\Pages;
use App\Models\MarketingService;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class MarketingServiceResource extends Resource
{
    use HasBilingualFields;

    protected static ?string $model = MarketingService::class;

    protected static ?string $navigationIcon = 'heroicon-o-megaphone';

    protected static ?string $navigationGroup = 'Marketing';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            ...static::bilingualTextInput('title', 'Title'),
            ...static::bilingualTextarea('description', 'Description'),
            Forms\Components\TextInput::make('icon'),
            Forms\Components\Toggle::make('is_active')->default(true),
            Forms\Components\TextInput::make('sort_order')->numeric()->default(0),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            static::bilingualTableColumn('title', 'Title'),
            Tables\Columns\IconColumn::make('is_active')->boolean(),
            Tables\Columns\TextColumn::make('sort_order')->sortable(),
        ])->defaultSort('sort_order')->reorderable('sort_order')
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListMarketingServices::route('/'),
            'create' => Pages\CreateMarketingService::route('/create'),
            'edit' => Pages\EditMarketingService::route('/{record}/edit'),
        ];
    }
}
