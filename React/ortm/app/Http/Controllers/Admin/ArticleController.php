<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreArticleRequest;
use App\Http\Requests\UpdateArticleRequest;
use App\Models\Article;
use App\Models\Category;
use App\Models\Region;
use App\Services\AdminLogService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $query = Article::with(['category', 'region', 'user'])
            ->orderBy('created_at', 'desc');

        // Filtre par type
        if ($request->has('type')) {
            $query->where('type', $request->get('type'));
        }

        // Filtre par statut de publication
        if ($request->has('is_published')) {
            $query->where('is_published', $request->boolean('is_published'));
        }

        $articles = $query->paginate(15);

        // Cache des catégories et régions pour les formulaires
        $categories = Cache::remember('admin.categories', 3600, function () {
            return Category::active()->get();
        });

        $regions = Cache::remember('admin.regions', 3600, function () {
            return Region::active()->get();
        });

        return Inertia::render('Admin/Articles/Index', [
            'articles' => $articles,
            'categories' => $categories,
            'regions' => $regions,
            'filters' => [
                'type' => $request->get('type'),
                'is_published' => $request->get('is_published'),
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        $categories = Cache::remember('admin.categories', 3600, function () {
            return Category::active()->get();
        });

        $regions = Cache::remember('admin.regions', 3600, function () {
            return Region::active()->get();
        });

        return Inertia::render('Admin/Articles/Create', [
            'categories' => $categories,
            'regions' => $regions,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreArticleRequest $request)
    {
        $article = Article::create([
            'titre' => $request->titre,
            'contenu' => $request->contenu,
            'resume' => $request->resume,
            'category_id' => $request->category_id,
            'region_id' => $request->region_id,
            'type' => $request->type,
            'is_featured' => $request->boolean('is_featured', false),
            'is_published' => $request->boolean('is_published', false),
            'published_at' => $request->published_at ?? now(),
            'user_id' => $request->user()->id,
            'image_path' => $request->image_path,
            'image_url' => $request->image_url,
        ]);

        // Logger l'action
        AdminLogService::logAction('create', "Création de l'article : {$article->titre}", $article, Article::class, $article->id);

        // Invalider le cache
        Cache::forget('homepage.data');
        Cache::forget('categories.actualites');

        return redirect()->route('admin.articles.index')
            ->with('success', 'Article créé avec succès.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id): Response
    {
        $article = Article::with(['category', 'region', 'user'])->findOrFail($id);

        return Inertia::render('Admin/Articles/Show', [
            'article' => $article,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id): Response
    {
        $article = Article::with(['category', 'region', 'user'])->findOrFail($id);

        $categories = Cache::remember('admin.categories', 3600, function () {
            return Category::active()->get();
        });

        $regions = Cache::remember('admin.regions', 3600, function () {
            return Region::active()->get();
        });

        return Inertia::render('Admin/Articles/Edit', [
            'article' => $article,
            'categories' => $categories,
            'regions' => $regions,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateArticleRequest $request, string $id)
    {
        $article = Article::findOrFail($id);
        $oldValues = $article->toArray();

        $article->update([
            'titre' => $request->titre ?? $article->titre,
            'contenu' => $request->contenu ?? $article->contenu,
            'resume' => $request->resume ?? $article->resume,
            'category_id' => $request->category_id ?? $article->category_id,
            'region_id' => $request->region_id ?? $article->region_id,
            'type' => $request->type ?? $article->type,
            'is_featured' => $request->has('is_featured') ? $request->boolean('is_featured') : $article->is_featured,
            'is_published' => $request->has('is_published') ? $request->boolean('is_published') : $article->is_published,
            'published_at' => $request->published_at ?? $article->published_at,
            'image_path' => $request->image_path ?? $article->image_path,
            'image_url' => $request->image_url ?? $article->image_url,
        ]);

        // Logger l'action
        AdminLogService::logAction('update', "Modification de l'article : {$article->titre}", $article, Article::class, $article->id, $oldValues);

        // Invalider le cache
        Cache::forget('homepage.data');
        Cache::forget('categories.actualites');

        return redirect()->route('admin.articles.index')
            ->with('success', 'Article modifié avec succès.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $article = Article::findOrFail($id);
        $title = $article->titre;

        // Logger l'action avant suppression
        AdminLogService::logAction('delete', "Suppression de l'article : {$title}", $article, Article::class, $article->id);

        $article->delete();

        // Invalider le cache
        Cache::forget('homepage.data');
        Cache::forget('categories.actualites');

        return redirect()->route('admin.articles.index')
            ->with('success', 'Article supprimé avec succès.');
    }
}
