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
        Schema::create('subscription_entitlements', function (Blueprint $table) {
            $table->id();

            $table->foreignId('subscription_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignId('module_id')
                ->constrained()
                ->restrictOnDelete();

            $table->foreignId('module_feature_id')
                ->constrained()
                ->restrictOnDelete();

            $table->boolean('is_enabled')->default(true);

            $table->unsignedBigInteger('limit_value')->nullable();

            $table->json('configuration')->nullable();

            $table->timestamps();

            $table->unique(['subscription_id', 'module_feature_id']);

            $table->index(['subscription_id', 'module_id', 'is_enabled']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscription_entitlements');
    }
};
