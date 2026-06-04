<?php

namespace Database\Seeders;

use App\Models\Industry;
use Illuminate\Database\Seeder;

class IndustrySeeder extends Seeder
{
    public function run(): void
    {
        $industries = require database_path('seeders/data/industries.php');

        foreach ($industries as $index => $industry) {
            Industry::updateOrCreate(
                ['slug' => $industry['slug']],
                array_merge($industry, [
                    'description_en' => "Custom software solutions tailored for the {$industry['name_en']} sector.",
                    'description_ar' => "حلول برمجية مخصصة مصممة لقطاع {$industry['name_ar']}.",
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }
    }
}
