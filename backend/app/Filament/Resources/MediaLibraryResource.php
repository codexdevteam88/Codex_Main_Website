<?php

namespace App\Filament\Resources;

use App\Filament\Resources\MediaLibraryResource\Pages;
use App\Models\Media;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class MediaLibraryResource extends Resource
{
    protected static ?string $model = Media::class;

    protected static ?string $navigationIcon = 'heroicon-o-photo';

    protected static ?string $navigationGroup = 'Media';

    protected static ?string $navigationLabel = 'Media Library';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('name')->required(),
            Forms\Components\TextInput::make('file_name')->required(),
            Forms\Components\TextInput::make('path')->required(),
            Forms\Components\Select::make('disk')->options([
                'media' => 'Media',
                'public' => 'Public',
            ])->default('media'),
            Forms\Components\TextInput::make('mime_type'),
            Forms\Components\TextInput::make('size')->numeric(),
            Forms\Components\TextInput::make('alt_text_en')->label('Alt Text (EN)'),
            Forms\Components\TextInput::make('alt_text_ar')->label('Alt Text (AR)'),
            Forms\Components\Select::make('collection')->options([
                'general' => 'General',
                'hero' => 'Hero',
                'projects' => 'Projects',
                'clients' => 'Clients',
                'services' => 'Services',
            ]),
            Forms\Components\KeyValue::make('meta'),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\TextColumn::make('name')->searchable(),
            Tables\Columns\TextColumn::make('file_name'),
            Tables\Columns\TextColumn::make('collection'),
            Tables\Columns\TextColumn::make('mime_type'),
            Tables\Columns\TextColumn::make('size')->formatStateUsing(fn ($state) => number_format($state / 1024, 1).' KB'),
            Tables\Columns\TextColumn::make('created_at')->dateTime(),
        ])->defaultSort('created_at', 'desc')
            ->actions([Tables\Actions\EditAction::make(), Tables\Actions\DeleteAction::make()])
            ->bulkActions([Tables\Actions\BulkActionGroup::make([Tables\Actions\DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListMediaLibrary::route('/'),
            'create' => Pages\CreateMediaLibrary::route('/create'),
            'edit' => Pages\EditMediaLibrary::route('/{record}/edit'),
        ];
    }
}
