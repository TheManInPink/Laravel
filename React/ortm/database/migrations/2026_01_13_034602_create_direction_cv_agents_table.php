<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('direction_cv_agents', function (Blueprint $table) {
            $table->id();
            $table->string('nom_agent');
            $table->string('prenom_agent');
            $table->string('poste')->nullable();
            $table->text('description')->nullable();
            $table->string('cv_path'); // Chemin vers le PDF du CV
            $table->string('cv_url')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('direction_cv_agents');
    }
};