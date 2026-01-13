<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\ALaUne;
use App\Models\Article;
use App\Models\CommuniqueConseilMinistre;
use App\Models\Emission;
use App\Models\JournalTelevise;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the homepage.
     */
    public function index(): Response
    {
        // Cache des données de la page d'accueil (5 minutes)
        $data = Cache::remember('homepage.data', 300, function () {
            // À la une - informations qui défilent automatiquement
            $aLaUne = ALaUne::active()->orderBy('ordre')->get();

            // Communiqués du Conseil des Ministres
            $communiques = CommuniqueConseilMinistre::active()
                ->orderedByDate()
                ->take(10)
                ->get();

            // Derniers articles (featured)
            $derniersArticles = Article::published()
                ->featured()
                ->with(['category', 'region', 'user'])
                ->orderBy('published_at', 'desc')
                ->take(10)
                ->get();

            // Articles récents
            $articlesRecents = Article::published()
                ->with(['category', 'region'])
                ->orderBy('published_at', 'desc')
                ->take(10)
                ->get();

            // Dernières émissions et direct du jour
            $emissionsDuJour = Emission::active()
                ->whereDate('date_emission', today())
                ->where(function ($query) {
                    $query->where('is_live', true)
                        ->orWhere('is_replay', true);
                })
                ->orderBy('heure_emission')
                ->take(10)
                ->get();

            // Journaux télévisés du jour
            $journauxDuJour = JournalTelevise::active()
                ->today()
                ->orderBy('heure_diffusion')
                ->get();

            return [
                'aLaUne' => $aLaUne,
                'communiques' => $communiques,
                'derniersArticles' => $derniersArticles,
                'articlesRecents' => $articlesRecents,
                'emissionsDuJour' => $emissionsDuJour,
                'journauxDuJour' => $journauxDuJour,
            ];
        });

        return Inertia::render('Home', $data);
    }
}
