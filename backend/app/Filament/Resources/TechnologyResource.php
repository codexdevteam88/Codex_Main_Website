<?php

namespace App\Filament\Resources;

use App\Filament\Concerns\HasBilingualFields;
use App\Filament\Resources\TechnologyResource\Pages;
use App\Models\Technology;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Support\Str;

class TechnologyResource extends Resource
{
    use HasBilingualFields;

    protected static ?string $model = Technology::class;

    protected static ?string $navigationIcon = 'heroicon-o-cpu-chip';

    protected static ?string $navigationGroup = 'Content';

    protected static ?int $navigationSort = 3;

    public static function form(Form $form): Form
    {
        return $form->schema([
            ...static::bilingualTextInput('name', 'Name'),
            Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true)
                ->dehydrateStateUsing(fn ($state, $get) => $state ?: Str::slug($get('name_en'))),
            ...static::bilingualTextarea('description', 'Description'),
            Forms\Components\TextInput::make('icon'),
            Forms\Components\Select::make('category')->options([
                'frontend' => 'Frontend',
                'backend' => 'Backend',
                'mobile' => 'Mobile',
                'database' => 'Database',
                'devops' => 'DevOps',
                'cloud' => 'Cloud',
                'other' => 'Other',
            ]),
            Forms\Components\Toggle::make('is_active')->default(true),
            Forms\Components\TextInput::make('sort_order')->numeric()->default(0),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            static::bilingualTableColumn('name', 'Name'),
            Tables\Columns\TextColumn::make('category'),
            Tables\Columns\IconColumn::make('is_active')->boolean(),
            Tables\Columns\TextColumn::make('sort_order')->sortable(),
        ])->defaultSort('sort_order')->reorderable('sort_order')
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListTechnologies::route('/'),
            'create' => Pages\CreateTechnology::route('/create'),
            'edit' => Pages\EditTechnology::route('/{record}/edit'),
        ];
    }
}
