<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Sport;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SportController extends Controller
{
    /**
     * Display a listing of sports articles and emissions.
     */
    public function index(Request $request): Response
    {
        $type = $request->get('type'); // article, emission
        $categorie = $request->get('categorie');

        $query = Sport::published()
            ->with(['emission', 'user'])
            ->orderBy('published_at', 'desc');

        if ($type) {
            $query->where('type', $type);
        }

        if ($categorie) {
            $query->where('categorie', $categorie);
        }

        $sports = $query->paginate(12);

        $categories = [
            'Performance',
            'Sports',
            'Mondial Sports',
            'Farikolo Niènadjè',
            'Sports et Musique',
            'Tchi-baw-baw',
            'Magazine des Sports',
        ];

        return Inertia::render('Sport/Index', [
            'sports' => $sports,
            'categories' => $categories,
            'filters' => [
                'type' => $type,
                'categorie' => $categorie,
            ],
        ]);
    }

    /**
     * Display the specified sport article/emission.
     */
    public function show(string $slug): Response
    {
        $sport = Sport::where('slug', $slug)
            ->published()
            ->with(['emission', 'user'])
            ->firstOrFail();

        $sport->increment('views');

        // Articles similaires
        $sportsSimilaires = Sport::published()
            ->where('id', '!=', $sport->id)
            ->where(function ($query) use ($sport) {
                if ($sport->categorie) {
                    $query->where('categorie', $sport->categorie);
                }
            })
            ->orderBy('published_at', 'desc')
            ->take(6)
            ->get();

        return Inertia::render('Sport/Show', [
            'sport' => $sport,
            'sportsSimilaires' => $sportsSimilaires,
        ]);
    }
}
