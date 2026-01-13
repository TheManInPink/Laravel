<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Emission;
use App\Models\Radio;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmissionsController extends Controller
{
    /**
     * Display a listing of emissions.
     */
    public function index(Request $request): Response
    {
        $typeChaine = $request->get('type'); // ORTM 1, ORTM 2, LA CHAINE 2, RADIO MALI, RADIO RURAL
        
        $query = Emission::active()
            ->with(['region', 'radio'])
            ->orderBy('date_emission', 'desc')
            ->orderBy('heure_emission');

        if ($typeChaine) {
            $query->where('type_chaine', $typeChaine);
        }

        $emissions = $query->paginate(12);
        $radios = Radio::active()->get();

        return Inertia::render('Emissions/Index', [
            'emissions' => $emissions,
            'radios' => $radios,
            'currentType' => $typeChaine,
        ]);
    }

    /**
     * Display the specified emission.
     */
    public function show(string $slug): Response
    {
        $emission = Emission::where('slug', $slug)
            ->where('is_active', true)
            ->with(['region', 'radio'])
            ->firstOrFail();

        $emission->increment('views');

        // Émissions similaires
        $emissionsSimilaires = Emission::active()
            ->where('id', '!=', $emission->id)
            ->where(function ($query) use ($emission) {
                if ($emission->type_chaine) {
                    $query->where('type_chaine', $emission->type_chaine);
                }
            })
            ->orderBy('date_emission', 'desc')
            ->take(6)
            ->get();

        return Inertia::render('Emissions/Show', [
            'emission' => $emission,
            'emissionsSimilaires' => $emissionsSimilaires,
        ]);
    }
}
