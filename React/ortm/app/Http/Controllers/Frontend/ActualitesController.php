<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Inertia\Response;

class ActualitesController extends Controller
{
    /**
     * Display a listing of actualités.
     */
    public function index(Request $request): Response
    {
        $categorySlug = $request->get('categorie');
        $query = Article::published()
            ->where('type', 'actualite')
            ->with(['category', 'region', 'user'])
            ->orderBy('published_at', 'desc');

        if ($categorySlug) {
            $category = Category::where('slug', $categorySlug)
                ->where('type', 'actualite')
                ->first();
            
            if ($category) {
                $query->where('category_id', $category->id);
            }
        }

        $actualites = $query->paginate(12);
        
        // Cache des catégories (1 heure)
        $categories = Cache::remember('categories.actualites', 3600, function () {
            return Category::active()
                ->where('type', 'actualite')
                ->get();
        });

        return Inertia::render('Actualites/Index', [
            'actualites' => $actualites,
            'categories' => $categories,
            'currentCategory' => $categorySlug,
        ]);
    }

    /**
     * Display the specified actualité.
     */
    public function show(string $slug): Response
    {
        $article = Article::where('slug', $slug)
            ->where('type', 'actualite')
            ->published()
            ->with(['category', 'region', 'user'])
            ->firstOrFail();

        $article->increment('views');

        // Articles similaires
        $articlesSimilaires = Article::published()
            ->where('type', 'actualite')
            ->where('id', '!=', $article->id)
            ->where(function ($query) use ($article) {
                if ($article->category_id) {
                    $query->where('category_id', $article->category_id);
                }
            })
            ->orderBy('published_at', 'desc')
            ->take(6)
            ->get();

        return Inertia::render('Actualites/Show', [
            'article' => $article,
            'articlesSimilaires' => $articlesSimilaires,
        ]);
    }
}
