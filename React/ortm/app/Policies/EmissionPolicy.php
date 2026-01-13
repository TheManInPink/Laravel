<?php

namespace App\Policies;

use App\Models\Emission;
use App\Models\User;

class EmissionPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin();
    }

    public function view(User $user, Emission $emission): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    public function update(User $user, Emission $emission): bool
    {
        return $user->isAdmin();
    }

    public function delete(User $user, Emission $emission): bool
    {
        return $user->isSuperAdmin();
    }

    public function restore(User $user, Emission $emission): bool
    {
        return $user->isSuperAdmin();
    }

    public function forceDelete(User $user, Emission $emission): bool
    {
        return $user->isSuperAdmin();
    }
}
