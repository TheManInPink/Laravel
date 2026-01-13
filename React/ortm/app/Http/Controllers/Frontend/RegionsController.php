<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Region;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RegionsController extends Controller
{
    /**
     * Display a listing of regions.
     */
    public function index(): Response
    {
        $regions = Region::active()
            ->withCount(['articles' => function ($query) {
                $query->where('type', 'echos_region')->published();
            }])
            ->get();

        return Inertia::render('Regions/Index', [
            'regions' => $regions,
        ]);
    }

    /**
     * Display articles for a specific region.
     */
    public function show(string $slug): Response
    {
        $region = Region::where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        $articles = Article::published()
            ->where('type', 'echos_region')
            ->where('region_id', $region->id)
            ->with(['category', 'user'])
            ->orderBy('published_at', 'desc')
            ->paginate(12);

        return Inertia::render('Regions/Show', [
            'region' => $region,
            'articles' => $articles,
        ]);
    }
}
