<?php

namespace App\Policies;

use App\Models\Region;
use App\Models\User;

class RegionPolicy
{
    public function viewAny(User $user): bool
    {
        return true; // Tout le monde peut voir les régions
    }

    public function view(User $user, Region $region): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->isSuperAdmin(); // Seul le super-admin peut créer des régions
    }

    public function update(User $user, Region $region): bool
    {
        return $user->isSuperAdmin();
    }

    public function delete(User $user, Region $region): bool
    {
        return $user->isSuperAdmin();
    }
}
