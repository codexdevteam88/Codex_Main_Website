<?php

namespace Database\Seeders;

use App\Models\Section;
use Illuminate\Database\Seeder;

class SectionSeeder extends Seeder
{
    public function run(): void
    {
        $sections = [
            ['key' => 'hero', 'label_en' => 'Home', 'label_ar' => 'الرئيسية', 'sort_order' => 1, 'show_in_nav' => true],
            ['key' => 'about', 'label_en' => 'About', 'label_ar' => 'من نحن', 'sort_order' => 2, 'show_in_nav' => true],
            ['key' => 'services', 'label_en' => 'Services', 'label_ar' => 'الخدمات', 'sort_order' => 3, 'show_in_nav' => true],
            ['key' => 'technologies', 'label_en' => 'Technologies', 'label_ar' => 'التقنيات', 'sort_order' => 4, 'show_in_nav' => true],
            ['key' => 'industries', 'label_en' => 'Industries', 'label_ar' => 'القطاعات', 'sort_order' => 5, 'show_in_nav' => false],
            ['key' => 'projects', 'label_en' => 'Portfolio', 'label_ar' => 'الأعمال', 'sort_order' => 6, 'show_in_nav' => true],
            ['key' => 'clients', 'label_en' => 'Clients', 'label_ar' => 'العملاء', 'sort_order' => 7, 'show_in_nav' => true],
            ['key' => 'process', 'label_en' => 'Process', 'label_ar' => 'العملية', 'sort_order' => 8, 'show_in_nav' => false],
            ['key' => 'why-choose-us', 'label_en' => 'Why Us', 'label_ar' => 'لماذا نحن', 'sort_order' => 9, 'show_in_nav' => false],
            ['key' => 'marketing', 'label_en' => 'Marketing', 'label_ar' => 'التسويق', 'sort_order' => 10, 'show_in_nav' => false],
            ['key' => 'faqs', 'label_en' => 'FAQ', 'label_ar' => 'الأسئلة الشائعة', 'sort_order' => 11, 'show_in_nav' => false],
            ['key' => 'contact', 'label_en' => 'Contact', 'label_ar' => 'تواصل معنا', 'sort_order' => 12, 'show_in_nav' => true],
        ];

        foreach ($sections as $section) {
            Section::updateOrCreate(
                ['key' => $section['key']],
                array_merge(['is_active' => true], $section)
            );
        }
    }
}
