<?php

namespace Database\Seeders;

use App\Models\Industry;
use App\Models\Project;
use App\Models\Technology;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $ecommerce = Industry::where('slug', 'ecommerce-retail')->first();
        $healthcare = Industry::where('slug', 'healthcare')->first();
        $education = Industry::where('slug', 'education')->first();

        $projects = [
            [
                'title_en' => 'GulfMart E-Commerce Platform',
                'title_ar' => 'منصة خليج مارت للتجارة الإلكترونية',
                'slug' => 'gulfmart-ecommerce',
                'short_description_en' => 'Full-featured multi-vendor e-commerce marketplace.',
                'short_description_ar' => 'سوق إلكتروني متعدد البائعين بميزات كاملة.',
                'client_name' => 'Gulf Trading Co.',
                'industry_id' => $ecommerce?->id,
                'tech_slugs' => ['laravel', 'react', 'mysql', 'aws'],
                'is_featured' => true,
                'description_en' => $this->gulfmartDescriptionEn(),
                'description_ar' => $this->gulfmartDescriptionAr(),
            ],
            [
                'title_en' => 'MediCare Patient Portal',
                'title_ar' => 'بوابة مرضى ميديكير',
                'slug' => 'medicare-patient-portal',
                'short_description_en' => 'Healthcare patient management and appointment system.',
                'short_description_ar' => 'نظام إدارة المرضى والمواعيد الصحية.',
                'client_name' => 'MediCare Plus',
                'industry_id' => $healthcare?->id,
                'tech_slugs' => ['laravel', 'vuejs', 'postgresql'],
                'is_featured' => true,
                'description_en' => $this->medicareDescriptionEn(),
                'description_ar' => $this->medicareDescriptionAr(),
            ],
            [
                'title_en' => 'EduTech Learning Platform',
                'title_ar' => 'منصة إيدوتك التعليمية',
                'slug' => 'edutech-learning-platform',
                'short_description_en' => 'Online learning management system with video courses.',
                'short_description_ar' => 'نظام إدارة تعلم إلكتروني مع دورات فيديو.',
                'client_name' => 'EduTech Academy',
                'industry_id' => $education?->id,
                'tech_slugs' => ['nextjs', 'nodejs', 'mongodb'],
                'is_featured' => true,
                'description_en' => $this->edutechDescriptionEn(),
                'description_ar' => $this->edutechDescriptionAr(),
            ],
            [
                'title_en' => 'LogiFlow Warehouse System',
                'title_ar' => 'نظام مستودعات لوجي فلو',
                'slug' => 'logiflow-warehouse',
                'short_description_en' => 'Real-time inventory and logistics management.',
                'short_description_ar' => 'إدارة مخزون ولوجستيات في الوقت الفعلي.',
                'client_name' => 'LogiFlow Systems',
                'tech_slugs' => ['laravel', 'flutter', 'redis'],
                'is_featured' => false,
                'description_en' => $this->logiflowDescriptionEn(),
                'description_ar' => $this->logiflowDescriptionAr(),
            ],
        ];

        foreach ($projects as $index => $projectData) {
            $techSlugs = $projectData['tech_slugs'];
            unset($projectData['tech_slugs']);

            $project = Project::updateOrCreate(
                ['slug' => $projectData['slug']],
                array_merge($projectData, [
                    'is_active' => true,
                    'sort_order' => $index + 1,
                    'completed_at' => now()->subMonths(rand(1, 24)),
                ])
            );

            $techIds = Technology::whereIn('slug', $techSlugs)->pluck('id');
            $project->technologies()->sync($techIds);
        }
    }

    private function gulfmartDescriptionEn(): string
    {
        return <<<'HTML'
<p>GulfMart is a multi-vendor e-commerce marketplace built for the GCC retail market. Codex Development Team delivered a scalable platform connecting buyers, sellers, and administrators with real-time inventory and secure payments.</p>

<h3>Challenge</h3>
<p>The client needed a marketplace supporting Arabic/English, multiple payment gateways, vendor dashboards, and commission-based settlements — beyond what generic SaaS storefronts could offer.</p>

<h3>Solution</h3>
<ul>
<li>Laravel backend with REST API and admin panel</li>
<li>React storefront with responsive RTL/LTR layouts</li>
<li>Vendor onboarding, product catalog, and order workflows</li>
<li>AWS hosting with CDN for Gulf region performance</li>
</ul>

<h3>Results</h3>
<ul>
<li><strong>40% faster</strong> page load after optimization</li>
<li><strong>500+ vendors</strong> onboarded in first 6 months</li>
<li>Unified Arabic/English experience for KSA and Kuwait users</li>
</ul>

<p>Need a similar platform? Explore our <a href="/services/ecommerce-development">e-commerce development</a> services or <a href="/#contact">contact Codex</a>.</p>
HTML;
    }

    private function gulfmartDescriptionAr(): string
    {
        return <<<'HTML'
<p>GulfMart سوق إلكتروني multi-vendor لل retail في الخليج. بنى فريق كودكس منصة قابلة للتوسع تربط المشترين والبائعين والإدارة.</p>

<h3>التحدي</h3>
<p>العميل احتاج marketplace يدعم عربي/إنجليزي، بوابات دفع متعددة، لوحات بائعين، وتسويات عمولة.</p>

<h3>الحل</h3>
<ul>
<li>Laravel backend مع REST API</li>
<li>React storefront مع RTL/LTR</li>
<li>AWS hosting للأداء في الخليج</li>
</ul>

<h3>النتائج</h3>
<ul>
<li><strong>40% أسرع</strong> في تحميل الصفحات</li>
<li><strong>500+ بائع</strong> في 6 أشهر</li>
</ul>

<p><a href="/services/ecommerce-development">تطوير e-commerce</a> · <a href="/#contact">تواصل مع كودكس</a>.</p>
HTML;
    }

    private function medicareDescriptionEn(): string
    {
        return <<<'HTML'
<p>MediCare Patient Portal streamlines appointments, medical records access, and doctor-patient communication for a regional healthcare provider.</p>

<h3>Key features</h3>
<ul>
<li>Online appointment booking with SMS reminders</li>
<li>Secure patient records (HIPAA-aligned practices)</li>
<li>Doctor schedules and clinic management</li>
<li>Bilingual patient interface (EN/AR)</li>
</ul>

<h3>Tech stack</h3>
<p>Laravel API, Vue.js frontend, PostgreSQL, deployed on secure cloud infrastructure.</p>

<p><a href="/services/web-applications">Web applications</a> · <a href="/#contact">Discuss your healthcare project</a>.</p>
HTML;
    }

    private function medicareDescriptionAr(): string
    {
        return <<<'HTML'
<p>بوابة MediCare تبسط المواعيد والسجلات الطبية والتواصل بين الطبيب والمريض.</p>

<h3>ميزات رئيسية</h3>
<ul>
<li>حجز مواعيد online مع SMS</li>
<li>سجلات مرضى آمنة</li>
<li>واجهة ثنائية اللغة</li>
</ul>

<p><a href="/services/web-applications">تطبيقات الويب</a> · <a href="/#contact">ناقش مشروعك الصحي</a>.</p>
HTML;
    }

    private function edutechDescriptionEn(): string
    {
        return <<<'HTML'
<p>EduTech Learning Platform is an LMS with video courses, quizzes, certificates, and instructor dashboards for an education academy in Egypt.</p>

<h3>Highlights</h3>
<ul>
<li>Course catalog with progress tracking</li>
<li>Video streaming and downloadable resources</li>
<li>Student and instructor portals</li>
<li>Payment integration for course enrollment</li>
</ul>

<h3>Stack</h3>
<p>Next.js frontend, Node.js API, MongoDB for flexible content structures.</p>

<p><a href="/services/web-applications">Web applications</a> · <a href="/#contact">Build your LMS with Codex</a>.</p>
HTML;
    }

    private function edutechDescriptionAr(): string
    {
        return <<<'HTML'
<p>منصة EduTech LMS مع دورات فيديو واختبارات وشهادات ولوحات مدربين لأكademy تعليمية في مصر.</p>

<h3>أبرز الميزات</h3>
<ul>
<li>كتalog دورات مع تتبع التقدم</li>
<li>بث فيديو وموارد</li>
<li>بوابات طلاب ومدربين</li>
</ul>

<p><a href="/#contact">ابنِ LMS مع كودكس</a>.</p>
HTML;
    }

    private function logiflowDescriptionEn(): string
    {
        return <<<'HTML'
<p>LogiFlow Warehouse System provides real-time inventory tracking, pick-pack-ship workflows, and driver mobile apps for a logistics company.</p>

<h3>Features</h3>
<ul>
<li>Barcode scanning via Flutter mobile app</li>
<li>Warehouse zones and stock alerts</li>
<li>Integration with shipping carriers</li>
<li>Redis-backed job queues for high throughput</li>
</ul>

<p><a href="/services/flutter-apps">Flutter apps</a> · <a href="/services/erp-systems">ERP systems</a> · <a href="/#contact">Contact Codex</a>.</p>
HTML;
    }

    private function logiflowDescriptionAr(): string
    {
        return <<<'HTML'
<p>نظام LogiFlow لتتبع المخزون في الوقت الفعلي وسير pick-pack-ship وتطبيقات جوال للسائقين.</p>

<h3>الميزات</h3>
<ul>
<li>مسح barcode عبر Flutter</li>
<li>تنبيهات مخزون</li>
<li>تكامل شركات الشحن</li>
</ul>

<p><a href="/services/flutter-apps">Flutter</a> · <a href="/#contact">تواصل مع كودكس</a>.</p>
HTML;
    }
}
