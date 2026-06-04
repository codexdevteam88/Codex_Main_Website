<?php

namespace Database\Seeders;

use App\Models\SocialLink;
use Illuminate\Database\Seeder;

class SocialLinkSeeder extends Seeder
{
    public function run(): void
    {
        $links = [
            ['platform' => 'linkedin', 'url' => 'https://linkedin.com/company/codexdevteam', 'icon' => 'linkedin', 'sort_order' => 1],
            ['platform' => 'facebook', 'url' => 'https://facebook.com/codexdevteam', 'icon' => 'facebook', 'sort_order' => 2],
            ['platform' => 'instagram', 'url' => 'https://instagram.com/codexdevteam', 'icon' => 'instagram', 'sort_order' => 3],
            ['platform' => 'github', 'url' => 'https://github.com/codexdevteam', 'icon' => 'github', 'sort_order' => 4],
            ['platform' => 'whatsapp', 'url' => 'https://wa.me/96550671419', 'icon' => 'whatsapp', 'sort_order' => 5],
        ];

        foreach ($links as $link) {
            SocialLink::updateOrCreate(
                ['platform' => $link['platform']],
                array_merge($link, ['is_active' => true])
            );
        }
    }
}
