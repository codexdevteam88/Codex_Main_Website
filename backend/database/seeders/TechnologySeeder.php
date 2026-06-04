<?php

namespace Database\Seeders;

use App\Models\Technology;
use Illuminate\Database\Seeder;

class TechnologySeeder extends Seeder
{
    public function run(): void
    {
        $technologies = require database_path('seeders/data/technologies.php');

        foreach ($technologies as $index => $tech) {
            Technology::updateOrCreate(
                ['slug' => $tech['slug']],
                array_merge($tech, [
                    'description_en' => "Expert {$tech['name_en']} development and integration services.",
                    'description_ar' => "خدمات تطوير ودمج {$tech['name_ar']} احترافية.",
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }
    }
}
