<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            SiteSettingSeeder::class,
            ThemeSettingSeeder::class,
            SeoSettingSeeder::class,
            SectionSeeder::class,
            ServiceSeeder::class,
            TechnologySeeder::class,
            IndustrySeeder::class,
            ProcessStepSeeder::class,
            WhyChooseItemSeeder::class,
            MarketingServiceSeeder::class,
            FaqSeeder::class,
            SocialLinkSeeder::class,
            ClientSeeder::class,
            ProjectSeeder::class,
            LegalPageSeeder::class,
    BlogSettingSeeder::class,
            PostSeeder::class,
        ]);
    }
}
