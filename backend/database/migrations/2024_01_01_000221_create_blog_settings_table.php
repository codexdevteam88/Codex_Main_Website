<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blog_settings', function (Blueprint $table) {
            $table->id();
            $table->string('page_badge_en')->nullable();
            $table->string('page_badge_ar')->nullable();
            $table->string('page_title_en')->nullable();
            $table->string('page_title_ar')->nullable();
            $table->string('page_subtitle_en')->nullable();
            $table->string('page_subtitle_ar')->nullable();
            $table->text('page_description_en')->nullable();
            $table->text('page_description_ar')->nullable();
            $table->string('meta_title_en')->nullable();
            $table->string('meta_title_ar')->nullable();
            $table->text('meta_description_en')->nullable();
            $table->text('meta_description_ar')->nullable();
            $table->string('meta_keywords_en')->nullable();
            $table->string('meta_keywords_ar')->nullable();
            $table->string('og_image')->nullable();
            $table->boolean('show_in_header')->default(true);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blog_settings');
    }
};
