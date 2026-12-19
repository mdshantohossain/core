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
        Schema::create('plan_module_features', function (Blueprint $table) {
            $table->id();

            $table->foreignId('plan_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignId('module_feature_id')
                ->constrained()
                ->restrictOnDelete();

            $table->boolean('is_enabled')->default(true);

            // For limit-type features
            $table->unsignedBigInteger('limit_value')->nullable();

            // Additional configuration for the feature
            $table->json('configuration')->nullable();

            $table->timestamps();

            $table->unique(['plan_id', 'module_feature_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('plan_module_features');
    }
};
