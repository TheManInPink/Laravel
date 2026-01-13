<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('communiques_conseil_ministeres', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->text('contenu')->nullable();
            $table->string('logo_path')->nullable(); // Chemin vers le logo uploadé
            $table->string('logo_url')->nullable(); // URL du logo depuis site externe
            $table->date('date');
            $table->integer('jour')->nullable();
            $table->integer('mois')->nullable();
            $table->integer('annee');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            
            $table->index(['annee', 'mois', 'jour']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('communiques_conseil_ministeres');
    }
};