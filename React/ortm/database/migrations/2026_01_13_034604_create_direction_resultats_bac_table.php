<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('direction_resultats_bac', function (Blueprint $table) {
            $table->id();
            $table->foreignId('region_id')->nullable()->constrained('regions')->nullOnDelete();
            $table->foreignId('sous_region_id')->nullable()->constrained('sous_regions')->nullOnDelete();
            $table->string('filiere')->nullable(); // Filière du baccalauréat malien
            $table->integer('annee');
            $table->string('fichier_path'); // Chemin vers le PDF
            $table->string('fichier_url')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('downloads')->default(0);
            $table->timestamps();
            
            $table->index(['annee', 'region_id']);
            $table->index(['annee', 'filiere']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('direction_resultats_bac');
    }
};