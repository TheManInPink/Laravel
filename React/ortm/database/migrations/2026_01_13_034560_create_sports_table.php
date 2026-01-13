<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sports', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->string('slug')->unique();
            $table->text('contenu');
            $table->enum('type', ['article', 'emission'])->default('article');
            $table->enum('categorie', ['Performance', 'Sports', 'Mondial Sports', 'Farikolo Niènadjè', 'Sports et Musique', 'Tchi-baw-baw', 'Magazine des Sports'])->nullable();
            $table->string('image_path')->nullable();
            $table->string('image_url')->nullable();
            $table->string('video_path')->nullable();
            $table->string('video_url')->nullable();
            $table->foreignId('emission_id')->nullable()->constrained('emissions')->nullOnDelete();
            $table->date('date');
            $table->boolean('is_published')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->integer('views')->default(0);
            $table->timestamps();
            
            $table->index(['is_published', 'published_at']);
            $table->index('type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sports');
    }
};