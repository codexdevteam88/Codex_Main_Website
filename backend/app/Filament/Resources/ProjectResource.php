<?php

namespace App\Filament\Resources;

use App\Filament\Concerns\HasBilingualFields;
use App\Filament\Resources\ProjectResource\Pages;
use App\Models\Industry;
use App\Models\Project;
use App\Models\Technology;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Support\Str;

class ProjectResource extends Resource
{
    use HasBilingualFields;

    protected static ?string $model = Project::class;

    protected static ?string $navigationIcon = 'heroicon-o-briefcase';

    protected static ?string $navigationGroup = 'Portfolio';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            ...static::bilingualTextInput('title', 'Title'),
            Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true)
                ->dehydrateStateUsing(fn ($state, $get) => $state ?: Str::slug($get('title_en'))),
            ...static::bilingualTextarea('short_description', 'Short Description'),
            ...static::bilingualTextarea('description', 'Description'),
            Forms\Components\TextInput::make('client_name'),
            Forms\Components\Select::make('industry_id')->label('Industry')
                ->options(Industry::pluck('name_en', 'id')),
            Forms\Components\Select::make('technologies')->multiple()
                ->relationship('technologies', 'name_en'),
            Forms\Components\TextInput::make('featured_image'),
            Forms\Components\KeyValue::make('gallery'),
            Forms\Components\TextInput::make('project_url')->url(),
            Forms\Components\DatePicker::make('completed_at'),
            Forms\Components\Toggle::make('is_featured'),
            Forms\Components\Toggle::make('is_active')->default(true),
            Forms\Components\TextInput::make('sort_order')->numeric()->default(0),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            static::bilingualTableColumn('title', 'Title'),
            Tables\Columns\TextColumn::make('client_name'),
            Tables\Columns\TextColumn::make('industry.name_en')->label('Industry'),
            Tables\Columns\IconColumn::make('is_featured')->boolean(),
            Tables\Columns\IconColumn::make('is_active')->boolean(),
            Tables\Columns\TextColumn::make('sort_order')->sortable(),
        ])->defaultSort('sort_order')
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProjects::route('/'),
            'create' => Pages\CreateProject::route('/create'),
            'edit' => Pages\EditProject::route('/{record}/edit'),
        ];
    }
}
