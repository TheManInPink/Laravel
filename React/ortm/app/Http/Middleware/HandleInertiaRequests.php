<?php

namespace App\Http\Middleware;

use App\Models\ALaUne;
use App\Models\CommuniqueConseilMinistre;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            // Partage des données "À la une" sur toutes les pages
            'aLaUne' => ALaUne::active()->orderBy('ordre')->get()->toArray(),
            // Partage des communiqués du Conseil des Ministres sur toutes les pages (cache 5 minutes)
            'communiques' => Cache::remember('communiques.global', 300, function () {
                return CommuniqueConseilMinistre::active()
                    ->orderedByDate()
                    ->take(5)
                    ->get()
                    ->toArray();
            }),
        ];
    }
}
