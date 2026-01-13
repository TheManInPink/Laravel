<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\JournalTelevise;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class JournauxController extends Controller
{
    /**
     * Display a listing of journaux télévisés.
     */
    public function index(Request $request): Response
    {
        $chaine = $request->get('chaine'); // ORTM 1, ORTM 2, ou null pour tous
        
        $query = JournalTelevise::active()
            ->orderBy('date_diffusion', 'desc')
            ->orderBy('heure_diffusion');

        if ($chaine) {
            $query->where('chaine', $chaine);
        }

        $journaux = $query->paginate(12);

        return Inertia::render('Journaux/Index', [
            'journaux' => $journaux,
            'filters' => [
                'chaine' => $chaine,
            ],
        ]);
    }

    /**
     * Display the specified journal télévisé.
     */
    public function show(string $slug): Response
    {
        $journal = JournalTelevise::where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        // Incrémenter les vues si nécessaire
        // $journal->increment('views');

        return Inertia::render('Journaux/Show', [
            'journal' => $journal,
        ]);
    }
}
