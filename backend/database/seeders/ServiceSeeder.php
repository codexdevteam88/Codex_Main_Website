<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = require database_path('seeders/data/services.php');

        foreach ($services as $index => $service) {
            $titleEn = $service['title_en'];
            $titleAr = $service['title_ar'];
            $shortEn = $service['short_description_en'] ?? '';
            $shortAr = $service['short_description_ar'] ?? '';

            Service::updateOrCreate(
                ['slug' => $service['slug']],
                array_merge($service, [
                    'description_en' => $this->buildDescriptionEn($titleEn, $shortEn),
                    'description_ar' => $this->buildDescriptionAr($titleAr, $shortAr),
                    'is_featured' => $service['is_featured'] ?? ($index < 5),
                    'is_active' => true,
                    'sort_order' => $index + 1,
                ])
            );
        }
    }

    private function buildDescriptionEn(string $title, string $short): string
    {
        return <<<HTML
<p>Looking for professional <strong>{$title}</strong>? Codex Development Team delivers enterprise-grade solutions for businesses in Egypt, the GCC, and international markets. {$short}</p>

<h3>Why businesses choose Codex</h3>
<ul>
<li><strong>Expert delivery:</strong> Dedicated project managers, clear milestones, and transparent communication from discovery to launch.</li>
<li><strong>Modern stack:</strong> Laravel, React, Next.js, Flutter, Node.js, Python, Odoo ERP, AWS, and Docker.</li>
<li><strong>Bilingual teams:</strong> Arabic and English support for MENA and global clients.</li>
<li><strong>Long-term partnership:</strong> Post-launch maintenance, scaling, and integration with your existing systems.</li>
</ul>

<h3>Our {$title} process</h3>
<ol>
<li><strong>Discovery call</strong> — understand goals, users, and technical constraints.</li>
<li><strong>Proposal &amp; roadmap</strong> — fixed scope or agile sprints with clear deliverables.</li>
<li><strong>Design &amp; development</strong> — iterative builds with QA at every stage.</li>
<li><strong>Launch &amp; support</strong> — deployment, training, and ongoing optimization.</li>
</ol>

<p>Whether you are a startup in Alexandria, an SME in Cairo, or an enterprise in Kuwait, Saudi Arabia, or the UAE — we tailor {$title} to your budget and timeline.</p>

<p><strong>Get a free quote today.</strong> Contact Codex via our website form or WhatsApp. We typically respond within 24 hours.</p>
HTML;
    }

    private function buildDescriptionAr(string $title, string $short): string
    {
        return <<<HTML
<p>هل تبحث عن <strong>{$title}</strong> احترافي؟ يقدّم فريق كودكس للتطوير حلولاً بمستوى المؤسسات للشركات في مصر والخليج والأسواق العالمية. {$short}</p>

<h3>لماذا تختار الشركات كودكس</h3>
<ul>
<li><strong>تنفيذ خبير:</strong> مديرو مشروع مخصصون، مراحل واضحة، وتواصل شفاف من الاكتشاف حتى الإطلاق.</li>
<li><strong>تقنيات حديثة:</strong> Laravel و React و Next.js و Flutter و Node.js و Python و Odoo ERP و AWS و Docker.</li>
<li><strong>فرق ثنائية اللغة:</strong> دعم عربي وإنجليزي لعملاء المنطقة والعالم.</li>
<li><strong>شراكة طويلة الأمد:</strong> صيانة ما بعد الإطلاق، التوسع، والتكامل مع أنظمتك الحالية.</li>
</ul>

<h3>منهجيتنا في {$title}</h3>
<ol>
<li><strong>جلسة اكتشاف</strong> — فهم الأهداف والمستخدمين والقيود التقنية.</li>
<li><strong>عرض وخطة</strong> — نطاق ثابت أو سprints رشيقة مع مخرجات واضحة.</li>
<li><strong>تصميم وتطوير</strong> — بناء تكراري مع ضمان جودة في كل مرحلة.</li>
<li><strong>إطلاق ودعم</strong> — نشر، تدريب، وتحسين مستمر.</li>
</ol>

<p>سواء كنت شركة ناشئة في الإسكندرية، أو SME في القاهرة، أو مؤسسة في الكويت أو السعودية أو الإمارات — نُخصّص {$title} وفق ميزانيتك وجدولك الزمني.</p>

<p><strong>احصل على عرض سعر مجاني اليوم.</strong> تواصل مع كودكس عبر نموذج الموقع أو واتساب. نرد عادةً خلال 24 ساعة.</p>
HTML;
    }
}
