<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\DirectionAppelOffre;
use App\Models\DirectionBibliographieDg;
use App\Models\DirectionCvAgent;
use App\Models\DirectionResultatBac;
use App\Models\DirectionResultatDef;
use App\Models\DirectionTarif;
use App\Models\Region;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DirectionController extends Controller
{
    /**
     * Display the direction index page.
     */
    public function index(): Response
    {
        return Inertia::render('Direction/Index');
    }

    /**
     * Display appels d'offres.
     */
    public function appelsOffres(): Response
    {
        $appelsOffres = DirectionAppelOffre::active()
            ->orderBy('date_publication', 'desc')
            ->paginate(12);

        return Inertia::render('Direction/AppelsOffres', [
            'appelsOffres' => $appelsOffres,
        ]);
    }

    /**
     * Display CV agents.
     */
    public function cvAgents(): Response
    {
        $cvAgents = DirectionCvAgent::active()
            ->orderBy('nom_agent')
            ->orderBy('prenom_agent')
            ->get();

        return Inertia::render('Direction/CvAgents', [
            'cvAgents' => $cvAgents,
        ]);
    }

    /**
     * Display tarifs.
     */
    public function tarifs(): Response
    {
        $tarifs = DirectionTarif::active()
            ->orderBy('titre')
            ->get();

        return Inertia::render('Direction/Tarifs', [
            'tarifs' => $tarifs,
        ]);
    }

    /**
     * Display résultats BAC.
     */
    public function resultatsBac(Request $request): Response
    {
        $annee = $request->get('annee', date('Y'));
        $regionId = $request->get('region');
        $filiere = $request->get('filiere');

        $query = DirectionResultatBac::active()
            ->with(['region', 'sousRegion']);

        if ($annee) {
            $query->where('annee', $annee);
        }

        if ($regionId) {
            $query->where('region_id', $regionId);
        }

        if ($filiere) {
            $query->where('filiere', 'like', '%' . $filiere . '%');
        }

        $resultats = $query->orderBy('annee', 'desc')
            ->orderBy('region_id')
            ->paginate(12);

        // Récupérer les années disponibles
        $annees = DirectionResultatBac::active()
            ->distinct()
            ->orderBy('annee', 'desc')
            ->pluck('annee')
            ->toArray();

        $regions = Region::active()->orderBy('nom')->get(['id', 'nom']);

        // Récupérer les filières disponibles
        $filieres = DirectionResultatBac::active()
            ->whereNotNull('filiere')
            ->distinct()
            ->orderBy('filiere')
            ->pluck('filiere')
            ->toArray();

        return Inertia::render('Direction/ResultatsBac', [
            'resultats' => $resultats,
            'annees' => $annees,
            'regions' => $regions,
            'filieres' => $filieres,
            'filters' => [
                'annee' => $annee ? (int) $annee : null,
                'region' => $regionId ? (int) $regionId : null,
                'filiere' => $filiere,
            ],
        ]);
    }

    /**
     * Display résultats DEF.
     */
    public function resultatsDef(Request $request): Response
    {
        $annee = $request->get('annee', date('Y'));
        $regionId = $request->get('region');
        $filiere = $request->get('filiere');

        $query = DirectionResultatDef::active()
            ->with(['region', 'sousRegion']);

        if ($annee) {
            $query->where('annee', $annee);
        }

        if ($regionId) {
            $query->where('region_id', $regionId);
        }

        if ($filiere) {
            $query->where('filiere', 'like', '%' . $filiere . '%');
        }

        $resultats = $query->orderBy('annee', 'desc')
            ->orderBy('region_id')
            ->paginate(12);

        // Récupérer les années disponibles
        $annees = DirectionResultatDef::active()
            ->distinct()
            ->orderBy('annee', 'desc')
            ->pluck('annee')
            ->toArray();

        $regions = Region::active()->orderBy('nom')->get(['id', 'nom']);

        // Récupérer les filières disponibles
        $filieres = DirectionResultatDef::active()
            ->whereNotNull('filiere')
            ->distinct()
            ->orderBy('filiere')
            ->pluck('filiere')
            ->toArray();

        return Inertia::render('Direction/ResultatsDef', [
            'resultats' => $resultats,
            'annees' => $annees,
            'regions' => $regions,
            'filieres' => $filieres,
            'filters' => [
                'annee' => $annee ? (int) $annee : null,
                'region' => $regionId ? (int) $regionId : null,
                'filiere' => $filiere,
            ],
        ]);
    }

    /**
     * Display bibliographie DG.
     */
    public function bibliographieDg(): Response
    {
        $bibliographies = DirectionBibliographieDg::active()
            ->orderBy('ordre')
            ->orderBy('date_debut', 'desc')
            ->get();

        return Inertia::render('Direction/BibliographieDg', [
            'bibliographies' => $bibliographies,
        ]);
    }
}
