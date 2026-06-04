<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('site_settings', function (Blueprint $table) {
            $table->string('turnstile_site_key')->nullable()->after('favicon_path');
            $table->string('turnstile_secret_key')->nullable()->after('turnstile_site_key');
            $table->boolean('turnstile_enabled')->default(false)->after('turnstile_secret_key');
            $table->string('ga_measurement_id')->nullable()->after('turnstile_enabled');
            $table->string('gtm_id')->nullable()->after('ga_measurement_id');
            $table->text('live_chat_script')->nullable()->after('gtm_id');
        });
    }

    public function down(): void
    {
        Schema::table('site_settings', function (Blueprint $table) {
            $table->dropColumn([
                'turnstile_site_key',
                'turnstile_secret_key',
                'turnstile_enabled',
                'ga_measurement_id',
                'gtm_id',
                'live_chat_script',
            ]);
        });
    }
};
