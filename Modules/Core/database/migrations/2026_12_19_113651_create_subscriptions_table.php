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
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();

            $table->foreignId('organization_id')
                ->constrained()
                ->restrictOnDelete();

            $table->foreignId('plan_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->foreignId('subscribed_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            // active, trialing, past_due, expired,
            // cancelled, suspended
            $table->string('status', 30)->index();

            // Price snapshot
            $table->decimal('base_price', 12, 2);
            $table->string('currency', 3);

            // monthly, yearly, lifetime
            $table->string('billing_interval', 20);
            $table->unsignedSmallInteger('interval_count')->default(1);

            $table->timestamp('starts_at');
            $table->timestamp('ends_at')->nullable();

            $table->timestamp('trial_ends_at')->nullable();

            $table->timestamp('current_period_starts_at')->nullable();
            $table->timestamp('current_period_ends_at')->nullable();

            $table->timestamp('cancelled_at')->nullable();
            $table->timestamp('expired_at')->nullable();

            $table->boolean('cancel_at_period_end')->default(false);

            $table->index(['organization_id', 'status']);
            $table->index(['status', 'current_period_ends_at']);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscriptions');
    }
};
