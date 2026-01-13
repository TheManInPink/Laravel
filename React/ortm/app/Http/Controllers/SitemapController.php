<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Emission;
use App\Models\JournalTelevise;
use App\Models\Sport;
use App\Models\Region;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Cache;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $sitemap = Cache::remember('sitemap.xml', 3600, function () {
            $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
            $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

            // Page d'accueil
            $xml .= $this->urlElement(url('/'), now(), 'daily', '1.0');

            // Pages principales
            $xml .= $this->urlElement(url('/journaux'), now()->subDay(), 'daily', '0.8');
            $xml .= $this->urlElement(url('/actualites'), now()->subDay(), 'daily', '0.9');
            $xml .= $this->urlElement(url('/emissions'), now()->subDay(), 'daily', '0.8');
            $xml .= $this->urlElement(url('/regions'), now()->subDay(), 'weekly', '0.7');
            $xml .= $this->urlElement(url('/sport'), now()->subDay(), 'daily', '0.8');
            $xml .= $this->urlElement(url('/direction'), now()->subWeek(), 'weekly', '0.6');

            // Articles
            $articles = Article::where('is_published', true)
                ->orderBy('created_at', 'desc')
                ->get();
            foreach ($articles as $article) {
                $xml .= $this->urlElement(
                    url("/actualites/{$article->slug}"),
                    $article->updated_at,
                    'weekly',
                    '0.7'
                );
            }

            // Émissions
            $emissions = Emission::where('is_active', true)->get();
            foreach ($emissions as $emission) {
                $xml .= $this->urlElement(
                    url("/emissions/{$emission->slug}"),
                    $emission->updated_at,
                    'weekly',
                    '0.6'
                );
            }

            // Journaux télévisés
            $journaux = JournalTelevise::where('is_active', true)->get();
            foreach ($journaux as $journal) {
                $xml .= $this->urlElement(
                    url("/journaux/{$journal->slug}"),
                    $journal->updated_at,
                    'daily',
                    '0.7'
                );
            }

            // Sports
            $sports = Sport::where('is_published', true)->get();
            foreach ($sports as $sport) {
                $xml .= $this->urlElement(
                    url("/sport/{$sport->slug}"),
                    $sport->updated_at,
                    'weekly',
                    '0.6'
                );
            }

            // Régions
            $regions = Region::all();
            foreach ($regions as $region) {
                $xml .= $this->urlElement(
                    url("/regions/{$region->slug}"),
                    $region->updated_at,
                    'weekly',
                    '0.6'
                );
            }

            $xml .= '</urlset>';

            return $xml;
        });

        return response($sitemap, 200)
            ->header('Content-Type', 'application/xml');
    }

    private function urlElement(string $url, $lastmod, string $changefreq, string $priority): string
    {
        $lastmodFormatted = $lastmod instanceof \DateTimeInterface
            ? $lastmod->format('Y-m-d')
            : now()->format('Y-m-d');

        return "  <url>\n" .
            "    <loc>" . htmlspecialchars($url) . "</loc>\n" .
            "    <lastmod>{$lastmodFormatted}</lastmod>\n" .
            "    <changefreq>{$changefreq}</changefreq>\n" .
            "    <priority>{$priority}</priority>\n" .
            "  </url>\n";
    }
}
