<?php

namespace App\Filament\Resources;

use App\Filament\Concerns\HasBilingualFields;
use App\Filament\Resources\LegalPageResource\Pages;
use App\Models\LegalPage;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class LegalPageResource extends Resource
{
    use HasBilingualFields;

    protected static ?string $model = LegalPage::class;

    protected static ?string $navigationIcon = 'heroicon-o-document-text';

    protected static ?string $navigationGroup = 'Content';

    protected static ?string $navigationLabel = 'Legal Pages';

    protected static ?int $navigationSort = 8;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Select::make('slug')
                ->options([
                    LegalPage::SLUG_PRIVACY => 'Privacy Policy',
                    LegalPage::SLUG_TERMS => 'Terms of Service',
                ])
                ->required()
                ->unique(ignoreRecord: true)
                ->disabled(fn (?LegalPage $record) => $record !== null),
            ...static::bilingualTextInput('title', 'Title'),
            Forms\Components\Tabs::make('content_translations')->tabs([
                Forms\Components\Tabs\Tab::make('English')->schema([
                    Forms\Components\Textarea::make('content_en')
                        ->label('Content (EN)')
                        ->rows(16)
                        ->required(),
                ]),
                Forms\Components\Tabs\Tab::make('Arabic')->schema([
                    Forms\Components\Textarea::make('content_ar')
                        ->label('Content (AR)')
                        ->rows(16),
                ]),
            ])->columnSpanFull(),
            Forms\Components\Toggle::make('is_active')->default(true),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\TextColumn::make('slug')->label('Page')->formatStateUsing(fn (string $state): string => match ($state) {
                LegalPage::SLUG_PRIVACY => 'Privacy Policy',
                LegalPage::SLUG_TERMS => 'Terms of Service',
                default => $state,
            }),
            static::bilingualTableColumn('title', 'Title'),
            Tables\Columns\IconColumn::make('is_active')->boolean(),
            Tables\Columns\TextColumn::make('updated_at')->dateTime()->sortable(),
        ])->actions([
            Tables\Actions\EditAction::make(),
        ])->bulkActions([]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListLegalPages::route('/'),
            'create' => Pages\CreateLegalPage::route('/create'),
            'edit' => Pages\EditLegalPage::route('/{record}/edit'),
        ];
    }

    public static function canCreate(): bool
    {
        return LegalPage::count() < count(LegalPage::allowedSlugs());
    }

    public static function canDelete($record): bool
    {
        return false;
    }
}
