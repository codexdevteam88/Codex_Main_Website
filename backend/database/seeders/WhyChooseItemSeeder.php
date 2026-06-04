<?php

namespace Database\Seeders;

use App\Models\WhyChooseItem;
use Illuminate\Database\Seeder;

class WhyChooseItemSeeder extends Seeder
{
    public function run(): void
    {
        $items = require database_path('seeders/data/why_choose_items.php');

        foreach ($items as $index => $item) {
            WhyChooseItem::updateOrCreate(
                ['title_en' => $item['title_en']],
                array_merge($item, [
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }
    }
}
