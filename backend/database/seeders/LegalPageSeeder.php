<?php

namespace Database\Seeders;

use App\Models\LegalPage;
use Illuminate\Database\Seeder;

class LegalPageSeeder extends Seeder
{
    public function run(): void
    {
        LegalPage::updateOrCreate(
            ['slug' => LegalPage::SLUG_PRIVACY],
            [
                'title_en' => 'Privacy Policy',
                'title_ar' => 'سياسة الخصوصية',
                'content_en' => <<<'HTML'
<h2>Introduction</h2>
<p>Codex Development Team ("Codex", "we", "us", or "our") respects your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>

<h2>Information We Collect</h2>
<p>We may collect personal information that you voluntarily provide when you contact us, request a quote, subscribe to updates, or engage our software development services. This may include your name, email address, phone number, company name, and project details.</p>

<h2>How We Use Your Information</h2>
<ul>
<li>To respond to inquiries and provide customer support</li>
<li>To deliver software development, consulting, and related services</li>
<li>To improve our website, products, and user experience</li>
<li>To send service-related communications when permitted</li>
<li>To comply with legal obligations</li>
</ul>

<h2>Data Sharing</h2>
<p>We do not sell your personal information. We may share data with trusted service providers who assist us in operating our business, subject to confidentiality obligations, or when required by law.</p>

<h2>Data Security</h2>
<p>We implement appropriate technical and organizational measures to protect your information. However, no method of transmission over the Internet is completely secure.</p>

<h2>Your Rights</h2>
<p>Depending on your location, you may have rights to access, correct, delete, or restrict processing of your personal data. Contact us at sales@codexdevteam.com to exercise these rights.</p>

<h2>Contact Us</h2>
<p>If you have questions about this Privacy Policy, contact Codex Development Team at sales@codexdevteam.com.</p>
HTML,
                'content_ar' => <<<'HTML'
<h2>المقدمة</h2>
<p>يحترم فريق كودكس للتطوير ("كودكس"، "نحن") خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمع معلوماتك واستخدامها والإفصاح عنها وحمايتها عند زيارة موقعنا أو استخدام خدماتنا.</p>

<h2>المعلومات التي نجمعها</h2>
<p>قد نجمع معلومات شخصية تقدمها طوعاً عند التواصل معنا أو طلب عرض سعر أو الاشتراك في التحديثات أو استخدام خدمات تطوير البرمجيات. قد تشمل هذه الاسم والبريد الإلكتروني ورقم الهاتف واسم الشركة وتفاصيل المشروع.</p>

<h2>كيف نستخدم معلوماتك</h2>
<ul>
<li>للرد على الاستفسارات وتقديم دعم العملاء</li>
<li>لتقديم خدمات تطوير البرمجيات والاستشارات</li>
<li>لتحسين موقعنا ومنتجاتنا وتجربة المستخدم</li>
<li>لإرسال اتصالات متعلقة بالخدمة عند السماح بذلك</li>
<li>للامتثال للالتزامات القانونية</li>
</ul>

<h2>مشاركة البيانات</h2>
<p>لا نبيع معلوماتك الشخصية. قد نشارك البيانات مع مزودي خدمات موثوقين يساعدوننا في تشغيل أعمالنا، وفقاً لالتزامات السرية، أو عندما يقتضي القانون ذلك.</p>

<h2>أمن البيانات</h2>
<p>نطبق تدابير تقنية وتنظيمية مناسبة لحماية معلوماتك. ومع ذلك، لا توجد طريقة نقل عبر الإنترنت آمنة بالكامل.</p>

<h2>حقوقك</h2>
<p>اعتماداً على موقعك، قد يكون لك الحق في الوصول إلى بياناتك الشخصية أو تصحيحها أو حذفها أو تقييد معالجتها. تواصل معنا على sales@codexdevteam.com.</p>

<h2>تواصل معنا</h2>
<p>لأي أسئلة حول سياسة الخصوصية، تواصل مع فريق كودكس للتطوير على sales@codexdevteam.com.</p>
HTML,
                'is_active' => true,
            ]
        );

        LegalPage::updateOrCreate(
            ['slug' => LegalPage::SLUG_TERMS],
            [
                'title_en' => 'Terms of Service',
                'title_ar' => 'شروط الخدمة',
                'content_en' => <<<'HTML'
<h2>Agreement to Terms</h2>
<p>By accessing the Codex Development Team website or engaging our services, you agree to these Terms of Service. If you do not agree, please do not use our website or services.</p>

<h2>Services</h2>
<p>Codex provides custom software development, web and mobile applications, ERP solutions, e-commerce platforms, and digital marketing services. Specific deliverables, timelines, and fees are defined in individual project agreements or statements of work.</p>

<h2>Client Responsibilities</h2>
<p>Clients agree to provide timely feedback, required materials, and accurate project information. Delays in client input may affect delivery schedules.</p>

<h2>Intellectual Property</h2>
<p>Unless otherwise agreed in writing, ownership of custom deliverables transfers to the client upon full payment. Codex retains rights to pre-existing tools, frameworks, and general know-how.</p>

<h2>Payment Terms</h2>
<p>Payment schedules are specified in project contracts. Late payments may pause work or incur additional fees as outlined in the agreement.</p>

<h2>Limitation of Liability</h2>
<p>To the maximum extent permitted by law, Codex shall not be liable for indirect, incidental, or consequential damages arising from use of our website or services.</p>

<h2>Governing Law</h2>
<p>These terms are governed by applicable laws in Egypt unless otherwise specified in a signed agreement.</p>

<h2>Contact</h2>
<p>For questions about these Terms of Service, contact sales@codexdevteam.com.</p>
HTML,
                'content_ar' => <<<'HTML'
<h2>الموافقة على الشروط</h2>
<p>باستخدامك موقع فريق كودكس للتطوير أو خدماتنا، فإنك توافق على شروط الخدمة هذه. إذا لم توافق، يرجى عدم استخدام موقعنا أو خدماتنا.</p>

<h2>الخدمات</h2>
<p>يقدم كودكس تطوير برمجيات مخصصة وتطبيقات ويب وموبايل وحلول ERP ومنصات تجارة إلكترونية وخدمات تسويق رقمي. يتم تحديد المخرجات والجداول الزمنية والرسوم في اتفاقيات المشروع أو أوامر العمل.</p>

<h2>مسؤوليات العميل</h2>
<p>يلتزم العميل بتقديم ملاحظات في الوقت المناسب والمواد المطلوبة ومعلومات دقيقة عن المشروع. قد تؤثر التأخيرات في مدخلات العميل على جداول التسليم.</p>

<h2>الملكية الفكرية</h2>
<p>ما لم يُتفق على خلاف ذلك كتابياً، تنتقل ملكية المخرجات المخصصة إلى العميل بعد السداد الكامل. يحتفظ كودكس بحقوق الأدوات والأطر المعرفية المسبقة.</p>

<h2>شروط الدفع</h2>
<p>يتم تحديد جداول الدفع في عقود المشروع. قد يؤدي التأخر في الدفع إلى إيقاف العمل أو رسوم إضافية وفقاً للاتفاق.</p>

<h2>حدود المسؤولية</h2>
<p>إلى أقصى حد يسمح به القانون، لا يتحمل كودكس المسؤولية عن الأضرار غير المباشرة أو العرضية أو التبعية الناشئة عن استخدام موقعنا أو خدماتنا.</p>

<h2>القانون الحاكم</h2>
<p>تخضع هذه الشروط للقوانين المعمول بها في مصر ما لم ينص اتفاق موقع على خلاف ذلك.</p>

<h2>التواصل</h2>
<p>لأي أسئلة حول شروط الخدمة، تواصل على sales@codexdevteam.com.</p>
HTML,
                'is_active' => true,
            ]
        );
    }
}
