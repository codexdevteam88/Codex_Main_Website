<?php

namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        $posts = array_merge(
            $this->corePosts(),
            require database_path('seeders/data/posts-seo.php'),
        );

        foreach ($posts as $post) {
            $daysAgo = $post['days_ago'] ?? 14;
            unset($post['days_ago']);

            Post::updateOrCreate(
                ['slug' => $post['slug']],
                array_merge($post, [
                    'author_name' => $post['author_name'] ?? 'Codex Development Team',
                    'published_at' => $post['published_at'] ?? now()->subDays($daysAgo),
                    'is_active' => $post['is_active'] ?? true,
                ])
            );
        }
    }

    /**
     * Original launch posts kept for backward compatibility.
     */
    private function corePosts(): array
    {
        return [
            [
                'slug' => 'why-custom-software-beats-off-the-shelf-solutions',
                'title_en' => 'Why Custom Software Beats Off-the-Shelf Solutions',
                'title_ar' => 'لماذا البرمجيات المخصصة أفضل من الحلول الجاهزة',
                'excerpt_en' => 'Discover how tailored software helps businesses in Egypt and the GCC scale faster with workflows that match how they actually operate.',
                'excerpt_ar' => 'اكتشف كيف تساعد البرمجيات المخصصة الشركات في مصر والخليج على التوسع بسرعة من خلال سير عمل يناسب طريقة عملها الفعلية.',
                'content_en' => <<<'HTML'
<p>Many growing businesses start with generic software tools. At first, spreadsheets and off-the-shelf platforms seem sufficient. As operations expand across Egypt and GCC markets, limitations appear: manual workarounds, disconnected systems, and features you pay for but never use.</p>

<p>Custom software development addresses these gaps by designing systems around your business logic—not the other way around. At Codex Development Team, we build solutions that integrate sales, operations, inventory, and customer data into a single reliable platform.</p>

<h3>Key advantages of custom software</h3>
<ul>
<li><strong>Exact fit:</strong> Features match your processes, approval flows, and reporting needs.</li>
<li><strong>Scalability:</strong> Architecture grows with your user base and transaction volume.</li>
<li><strong>Integration:</strong> Connect ERP, e-commerce, payment gateways, and third-party APIs seamlessly.</li>
<li><strong>Competitive edge:</strong> Unique workflows become a business asset competitors cannot copy easily.</li>
</ul>

<p>The right time to invest in custom software is when inefficiency costs more than development. If your team spends hours reconciling data or adapting processes to rigid tools, a tailored solution typically delivers measurable ROI within the first year.</p>

<p>Ready to explore a custom build? <a href="/#contact">Contact Codex Development Team</a> for a free consultation or explore our <a href="/services/custom-software-development">custom software services</a>.</p>
HTML,
                'content_ar' => <<<'HTML'
<p>تبدأ كثير من الشركات النامية بأدوات برمجية عامة. في البداية، تبدو جداول البيانات والمنصات الجاهزة كافية. مع توسع العمليات في مصر وأسواق الخليج، تظهر القيود: حلول يدوية وأنظمة منفصلة وميزات تدفع مقابلها دون استخدامها.</p>

<p>يعالج تطوير البرمجيات المخصصة هذه الفجوات عبر تصميم أنظمة حول منطق عملك—وليس العكس. في فريق كودكس للتطوير، نبني حلولاً تدمج المبيعات والعمليات والمخزون وبيانات العملاء في منصة موثوقة واحدة.</p>

<h3>أهم مزايا البرمجيات المخصصة</h3>
<ul>
<li><strong>ملاءمة دقيقة:</strong> الميزات تتوافق مع عملياتك وتدفقات الموافقة ومتطلبات التقارير.</li>
<li><strong>قابلية التوسع:</strong> البنية تنمو مع قاعدة المستخدمين وحجم المعاملات.</li>
<li><strong>التكامل:</strong> ربط ERP والتجارة الإلكترونية وبوابات الدفع وواجهات API بسلاسة.</li>
<li><strong>ميزة تنافسية:</strong> سير العمل الفريد يصبح أصلاً تجارياً يصعب على المنافسين نسخه.</li>
</ul>

<p>مستعد لاستكشاف مشروع مخصص؟ <a href="/#contact">تواصل مع فريق كودكس</a> أو استكشف <a href="/services/custom-software-development">خدماتنا</a>.</p>
HTML,
                'days_ago' => 14,
                'sort_order' => 1,
                'meta_title_en' => 'Why Custom Software Beats Off-the-Shelf | Codex Development Team',
                'meta_title_ar' => 'لماذا البرمجيات المخصصة أفضل | فريق كودكس للتطوير',
                'meta_description_en' => 'Learn why businesses in Egypt and the GCC choose custom software for scalability, integration, and long-term growth.',
                'meta_description_ar' => 'تعرف لماذا تختار الشركات في مصر والخليج البرمجيات المخصصة للتوسع والتكامل والنمو طويل الأمد.',
            ],
            [
                'slug' => 'building-scalable-web-applications-with-laravel-and-react',
                'title_en' => 'Building Scalable Web Applications with Laravel and React',
                'title_ar' => 'بناء تطبيقات ويب قابلة للتوسع باستخدام Laravel و React',
                'excerpt_en' => 'A practical overview of how Codex combines Laravel backends with React frontends to deliver secure, maintainable products.',
                'excerpt_ar' => 'نظرة عملية على كيفية دمج كودكس بين Laravel في الخلفية و React في الواجهة لتقديم منتجات آمنة وقابلة للصيانة.',
                'content_en' => <<<'HTML'
<p>Modern web applications require a balance of speed, security, and maintainability. At Codex Development Team, we frequently pair Laravel for backend APIs with React for interactive user interfaces—a stack proven across enterprise dashboards, SaaS platforms, and customer portals.</p>

<h3>Why Laravel for the backend</h3>
<p>Laravel provides robust authentication, queue management, database migrations, and a mature ecosystem. For businesses serving Egypt and GCC clients, it supports multi-language content, role-based access, and integration with payment and messaging providers.</p>

<h3>Why React for the frontend</h3>
<p>React enables component-driven UIs that remain responsive as features grow. Combined with a REST or JSON API from Laravel, teams can iterate on the frontend independently while preserving stable backend contracts.</p>

<p>Whether you need an internal operations portal or a customer-facing product, this architecture scales from MVP to enterprise workloads. <a href="/services/laravel-development">Laravel development</a> · <a href="/#contact">Contact Codex</a>.</p>
HTML,
                'content_ar' => <<<'HTML'
<p>تتطلب تطبيقات الويب الحديثة توازناً بين السرعة والأمان وقابلية الصيانة. في فريق كودكس للتطوير، ندمج غالباً Laravel مع React—مكدس مثبت في لوحات المؤسسات ومنصات SaaS.</p>

<p>سواء كنت تحتاج بوابة عمليات أو منتجاً للعملاء، هذه البنية تتوسع من MVP إلى enterprise. <a href="/services/laravel-development">Laravel</a> · <a href="/#contact">تواصل مع كودكس</a>.</p>
HTML,
                'days_ago' => 7,
                'sort_order' => 2,
                'meta_title_en' => 'Scalable Web Apps with Laravel and React | Codex',
                'meta_title_ar' => 'تطبيقات ويب قابلة للتوسع | فريق كودكس',
                'meta_description_en' => 'How Codex Development Team builds secure, scalable web applications using Laravel and React.',
                'meta_description_ar' => 'كيف يبني فريق كودكس تطبيقات ويب آمنة وقابلة للتوسع باستخدام Laravel و React.',
            ],
        ];
    }
}
