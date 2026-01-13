<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('a_la_une', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->text('description')->nullable();
            $table->string('lien')->nullable(); // URL pour accéder à l'information
            $table->boolean('is_active')->default(true);
            $table->integer('ordre')->default(0); // Pour ordonner l'affichage
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('a_la_une');
    }
};