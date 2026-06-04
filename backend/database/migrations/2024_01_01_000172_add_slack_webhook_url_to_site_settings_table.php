<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Adds optional Slack webhook URL for contact form notifications.
 */
return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasColumn('site_settings', 'slack_webhook_url')) {
            return;
        }

        Schema::table('site_settings', function (Blueprint $table) {
            $table->string('slack_webhook_url')->nullable()->after('store_contact_messages');
        });
    }

    public function down(): void
    {
        if (! Schema::hasColumn('site_settings', 'slack_webhook_url')) {
            return;
        }

        Schema::table('site_settings', function (Blueprint $table) {
            $table->dropColumn('slack_webhook_url');
        });
    }
};
