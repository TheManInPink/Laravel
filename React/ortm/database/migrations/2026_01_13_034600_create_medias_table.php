<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('medias', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('chemin'); // Chemin du fichier sur le serveur
            $table->string('url')->nullable(); // URL si uploadé depuis un site externe
            $table->string('type'); // 'image', 'video', 'audio', 'pdf', 'excel', etc.
            $table->string('mime_type');
            $table->unsignedBigInteger('taille'); // Taille en octets
            $table->morphs('mediable'); // Relation polymorphique (crée automatiquement l'index)
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('medias');
    }
};