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
        Schema::create('organizations', function (Blueprint $table) {
            $table->id();

            $table->string('name');
            $table->string('slug')->unique();

            $table->string('business_type')->nullable();

            $table->string('email')->nullable();
            $table->string('phone', 30)->nullable();

            $table->string('country', 2)->default('BD');
            $table->string('currency', 3)->default('BDT');
            $table->string('timezone')->default('Asia/Dhaka');

            $table->text('address')->nullable();
            $table->string('logo')->nullable();

            $table->string('status', 30)->default('active')->index();

            $table->timestamp('activated_at')->nullable();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('organizations');
    }
};
