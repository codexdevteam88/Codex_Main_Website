<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Adds workflow status to contact form submissions for Filament admin.
 */
return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasColumn('contact_messages', 'status')) {
            return;
        }

        Schema::table('contact_messages', function (Blueprint $table) {
            $table->string('status', 20)->default('new')->after('message');
        });

        \Illuminate\Support\Facades\DB::table('contact_messages')
            ->whereNotNull('read_at')
            ->update(['status' => 'read']);
    }

    public function down(): void
    {
        if (! Schema::hasColumn('contact_messages', 'status')) {
            return;
        }

        Schema::table('contact_messages', function (Blueprint $table) {
            $table->dropColumn('status');
        });
    }
};
