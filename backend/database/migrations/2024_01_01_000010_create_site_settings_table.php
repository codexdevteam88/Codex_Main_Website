<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();
            $table->string('company_name_en');
            $table->string('company_name_ar')->nullable();
            $table->string('internal_name_en')->nullable();
            $table->string('internal_name_ar')->nullable();
            $table->string('tagline_en')->nullable();
            $table->string('tagline_ar')->nullable();
            $table->string('location_en')->nullable();
            $table->string('location_ar')->nullable();
            $table->string('whatsapp')->nullable();
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->string('website_url')->default('https://codexdevteam.com');
            $table->json('hero_content')->nullable();
            $table->json('about_content')->nullable();
            $table->json('contact_content')->nullable();
            $table->json('footer_content')->nullable();
            $table->json('stats_content')->nullable();
            $table->json('sections_content')->nullable();
            $table->boolean('store_contact_messages')->default(false);
            $table->string('logo_path')->nullable();
            $table->string('favicon_path')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('site_settings');
    }
};
