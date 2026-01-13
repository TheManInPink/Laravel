<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Emission;
use App\Models\JournalTelevise;
use App\Models\Sport;
use App\Models\ALaUne;
use App\Models\CommuniqueConseilMinistre;
use App\Models\Newsletter;
use App\Models\AdminLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // Statistiques avec cache
        $stats = Cache::remember('admin.dashboard.stats', 300, function () {
            return [
                'articles' => Article::count(),
                'emissions' => Emission::count(),
                'journaux' => JournalTelevise::count(),
                'sports' => Sport::count(),
                'a_la_une' => ALaUne::where('is_active', true)->count(),
                'communiques' => CommuniqueConseilMinistre::count(),
                'newsletter' => Newsletter::where('is_active', true)->count(),
                'recent_logs' => AdminLog::with('user')->latest()->take(10)->get(),
            ];
        });

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
        ]);
    }
}
