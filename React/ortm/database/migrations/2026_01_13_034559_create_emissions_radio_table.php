<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emissions_radio', function (Blueprint $table) {
            $table->id();
            $table->foreignId('radio_id')->constrained('radios')->cascadeOnDelete();
            $table->string('nom'); // Le JP de 07h00, Tchi-baw-baw, etc.
            $table->string('slug');
            $table->time('heure_diffusion');
            $table->text('description')->nullable();
            $table->string('audio_path')->nullable();
            $table->string('audio_url')->nullable();
            $table->date('date_diffusion');
            $table->boolean('is_live')->default(false);
            $table->boolean('is_active')->default(true);
            $table->integer('ordre')->default(0);
            $table->timestamps();
            
            $table->unique(['radio_id', 'slug', 'date_diffusion']);
            $table->index(['date_diffusion', 'heure_diffusion']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emissions_radio');
    }
};