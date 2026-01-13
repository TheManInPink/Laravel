<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('journaux_televises', function (Blueprint $table) {
            $table->id();
            $table->string('nom'); // LE 20H, Le 13H, Don Kibaru, etc.
            $table->string('slug')->unique();
            $table->time('heure_diffusion');
            $table->enum('chaine', ['ORTM 1', 'ORTM 2']);
            $table->text('description')->nullable();
            $table->string('video_path')->nullable();
            $table->string('video_url')->nullable();
            $table->date('date_diffusion');
            $table->boolean('is_live')->default(false);
            $table->boolean('is_active')->default(true);
            $table->integer('ordre')->default(0);
            $table->timestamps();
            
            $table->index(['date_diffusion', 'heure_diffusion']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('journaux_televises');
    }
};