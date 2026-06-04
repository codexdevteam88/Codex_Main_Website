<?php

namespace Database\Seeders;

use App\Models\ThemeSetting;
use Illuminate\Database\Seeder;

class ThemeSettingSeeder extends Seeder
{
    public function run(): void
    {
        ThemeSetting::updateOrCreate(
            ['id' => 1],
            [
                'primary_color' => '#43C1B6',
                'dark_navy' => '#123A5A',
                'deep_navy' => '#071827',
                'cream' => '#F8F3E7',
                'font_family_en' => 'Inter, sans-serif',
                'font_family_ar' => 'Cairo, sans-serif',
                'additional_colors' => [
                    'white' => '#FFFFFF',
                    'text_primary' => '#071827',
                    'text_secondary' => '#123A5A',
                    'accent_hover' => '#3AB0A6',
                ],
            ]
        );
    }
}
