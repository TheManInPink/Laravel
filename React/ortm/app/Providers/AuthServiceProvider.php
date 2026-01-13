<?php

namespace App\Providers;

use App\Models\Article;
use App\Models\Emission;
use App\Models\JournalTelevise;
use App\Models\Media;
use App\Models\Region;
use App\Models\Sport;
use App\Policies\ArticlePolicy;
use App\Policies\EmissionPolicy;
use App\Policies\JournalTelevisePolicy;
use App\Policies\MediaPolicy;
use App\Policies\RegionPolicy;
use App\Policies\SportPolicy;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * The policy mappings for the application.
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        Article::class => ArticlePolicy::class,
        Emission::class => EmissionPolicy::class,
        JournalTelevise::class => JournalTelevisePolicy::class,
        Sport::class => SportPolicy::class,
        Region::class => RegionPolicy::class,
        Media::class => MediaPolicy::class,
    ];

    /**
     * Register any authentication / authorization services.
     */
    public function boot(): void
    {
        //
    }
}
