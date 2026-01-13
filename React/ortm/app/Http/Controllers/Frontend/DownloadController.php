<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\DirectionTarif;
use App\Models\DirectionResultatBac;
use App\Models\DirectionResultatDef;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\Response;

class DownloadController extends Controller
{
    /**
     * Download a tarif file.
     */
    public function tarif(string $id): BinaryFileResponse|Response
    {
        $tarif = DirectionTarif::where('id', $id)
            ->where('is_active', true)
            ->firstOrFail();

        if (!$tarif->fichier_url && !$tarif->fichier_path) {
            abort(404, 'Fichier non trouvé');
        }

        // Incrémenter le compteur
        $tarif->incrementDownloads();

        // Si c'est une URL externe, rediriger
        if ($tarif->fichier_url) {
            return redirect($tarif->fichier_url);
        }

        // Sinon, télécharger depuis le storage
        $path = storage_path('app/public/' . $tarif->fichier_path);
        
        if (!file_exists($path)) {
            abort(404, 'Fichier non trouvé');
        }

        return response()->download($path);
    }

    /**
     * Download a BAC result file.
     */
    public function resultatBac(string $id): BinaryFileResponse|Response
    {
        $resultat = DirectionResultatBac::where('id', $id)
            ->where('is_active', true)
            ->firstOrFail();

        if (!$resultat->fichier_url && !$resultat->fichier_path) {
            abort(404, 'Fichier non trouvé');
        }

        // Incrémenter le compteur
        $resultat->incrementDownloads();

        // Si c'est une URL externe, rediriger
        if ($resultat->fichier_url) {
            return redirect($resultat->fichier_url);
        }

        // Sinon, télécharger depuis le storage
        $path = storage_path('app/public/' . $resultat->fichier_path);
        
        if (!file_exists($path)) {
            abort(404, 'Fichier non trouvé');
        }

        return response()->download($path);
    }

    /**
     * Download a DEF result file.
     */
    public function resultatDef(string $id): BinaryFileResponse|Response
    {
        $resultat = DirectionResultatDef::where('id', $id)
            ->where('is_active', true)
            ->firstOrFail();

        if (!$resultat->fichier_url && !$resultat->fichier_path) {
            abort(404, 'Fichier non trouvé');
        }

        // Incrémenter le compteur
        $resultat->incrementDownloads();

        // Si c'est une URL externe, rediriger
        if ($resultat->fichier_url) {
            return redirect($resultat->fichier_url);
        }

        // Sinon, télécharger depuis le storage
        $path = storage_path('app/public/' . $resultat->fichier_path);
        
        if (!file_exists($path)) {
            abort(404, 'Fichier non trouvé');
        }

        return response()->download($path);
    }
}
