<?php

namespace Database\Seeders;

use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        $clients = [
            ['name_en' => 'Gulf Trading Co.', 'name_ar' => 'شركة الخليج للتجارة'],
            ['name_en' => 'MediCare Plus', 'name_ar' => 'ميديكير بلس'],
            ['name_en' => 'EduTech Academy', 'name_ar' => 'أكاديمية إيدوتك'],
            ['name_en' => 'LogiFlow Systems', 'name_ar' => 'أنظمة لوجي فلو'],
            ['name_en' => 'RetailMax', 'name_ar' => 'ريتيل ماكس'],
            ['name_en' => 'FinanceHub', 'name_ar' => 'فاينانس هب'],
        ];

        foreach ($clients as $index => $client) {
            Client::updateOrCreate(
                ['name_en' => $client['name_en']],
                array_merge($client, [
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }
    }
}
