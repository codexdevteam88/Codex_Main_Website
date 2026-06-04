<?php

namespace App\Filament\Resources;

use App\Filament\Concerns\HasBilingualFields;
use App\Filament\Resources\WhyChooseItemResource\Pages;
use App\Models\WhyChooseItem;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class WhyChooseItemResource extends Resource
{
    use HasBilingualFields;

    protected static ?string $model = WhyChooseItem::class;

    protected static ?string $navigationIcon = 'heroicon-o-star';

    protected static ?string $navigationGroup = 'Content';

    protected static ?string $navigationLabel = 'Why Choose Us';

    protected static ?int $navigationSort = 6;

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
            'index' => Pages\ListWhyChooseItems::route('/'),
            'create' => Pages\CreateWhyChooseItem::route('/create'),
            'edit' => Pages\EditWhyChooseItem::route('/{record}/edit'),
        ];
    }
}
