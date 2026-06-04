<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('theme_settings', function (Blueprint $table) {
            $table->id();
            $table->string('primary_color')->default('#43C1B6');
            $table->string('dark_navy')->default('#123A5A');
            $table->string('deep_navy')->default('#071827');
            $table->string('cream')->default('#F8F3E7');
            $table->string('font_family_en')->default('Inter, sans-serif');
            $table->string('font_family_ar')->default('Cairo, sans-serif');
            $table->json('additional_colors')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('theme_settings');
    }
};
