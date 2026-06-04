<?php



namespace Database\Seeders;



use App\Models\SiteSetting;

use Illuminate\Database\Seeder;



class SiteSettingSeeder extends Seeder

{

    public function run(): void

    {

        SiteSetting::updateOrCreate(

            ['id' => 1],

            [

                'company_name_en' => 'Codex Development Team',

                'company_name_ar' => 'فريق كودكس للتطوير',

                'internal_name_en' => 'Codex Software Solutions',

                'internal_name_ar' => 'كودكس لحلول البرمجيات',

                'tagline_en' => 'Think Code, Think Codex',

                'tagline_ar' => 'فكر في الكود، فكر في كودكس',

                'location_en' => 'Alexandria, Egypt',

                'location_ar' => 'الإسكندرية، مصر',

                'whatsapp' => '+96550671419',

                'email' => 'sales@codexdevteam.com',

                'phone' => '+96550671419',

                'website_url' => 'https://codexdevteam.com',

                'store_contact_messages' => true,

                'hero_content' => [

                    'title' => [

                        'en' => 'We Build Digital Products That Help Businesses Grow',

                        'ar' => 'نطوّر منتجات رقمية تساعد أعمالك على النمو',

                    ],

                    'subtitle' => [

                        'en' => 'Custom Software, Websites, Mobile Apps, ERP, E-Commerce & Digital Marketing Solutions',

                        'ar' => 'برمجيات مخصصة، مواقع إلكترونية، تطبيقات موبايل، أنظمة ERP، متاجر إلكترونية وحلول تسويق رقمي',

                    ],

                    'tagline' => [

                        'en' => 'Think Code, Think Codex',

                        'ar' => 'فكر في الكود، فكر في كودكس',

                    ],

                    'description' => [

                        'en' => 'Codex Development Team helps businesses in Egypt and the GCC turn ideas into scalable digital products using modern technologies, clean design, and reliable engineering.',

                        'ar' => 'يساعد فريق كودكس للتطوير الشركات في مصر والخليج على تحويل الأفكار إلى منتجات رقمية قابلة للتوسع باستخدام تقنيات حديثة، تصميم احترافي، وهندسة برمجية موثوقة.',

                    ],

                    'cta_primary' => [
                        'en' => 'Get Free Quote',
                        'ar' => 'احصل على عرض سعر مجاني',
                    ],

                    'cta_primary_url' => '#contact',

                    'cta_secondary' => [

                        'en' => 'WhatsApp Us',

                        'ar' => 'تواصل عبر واتساب',

                    ],

                    'cta_secondary_url' => 'https://wa.me/96550671419',

                    'image' => null,

                ],

                'about_content' => [

                    'badge' => ['en' => 'About Us', 'ar' => 'من نحن'],

                    'heading' => [

                        'en' => 'About Codex Development Team',

                        'ar' => 'عن فريق كودكس للتطوير',

                    ],

                    'description' => [

                        'en' => 'Codex Software Solutions is a software development company serving Egypt and GCC markets with custom digital products, enterprise systems, and growth-focused engineering.',

                        'ar' => 'كودكس لحلول البرمجيات شركة تطوير برمجيات تخدم مصر وأسواق الخليج بمنتجات رقمية مخصصة وأنظمة مؤسسية وهندسة برمجية موجهة للنمو.',

                    ],

                    'mission' => [

                        'en' => 'To empower businesses with reliable, scalable software that drives measurable growth.',

                        'ar' => 'تمكين الشركات ببرمجيات موثوقة وقابلة للتوسع تحقق نمواً ملموساً.',

                    ],

                    'vision' => [

                        'en' => 'To be a trusted technology partner for businesses across Egypt and the Gulf.',

                        'ar' => 'أن نكون شريكاً تقنياً موثوقاً للشركات في مصر والخليج.',

                    ],

                ],

                'contact_content' => [

                    'title' => ['en' => 'Get In Touch', 'ar' => 'تواصل معنا'],

                    'description' => [

                        'en' => 'Ready to start your next project? Contact us today for a free consultation.',

                        'ar' => 'مستعد لبدء مشروعك القادم؟ تواصل معنا اليوم لاستشارة مجانية.',

                    ],

                    'form_title' => ['en' => 'Contact Information', 'ar' => 'معلومات التواصل'],

                    'form_subtitle' => [

                        'en' => 'We respond within one business day.',

                        'ar' => 'نرد خلال يوم عمل واحد.',

                    ],

                    'submit_button' => ['en' => 'Send Message', 'ar' => 'إرسال الرسالة'],

                    'success_message' => [

                        'en' => 'Thank you! Your message has been sent.',

                        'ar' => 'شكراً لك! تم إرسال رسالتك.',

                    ],

                    'error_message' => [

                        'en' => 'Unable to send your message. Please try again.',

                        'ar' => 'تعذر إرسال رسالتك. يرجى المحاولة مرة أخرى.',

                    ],

                    'working_hours' => [

                        'en' => 'Sun - Thu: 9:00 AM - 6:00 PM (GMT+2)',

                        'ar' => 'الأحد - الخميس: 9:00 ص - 6:00 م (GMT+2)',

                    ],

                ],

                'footer_content' => [

                    'description' => [

                        'en' => 'Custom software, web, mobile, ERP, e-commerce, and digital marketing solutions for Egypt and GCC.',

                        'ar' => 'حلول برمجيات مخصصة، مواقع، تطبيقات، ERP، تجارة إلكترونية، وتسويق رقمي لمصر والخليج.',

                    ],

                    'copyright' => [

                        'en' => '© {year} Codex Development Team. All rights reserved.',

                        'ar' => '© {year} فريق كودكس للتطوير. جميع الحقوق محفوظة.',

                    ],

                ],

                'stats_content' => [

                    ['value' => 'Custom', 'label' => ['en' => 'Custom Solutions', 'ar' => 'حلول مخصصة'], 'icon' => 'Puzzle'],

                    ['value' => 'Modern', 'label' => ['en' => 'Modern Technologies', 'ar' => 'تقنيات حديثة'], 'icon' => 'Cpu'],

                    ['value' => 'GCC', 'label' => ['en' => 'GCC & Egypt Market', 'ar' => 'سوق مصر والخليج'], 'icon' => 'Globe2'],

                    ['value' => '24/7', 'label' => ['en' => 'Long-Term Support', 'ar' => 'دعم طويل الأمد'], 'icon' => 'Headphones'],

                ],

                'sections_content' => [

                    'services' => [

                        'badge' => ['en' => 'Services', 'ar' => 'الخدمات'],

                        'title' => ['en' => 'What We Build', 'ar' => 'ماذا نبني'],

                        'subtitle' => ['en' => 'End-to-end software services', 'ar' => 'خدمات برمجية متكاملة'],

                        'description' => [

                            'en' => 'From strategy to launch, we deliver scalable digital products tailored to your business.',

                            'ar' => 'من الاستراتيجية إلى الإطلاق، نقدم منتجات رقمية قابلة للتوسع مصممة لعملك.',

                        ],

                    ],

                    'technologies' => [

                        'badge' => ['en' => 'Stack', 'ar' => 'التقنيات'],

                        'title' => ['en' => 'Technologies We Use', 'ar' => 'التقنيات التي نستخدمها'],

                        'description' => [

                            'en' => 'Modern, proven tools for reliable products.',

                            'ar' => 'أدوات حديثة وموثوقة لمنتجات مستقرة.',

                        ],

                    ],

                    'projects' => [

                        'badge' => ['en' => 'Portfolio', 'ar' => 'الأعمال'],

                        'title' => ['en' => 'Selected Work', 'ar' => 'أعمال مختارة'],

                    ],

                    'marketing' => [

                        'badge' => ['en' => 'Growth', 'ar' => 'النمو'],

                        'title' => ['en' => 'Digital Marketing', 'ar' => 'التسويق الرقمي'],

                    ],

                ],

            ]

        );

    }

}


