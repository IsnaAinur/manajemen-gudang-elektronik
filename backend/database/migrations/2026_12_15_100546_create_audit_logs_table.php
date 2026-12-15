<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['in', 'out']);
            $table->enum('action', ['create', 'update', 'cancel'])->default('create');
            $table->string('transaction_no', 50);
            $table->foreignId('item_id')->constrained('items')->restrictOnDelete();
            $table->integer('quantity_change');
            $table->string('related_party');
            $table->foreignId('user_id')->constrained('users')->restrictOnDelete();
            $table->string('note')->nullable();
            $table->timestamp('logged_at');
            $table->timestamps();

            $table->index(['type', 'logged_at']);
            $table->index('transaction_no');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
    }
};