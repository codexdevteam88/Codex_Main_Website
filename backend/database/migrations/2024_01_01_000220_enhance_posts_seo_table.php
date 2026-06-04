<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('posts', function (Blueprint $table) {
            $table->string('meta_keywords_en')->nullable()->after('meta_description_ar');
            $table->string('meta_keywords_ar')->nullable()->after('meta_keywords_en');
            $table->string('focus_keyword_en')->nullable()->after('meta_keywords_ar');
            $table->string('focus_keyword_ar')->nullable()->after('focus_keyword_en');
            $table->string('og_image')->nullable()->after('focus_keyword_ar');
            $table->string('canonical_url')->nullable()->after('og_image');
            $table->boolean('robots_index')->default(true)->after('canonical_url');
            $table->boolean('robots_follow')->default(true)->after('robots_index');
            $table->unsignedSmallInteger('reading_time_minutes')->nullable()->after('robots_follow');
            $table->json('tags')->nullable()->after('reading_time_minutes');
        });
    }

    public function down(): void
    {
        Schema::table('posts', function (Blueprint $table) {
            $table->dropColumn([
                'meta_keywords_en',
                'meta_keywords_ar',
                'focus_keyword_en',
                'focus_keyword_ar',
                'og_image',
                'canonical_url',
                'robots_index',
                'robots_follow',
                'reading_time_minutes',
                'tags',
            ]);
        });
    }
};
