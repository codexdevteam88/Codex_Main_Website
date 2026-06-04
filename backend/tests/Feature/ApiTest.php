<?php

namespace Tests\Feature;

use App\Models\Industry;
use App\Models\LegalPage;
use App\Models\Post;
use App\Models\Project;
use App\Models\SiteSetting;
use App\Models\Service;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_site_settings_endpoint_returns_json(): void
    {
        SiteSetting::create([
            'company_name_en' => 'Codex Development Team',
            'company_name_ar' => 'فريق كودكس',
        ]);

        $response = $this->getJson('/api/site-settings');

        $response->assertOk()
            ->assertJsonPath('data.company_name.en', 'Codex Development Team');
    }

    public function test_site_settings_exposes_turnstile_and_integrations_without_secret(): void
    {
        SiteSetting::create([
            'company_name_en' => 'Codex Development Team',
            'turnstile_enabled' => true,
            'turnstile_site_key' => 'test-site-key',
            'turnstile_secret_key' => 'secret-should-not-leak',
            'ga_measurement_id' => 'G-TEST123',
            'gtm_id' => 'GTM-TEST',
            'live_chat_script' => '<script>chat</script>',
        ]);

        $response = $this->getJson('/api/site-settings');

        $response->assertOk()
            ->assertJsonPath('data.turnstile.enabled', true)
            ->assertJsonPath('data.turnstile.site_key', 'test-site-key')
            ->assertJsonPath('data.integrations.ga_measurement_id', 'G-TEST123')
            ->assertJsonPath('data.integrations.gtm_id', 'GTM-TEST')
            ->assertJsonPath('data.integrations.live_chat_enabled', true)
            ->assertJsonPath('data.integrations.live_chat_script', '<script>chat</script>')
            ->assertJsonMissing(['turnstile_secret_key' => 'secret-should-not-leak']);
    }

    public function test_services_endpoint_returns_active_services(): void
    {
        Service::create([
            'title_en' => 'Web Development',
            'title_ar' => 'تطوير الويب',
            'slug' => 'web-development',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $response = $this->getJson('/api/services');

        $response->assertOk()
            ->assertJsonCount(1, 'data');
    }

    public function test_contact_endpoint_validates_required_fields(): void
    {
        $response = $this->postJson('/api/contact', []);

        $response->assertUnprocessable();
    }

    public function test_contact_endpoint_succeeds_when_turnstile_disabled(): void
    {
        Mail::fake();

        SiteSetting::create([
            'company_name_en' => 'Codex Development Team',
            'email' => 'sales@codexdevteam.com',
            'turnstile_enabled' => false,
        ]);

        $response = $this->postJson('/api/contact', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'message' => 'I would like to discuss a custom software project.',
        ]);

        $response->assertCreated()
            ->assertJsonPath('message', 'Your message has been sent successfully. We will get back to you soon.');

        Mail::assertSent(\App\Mail\ContactFormMail::class);
    }

    public function test_legal_pages_index_returns_active_pages(): void
    {
        LegalPage::create([
            'slug' => LegalPage::SLUG_PRIVACY,
            'title_en' => 'Privacy Policy',
            'title_ar' => 'سياسة الخصوصية',
            'content_en' => '<p>Privacy content</p>',
            'content_ar' => '<p>محتوى الخصوصية</p>',
            'is_active' => true,
        ]);

        LegalPage::create([
            'slug' => LegalPage::SLUG_TERMS,
            'title_en' => 'Terms of Service',
            'title_ar' => 'شروط الخدمة',
            'content_en' => '<p>Terms content</p>',
            'content_ar' => '<p>محتوى الشروط</p>',
            'is_active' => false,
        ]);

        $response = $this->getJson('/api/legal-pages');

        $response->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', LegalPage::SLUG_PRIVACY);
    }

    public function test_legal_pages_show_returns_page_by_slug(): void
    {
        LegalPage::create([
            'slug' => LegalPage::SLUG_TERMS,
            'title_en' => 'Terms of Service',
            'title_ar' => 'شروط الخدمة',
            'content_en' => '<p>Terms content</p>',
            'content_ar' => '<p>محتوى الشروط</p>',
            'is_active' => true,
        ]);

        $response = $this->getJson('/api/legal-pages/terms');

        $response->assertOk()
            ->assertJsonPath('data.slug', 'terms')
            ->assertJsonPath('data.title.en', 'Terms of Service');
    }

    public function test_posts_index_returns_paginated_published_posts(): void
    {
        Post::create([
            'title_en' => 'Published Post',
            'title_ar' => 'مقال منشور',
            'slug' => 'published-post',
            'excerpt_en' => 'Excerpt',
            'content_en' => 'Full content',
            'published_at' => now()->subDay(),
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Post::create([
            'title_en' => 'Draft Post',
            'title_ar' => 'مسودة',
            'slug' => 'draft-post',
            'excerpt_en' => 'Draft excerpt',
            'content_en' => 'Draft content',
            'published_at' => null,
            'is_active' => true,
            'sort_order' => 2,
        ]);

        $response = $this->getJson('/api/posts');

        $response->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'published-post')
            ->assertJsonPath('meta.total', 1);

        $this->assertArrayNotHasKey('content', $response->json('data.0'));
    }

    public function test_posts_show_returns_full_post_content(): void
    {
        Post::create([
            'title_en' => 'Published Post',
            'title_ar' => 'مقال منشور',
            'slug' => 'published-post',
            'excerpt_en' => 'Excerpt',
            'content_en' => 'Full content body',
            'content_ar' => 'المحتوى الكامل',
            'meta_keywords_en' => 'laravel, seo, blog',
            'focus_keyword_en' => 'laravel development',
            'reading_time_minutes' => 5,
            'tags' => ['Laravel', 'SEO'],
            'published_at' => now()->subDay(),
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $response = $this->getJson('/api/posts/published-post');

        $response->assertOk()
            ->assertJsonPath('data.slug', 'published-post')
            ->assertJsonPath('data.content.en', 'Full content body')
            ->assertJsonPath('data.content.ar', 'المحتوى الكامل')
            ->assertJsonPath('data.meta_keywords.en', 'laravel, seo, blog')
            ->assertJsonPath('data.focus_keyword.en', 'laravel development')
            ->assertJsonPath('data.reading_time_minutes', 5)
            ->assertJsonCount(2, 'data.tags');
    }

    public function test_posts_index_filters_by_tag_case_insensitively(): void
    {
        Post::create([
            'title_en' => 'Laravel Post',
            'title_ar' => 'مقال Laravel',
            'slug' => 'laravel-post',
            'excerpt_en' => 'Excerpt',
            'content_en' => 'Content',
            'tags' => ['Laravel', 'PHP'],
            'published_at' => now()->subDay(),
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Post::create([
            'title_en' => 'React Post',
            'title_ar' => 'مقال React',
            'slug' => 'react-post',
            'excerpt_en' => 'Excerpt',
            'content_en' => 'Content',
            'tags' => ['React'],
            'published_at' => now()->subDay(),
            'is_active' => true,
            'sort_order' => 2,
        ]);

        $this->getJson('/api/posts?tag=laravel')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'laravel-post');

        $this->getJson('/api/posts?tag=PHP')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'laravel-post');
    }

    public function test_posts_tags_returns_unique_tags_from_published_posts(): void
    {
        Post::create([
            'title_en' => 'Post One',
            'title_ar' => 'مقال 1',
            'slug' => 'post-one',
            'excerpt_en' => 'Excerpt',
            'content_en' => 'Content',
            'tags' => ['Laravel', 'SEO'],
            'published_at' => now()->subDay(),
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Post::create([
            'title_en' => 'Post Two',
            'title_ar' => 'مقال 2',
            'slug' => 'post-two',
            'excerpt_en' => 'Excerpt',
            'content_en' => 'Content',
            'tags' => ['Laravel', 'React'],
            'published_at' => now()->subDay(),
            'is_active' => true,
            'sort_order' => 2,
        ]);

        Post::create([
            'title_en' => 'Draft Post',
            'title_ar' => 'مسودة',
            'slug' => 'draft-post',
            'excerpt_en' => 'Excerpt',
            'content_en' => 'Content',
            'tags' => ['DraftTag'],
            'published_at' => null,
            'is_active' => true,
            'sort_order' => 3,
        ]);

        $response = $this->getJson('/api/posts/tags');

        $response->assertOk()
            ->assertJsonCount(3, 'data')
            ->assertJsonFragment(['Laravel'])
            ->assertJsonFragment(['SEO'])
            ->assertJsonFragment(['React']);

        $this->assertNotContains('DraftTag', $response->json('data'));
    }

    public function test_blog_settings_returns_cms_configuration(): void
    {
        $this->seed(\Database\Seeders\BlogSettingSeeder::class);

        $response = $this->getJson('/api/blog-settings');

        $response->assertOk()
            ->assertJsonPath('data.page_title.en', 'Codex Blog')
            ->assertJsonPath('data.meta_title.en', 'Blog | Software Development Insights | Codex Development Team')
            ->assertJsonPath('data.show_in_header', true)
            ->assertJsonPath('data.is_active', true);
    }

    public function test_services_show_returns_service_by_slug(): void
    {
        Service::create([
            'title_en' => 'Laravel Development',
            'title_ar' => 'تطوير Laravel',
            'slug' => 'laravel-development',
            'description_en' => 'Full Laravel development services.',
            'short_description_en' => 'Laravel backends and APIs.',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $response = $this->getJson('/api/services/laravel-development');

        $response->assertOk()
            ->assertJsonPath('data.slug', 'laravel-development')
            ->assertJsonPath('data.title.en', 'Laravel Development');
    }

    public function test_projects_show_returns_project_with_relations(): void
    {
        $industry = Industry::create([
            'name_en' => 'E-Commerce',
            'name_ar' => 'تجارة إلكترونية',
            'slug' => 'ecommerce',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Project::create([
            'title_en' => 'Sample Project',
            'title_ar' => 'مشروع تجريبي',
            'slug' => 'sample-project',
            'description_en' => 'Full project description',
            'short_description_en' => 'Short description',
            'industry_id' => $industry->id,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $response = $this->getJson('/api/projects/sample-project');

        $response->assertOk()
            ->assertJsonPath('data.slug', 'sample-project')
            ->assertJsonPath('data.industry.slug', 'ecommerce');
    }
}
