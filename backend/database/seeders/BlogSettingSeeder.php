<?php

namespace Database\Seeders;

use App\Models\BlogSetting;
use Illuminate\Database\Seeder;

class BlogSettingSeeder extends Seeder
{
    public function run(): void
    {
        BlogSetting::updateOrCreate(
            ['id' => 1],
            [
                'page_badge_en' => 'Insights',
                'page_badge_ar' => 'مقالات',
                'page_title_en' => 'Codex Blog',
                'page_title_ar' => 'مدونة كودكس',
                'page_subtitle_en' => 'Software development insights for Egypt, GCC & global businesses',
                'page_subtitle_ar' => 'مقالات تطوير برمجيات للشركات في مصر والخليج والعالم',
                'page_description_en' => 'Expert articles on custom software, web & mobile apps, ERP, Odoo, and digital growth — written by Codex Development Team.',
                'page_description_ar' => 'مقالات متخصصة في البرمجيات المخصصة وتطبيقات الويب والجوال وERP وOdoo والنمو الرقمي — من فريق كودكس للتطوير.',
                'meta_title_en' => 'Blog | Software Development Insights | Codex Development Team',
                'meta_title_ar' => 'المدونة | مقالات تطوير برمجيات | فريق كودكس',
                'meta_description_en' => 'Read the latest articles on custom software, Laravel, mobile apps, Odoo ERP, and digital marketing from Codex Development Team in Alexandria, Egypt.',
                'meta_description_ar' => 'اقرأ أحدث المقالات عن البرمجيات المخصصة وLaravel وتطبيقات الجوال وOdoo ERP من فريق كودكس في الإسكندرية.',
                'meta_keywords_en' => 'software development blog, web development articles, mobile apps Egypt, Odoo ERP blog, Codex Development Team',
                'meta_keywords_ar' => 'مدونة تطوير برمجيات, مقالات تطوير مواقع, تطبيقات جوال مصر, مدونة Odoo, كودكس',
                'show_in_header' => true,
                'is_active' => true,
            ]
        );
    }
}
