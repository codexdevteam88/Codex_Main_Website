<?php



namespace Database\Seeders;



use App\Models\SeoSetting;

use Illuminate\Database\Seeder;



class SeoSettingSeeder extends Seeder

{

    public function run(): void

    {

        SeoSetting::updateOrCreate(

            ['id' => 1],

            [

                'meta_title_en' => 'Custom Software Development Company | Web, Mobile & ERP | Codex',

                'meta_title_ar' => 'شركة تطوير برمجيات | مواقع وتطبيقات وERP | كودكس',

                'meta_description_en' => 'Get a free quote — custom web apps, mobile, Odoo ERP & digital solutions. Codex Development Team, Alexandria Egypt. Serving MENA & global clients.',

                'meta_description_ar' => 'احصل على عرض سعر مجاني — تطبيقات ويب، جوال، Odoo ERP وحلول رقمية. فريق كودكس للتطوير، الإسكندرية مصر. نخدم المنطقة والعالم.',

                'meta_keywords_en' => 'software development company, web development Egypt, mobile app development Alexandria, Odoo ERP, Laravel development, custom software MENA, Codex Development Team',

                'meta_keywords_ar' => 'شركة تطوير برمجيات, شركة برمجة الإسكندرية, تطوير تطبيقات, Odoo مصر, Laravel, ERP, شركة IT مصر, كودكس',

                'canonical_url' => 'https://codexdevteam.com',

                'twitter_handle' => '@codexdevteam',

                'google_site_verification' => null,

                'robots_index' => true,

                'robots_follow' => true,

                'structured_data' => [

                    '@context' => 'https://schema.org',

                    '@graph' => [

                        [

                            '@type' => 'Organization',

                            '@id' => 'https://codexdevteam.com/#organization',

                            'name' => 'Codex Development Team',

                            'alternateName' => 'Codex Dev Team',

                            'url' => 'https://codexdevteam.com',

                            'logo' => 'https://codexdevteam.com/logo.png',

                            'slogan' => 'Think Code Think Codex',

                            'email' => 'sales@codexdevteam.com',

                            'telephone' => '+96550671419',

                            'contactPoint' => [

                                [

                                    '@type' => 'ContactPoint',

                                    'telephone' => '+96550671419',

                                    'contactType' => 'sales',

                                    'email' => 'sales@codexdevteam.com',

                                    'availableLanguage' => ['English', 'Arabic'],

                                    'areaServed' => ['KW', 'EG', 'SA', 'AE'],

                                    'description' => 'Kuwait sales line; company registered in Alexandria, Egypt (EG).',

                                ],

                                [

                                    '@type' => 'ContactPoint',

                                    'telephone' => '+96550671419',

                                    'contactType' => 'customer support',

                                    'contactOption' => 'TollFree',

                                    'availableLanguage' => ['English', 'Arabic'],

                                    'description' => 'WhatsApp business line',

                                    'url' => 'https://wa.me/96550671419',

                                ],

                            ],

                            'address' => [

                                '@type' => 'PostalAddress',

                                'addressLocality' => 'Alexandria',

                                'addressCountry' => 'EG',

                            ],

                            'areaServed' => [

                                ['@type' => 'Country', 'name' => 'Egypt'],

                                ['@type' => 'Country', 'name' => 'Kuwait'],

                                ['@type' => 'Country', 'name' => 'Saudi Arabia'],

                                ['@type' => 'Country', 'name' => 'United Arab Emirates'],

                            ],

                            'sameAs' => [

                                'https://www.linkedin.com/company/codexdevteam',

                            ],

                        ],

                        [

                            '@type' => 'WebSite',

                            '@id' => 'https://codexdevteam.com/#website',

                            'url' => 'https://codexdevteam.com',

                            'name' => 'Codex Development Team',

                            'publisher' => ['@id' => 'https://codexdevteam.com/#organization'],

                            'inLanguage' => ['en', 'ar'],

                        ],

                        [

                            '@type' => 'LocalBusiness',

                            '@id' => 'https://codexdevteam.com/#localbusiness',

                            'name' => 'Codex Development Team',

                            'image' => 'https://codexdevteam.com/logo.png',

                            'url' => 'https://codexdevteam.com',

                            'telephone' => '+96550671419',

                            'email' => 'sales@codexdevteam.com',

                            'contactPoint' => [

                                [

                                    '@type' => 'ContactPoint',

                                    'telephone' => '+96550671419',

                                    'contactType' => 'sales',

                                    'email' => 'sales@codexdevteam.com',

                                    'availableLanguage' => ['English', 'Arabic'],

                                    'description' => 'Kuwait sales line; business address in Alexandria, Egypt (EG).',

                                ],

                                [

                                    '@type' => 'ContactPoint',

                                    'telephone' => '+96550671419',

                                    'contactType' => 'customer support',

                                    'availableLanguage' => ['English', 'Arabic'],

                                    'description' => 'WhatsApp business line',

                                    'url' => 'https://wa.me/96550671419',

                                ],

                            ],

                            'address' => [

                                '@type' => 'PostalAddress',

                                'addressLocality' => 'Alexandria',

                                'addressRegion' => 'Alexandria Governorate',

                                'addressCountry' => 'EG',

                            ],

                            'geo' => [

                                '@type' => 'GeoCoordinates',

                                'latitude' => 31.2001,

                                'longitude' => 29.9187,

                            ],

                            'priceRange' => '$$',

                            'openingHoursSpecification' => [

                                '@type' => 'OpeningHoursSpecification',

                                'dayOfWeek' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'],

                                'opens' => '09:00',

                                'closes' => '18:00',

                            ],

                        ],

                        [

                            '@type' => 'ProfessionalService',

                            '@id' => 'https://codexdevteam.com/#service',

                            'name' => 'Codex Development Team — Software Development Services',

                            'url' => 'https://codexdevteam.com/#services',

                            'provider' => ['@id' => 'https://codexdevteam.com/#organization'],

                            'areaServed' => ['EG', 'KW', 'SA', 'AE', 'QA', 'BH', 'OM'],

                            'serviceType' => [

                                'Custom Software Development',

                                'Web Development',

                                'Mobile App Development',

                                'ERP Systems',

                                'Odoo Development',

                                'Digital Marketing',

                            ],

                        ],

                    ],

                ],

            ]

        );

    }

}


