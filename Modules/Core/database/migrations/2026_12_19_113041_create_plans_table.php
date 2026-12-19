<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('plans', function (Blueprint $table) {
            $table->id();

            $table->string('name');
            $table->string('slug')->unique();

            $table->text('description')->nullable();

            $table->decimal('price', 12, 2)->default(0);
            $table->string('currency', 3)->default('BDT');

            // monthly, yearly, lifetime
            $table->string('billing_interval', 20)->default('monthly');

            $table->unsignedSmallInteger('interval_count')->default(1);

            $table->unsignedSmallInteger('trial_days')->default(0);

            $table->boolean('is_active')->default(true);
            $table->boolean('is_public')->default(true);

            $table->unsignedInteger('sort_order')->default(0);

            $table->index(['is_active', 'is_public']);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('plans');
    }
};
