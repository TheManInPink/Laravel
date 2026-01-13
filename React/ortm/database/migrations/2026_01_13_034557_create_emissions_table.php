<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emissions', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->string('slug')->unique();
            $table->text('contenu');
            $table->text('description')->nullable();
            $table->string('animateur')->nullable(); // Ex: Aguibou COULIBALY
            $table->foreignId('region_id')->nullable()->constrained('regions')->nullOnDelete();
            $table->foreignId('radio_id')->nullable()->constrained('radios')->nullOnDelete();
            $table->enum('type_chaine', ['ORTM 1', 'ORTM 2', 'LA CHAINE 2', 'RADIO MALI', 'RADIO RURAL'])->nullable();
            $table->string('audio_path')->nullable();
            $table->string('audio_url')->nullable();
            $table->string('video_path')->nullable();
            $table->string('video_url')->nullable();
            $table->date('date_emission');
            $table->time('heure_emission')->nullable();
            $table->boolean('is_replay')->default(false);
            $table->boolean('is_live')->default(false);
            $table->boolean('is_active')->default(true);
            $table->integer('views')->default(0);
            $table->timestamps();
            
            $table->index(['date_emission', 'heure_emission']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emissions');
    }
};