<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('radios', function (Blueprint $table) {
            $table->id();
            $table->string('nom'); // Radio Mali, Radio Chaine 2, Radio Rural
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('stream_url')->nullable(); // URL du stream en direct
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('radios');
    }
};