<?php

namespace App\Filament\Concerns;

use Filament\Forms\Components\Tabs;
use Filament\Forms\Components\Tabs\Tab;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Tables\Columns\TextColumn;

/**
 * Shared bilingual EN/AR form and table helpers for Filament resources.
 */
trait HasBilingualFields
{
    protected static function bilingualTextInput(string $name, string $label): array
    {
        return [
            Tabs::make('Translations')->tabs([
                Tab::make('English')->schema([
                    TextInput::make("{$name}_en")->label("{$label} (EN)")->required(),
                ]),
                Tab::make('Arabic')->schema([
                    TextInput::make("{$name}_ar")->label("{$label} (AR)"),
                ]),
            ])->columnSpanFull(),
        ];
    }

    protected static function bilingualTextarea(string $name, string $label): array
    {
        return [
            Tabs::make("{$name}_translations")->tabs([
                Tab::make('English')->schema([
                    Textarea::make("{$name}_en")->label("{$label} (EN)")->rows(4),
                ]),
                Tab::make('Arabic')->schema([
                    Textarea::make("{$name}_ar")->label("{$label} (AR)")->rows(4),
                ]),
            ])->columnSpanFull(),
        ];
    }

    protected static function bilingualTableColumn(string $name, string $label): TextColumn
    {
        return TextColumn::make("{$name}_en")->label($label)->searchable()->sortable();
    }
}
