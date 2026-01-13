<?php

use App\Http\Controllers\Frontend\ActualitesController;
use App\Http\Controllers\Frontend\DirectionController;
use App\Http\Controllers\Frontend\EmissionsController;
use App\Http\Controllers\Frontend\HomeController;
use App\Http\Controllers\Frontend\JournauxController;
use App\Http\Controllers\Frontend\NewsletterController;
use App\Http\Controllers\Frontend\RegionsController;
use App\Http\Controllers\Frontend\SportController;
use Illuminate\Support\Facades\Route;

// Routes publiques (Frontend)
Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/journaux', [JournauxController::class, 'index'])->name('journaux.index');
Route::get('/journaux/{slug}', [JournauxController::class, 'show'])->name('journaux.show');

Route::get('/actualites', [ActualitesController::class, 'index'])->name('actualites.index');
Route::get('/actualites/{slug}', [ActualitesController::class, 'show'])->name('actualites.show');

Route::get('/emissions', [EmissionsController::class, 'index'])->name('emissions.index');
Route::get('/emissions/{slug}', [EmissionsController::class, 'show'])->name('emissions.show');

Route::get('/regions', [RegionsController::class, 'index'])->name('regions.index');
Route::get('/regions/{slug}', [RegionsController::class, 'show'])->name('regions.show');

Route::get('/sport', [SportController::class, 'index'])->name('sport.index');
Route::get('/sport/{slug}', [SportController::class, 'show'])->name('sport.show');

Route::get('/direction', [DirectionController::class, 'index'])->name('direction.index');
Route::get('/direction/appels-offres', [DirectionController::class, 'appelsOffres'])->name('direction.appels-offres');
Route::get('/direction/cv-agents', [DirectionController::class, 'cvAgents'])->name('direction.cv-agents');
Route::get('/direction/tarifs', [DirectionController::class, 'tarifs'])->name('direction.tarifs');
Route::get('/direction/resultats-bac', [DirectionController::class, 'resultatsBac'])->name('direction.resultats-bac');
Route::get('/direction/resultats-def', [DirectionController::class, 'resultatsDef'])->name('direction.resultats-def');
Route::get('/direction/bibliographie-dg', [DirectionController::class, 'bibliographieDg'])->name('direction.bibliographie-dg');

// Newsletter
Route::post('/newsletter/subscribe', [NewsletterController::class, 'subscribe'])->name('newsletter.subscribe');
Route::post('/newsletter/unsubscribe', [NewsletterController::class, 'unsubscribe'])->name('newsletter.unsubscribe');
Route::get('/newsletter/unsubscribe', function () {
    return Inertia\Inertia::render('Newsletter/Unsubscribe');
})->name('newsletter.unsubscribe.form');

// Téléchargements
Route::get('/download/tarif/{id}', [App\Http\Controllers\Frontend\DownloadController::class, 'tarif'])->name('download.tarif');
Route::get('/download/resultat-bac/{id}', [App\Http\Controllers\Frontend\DownloadController::class, 'resultatBac'])->name('download.resultat-bac');
Route::get('/download/resultat-def/{id}', [App\Http\Controllers\Frontend\DownloadController::class, 'resultatDef'])->name('download.resultat-def');

// Sitemap
Route::get('/sitemap.xml', [App\Http\Controllers\SitemapController::class, 'index'])->name('sitemap');

// Routes protégées (Admin) - Nécessitent le rôle super_admin
Route::middleware(['auth', 'super.admin'])->prefix('admin')->name('admin.')->group(function () {
    // Dashboard
    Route::get('/dashboard', [App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');
    // Articles
    Route::resource('articles', App\Http\Controllers\Admin\ArticleController::class);
    
    // Actualités (utilise ArticleController avec filtre)
    Route::get('actualites', [App\Http\Controllers\Admin\ArticleController::class, 'index'])->name('actualites.index');
    
    // Émissions
    Route::resource('emissions', App\Http\Controllers\Admin\EmissionController::class);
    
    // Journaux télévisés
    Route::resource('journaux-televises', App\Http\Controllers\Admin\JournalTeleviseController::class);
    
    // Sports
    Route::resource('sports', App\Http\Controllers\Admin\SportController::class);
    
    // Régions
    Route::resource('regions', App\Http\Controllers\Admin\RegionController::class);
    
    // À la une
    Route::resource('a-la-une', App\Http\Controllers\Admin\ALaUneController::class);
    
    // Communiqués du Conseil des Ministres
    Route::resource('communiques', App\Http\Controllers\Admin\CommuniqueConseilMinistreController::class);
    
    // Upload de fichiers
    Route::post('upload', [App\Http\Controllers\Admin\FileUploadController::class, 'upload'])->name('upload');
    Route::post('upload-from-url', [App\Http\Controllers\Admin\FileUploadController::class, 'uploadFromUrl'])->name('upload.from-url');
    Route::delete('upload', [App\Http\Controllers\Admin\FileUploadController::class, 'delete'])->name('upload.delete');
});

// Routes d'authentification existantes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia\Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
