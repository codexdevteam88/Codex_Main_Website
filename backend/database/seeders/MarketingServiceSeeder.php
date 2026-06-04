<?php

namespace Database\Seeders;

use App\Models\MarketingService;
use Illuminate\Database\Seeder;

class MarketingServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = require database_path('seeders/data/marketing_services.php');

        foreach ($services as $index => $service) {
            MarketingService::updateOrCreate(
                ['title_en' => $service['title_en']],
                array_merge($service, [
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }
    }
}
