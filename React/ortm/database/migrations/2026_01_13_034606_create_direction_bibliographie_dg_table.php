<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('direction_bibliographie_dg', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('prenom');
            $table->string('titre')->nullable(); // Directeur Général, etc.
            $table->date('date_debut')->nullable();
            $table->date('date_fin')->nullable();
            $table->text('biographie');
            $table->string('photo_path')->nullable();
            $table->string('photo_url')->nullable();
            $table->boolean('is_actuel')->default(false);
            $table->boolean('is_active')->default(true);
            $table->integer('ordre')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('direction_bibliographie_dg');
    }
};