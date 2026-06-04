<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\ContactMessageResource;
use App\Models\ContactMessage;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

/**
 * Dashboard stat for unread (new) contact form messages.
 */
class UnreadContactMessagesStat extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $count = ContactMessage::query()->where('status', 'new')->count();

        return [
            Stat::make('Unread contact messages', (string) $count)
                ->description('Messages awaiting review')
                ->descriptionIcon('heroicon-o-inbox')
                ->color($count > 0 ? 'warning' : 'success')
                ->url(ContactMessageResource::getUrl('index')),
        ];
    }
}
