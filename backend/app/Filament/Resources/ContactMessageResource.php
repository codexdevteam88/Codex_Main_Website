<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ContactMessageResource\Pages;
use App\Models\ContactMessage;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Infolists;
use Filament\Infolists\Infolist;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Filters\Filter;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Read-only Filament resource for contact form submissions stored in the database.
 */
class ContactMessageResource extends Resource
{
    protected static ?string $model = ContactMessage::class;

    protected static ?string $navigationIcon = 'heroicon-o-inbox';

    protected static ?string $navigationGroup = 'Content';

    protected static ?string $navigationLabel = 'Contact Messages';

    protected static ?int $navigationSort = 8;

    public static function getNavigationBadge(): ?string
    {
        $count = ContactMessage::query()->where('status', 'new')->count();

        return $count > 0 ? (string) $count : null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'warning';
    }

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('name')->disabled(),
            Forms\Components\TextInput::make('email')->disabled(),
            Forms\Components\TextInput::make('phone')->disabled(),
            Forms\Components\TextInput::make('company_name')->disabled(),
            Forms\Components\TextInput::make('service_interest')->disabled(),
            Forms\Components\TextInput::make('budget_range')->disabled(),
            Forms\Components\Select::make('status')->options([
                'new' => 'New',
                'read' => 'Read',
                'replied' => 'Replied',
            ])->disabled(),
            Forms\Components\Textarea::make('message')->disabled()->columnSpanFull(),
        ]);
    }

    public static function infolist(Infolist $infolist): Infolist
    {
        return $infolist->schema([
            Infolists\Components\Section::make('Contact Details')->schema([
                Infolists\Components\TextEntry::make('name'),
                Infolists\Components\TextEntry::make('email')->copyable(),
                Infolists\Components\TextEntry::make('phone'),
                Infolists\Components\TextEntry::make('company_name'),
                Infolists\Components\TextEntry::make('service_interest'),
                Infolists\Components\TextEntry::make('budget_range'),
                Infolists\Components\TextEntry::make('status')->badge()->color(fn (string $state): string => match ($state) {
                    'new' => 'warning',
                    'read' => 'info',
                    'replied' => 'success',
                    default => 'gray',
                }),
                Infolists\Components\TextEntry::make('read_at')->dateTime(),
                Infolists\Components\TextEntry::make('created_at')->dateTime(),
            ])->columns(2),
            Infolists\Components\Section::make('Message')->schema([
                Infolists\Components\TextEntry::make('message')->columnSpanFull(),
            ]),
            Infolists\Components\Section::make('Metadata')->schema([
                Infolists\Components\TextEntry::make('ip_address'),
                Infolists\Components\TextEntry::make('user_agent')->columnSpanFull(),
            ])->columns(2)->collapsed(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('email')->searchable(),
                Tables\Columns\TextColumn::make('service_interest')->toggleable(),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'new' => 'warning',
                        'read' => 'info',
                        'replied' => 'success',
                        default => 'gray',
                    })
                    ->sortable(),
                Tables\Columns\TextColumn::make('created_at')->dateTime()->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                SelectFilter::make('status')->options([
                    'new' => 'New',
                    'read' => 'Read',
                    'replied' => 'Replied',
                ]),
                Filter::make('created_at')
                    ->form([
                        Forms\Components\DatePicker::make('from')->label('From'),
                        Forms\Components\DatePicker::make('until')->label('Until'),
                    ])
                    ->query(function (Builder $query, array $data): Builder {
                        return $query
                            ->when($data['from'] ?? null, fn (Builder $q, $date) => $q->whereDate('created_at', '>=', $date))
                            ->when($data['until'] ?? null, fn (Builder $q, $date) => $q->whereDate('created_at', '<=', $date));
                    }),
            ])
            ->headerActions([
                Tables\Actions\Action::make('exportCsv')
                    ->label('Export CSV')
                    ->icon('heroicon-o-arrow-down-tray')
                    ->action(fn ($livewire) => static::exportCsv($livewire->getFilteredTableQuery())),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
                Tables\Actions\Action::make('markAsRead')
                    ->label('Mark as read')
                    ->icon('heroicon-o-check')
                    ->color('success')
                    ->visible(fn (ContactMessage $record): bool => $record->status === 'new')
                    ->requiresConfirmation()
                    ->action(function (ContactMessage $record): void {
                        $record->update([
                            'status' => 'read',
                            'read_at' => now(),
                        ]);
                    }),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\BulkAction::make('markAsRead')
                        ->label('Mark as read')
                        ->icon('heroicon-o-check')
                        ->requiresConfirmation()
                        ->action(function ($records): void {
                            $records->each(function (ContactMessage $record): void {
                                if ($record->status === 'new') {
                                    $record->update([
                                        'status' => 'read',
                                        'read_at' => now(),
                                    ]);
                                }
                            });
                        }),
                ]),
            ]);
    }

    /**
     * @param  Builder<ContactMessage>  $query
     */
    public static function exportCsv(Builder $query): StreamedResponse
    {
        $filename = 'contact-messages-'.now()->format('Y-m-d-His').'.csv';

        return Response::streamDownload(function () use ($query): void {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, [
                'id', 'name', 'email', 'phone', 'company_name',
                'service_interest', 'budget_range', 'status', 'message',
                'read_at', 'created_at',
            ]);

            $query->orderBy('id')->chunk(100, function ($messages) use ($handle): void {
                foreach ($messages as $message) {
                    fputcsv($handle, [
                        $message->id,
                        $message->name,
                        $message->email,
                        $message->phone,
                        $message->company_name,
                        $message->service_interest,
                        $message->budget_range,
                        $message->status,
                        $message->message,
                        $message->read_at?->toDateTimeString(),
                        $message->created_at?->toDateTimeString(),
                    ]);
                }
            });

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv',
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListContactMessages::route('/'),
            'view' => Pages\ViewContactMessage::route('/{record}'),
        ];
    }

    public static function canCreate(): bool
    {
        return false;
    }
}
