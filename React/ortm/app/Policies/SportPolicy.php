<?php

namespace App\Policies;

use App\Models\Sport;
use App\Models\User;

class SportPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin();
    }

    public function view(User $user, Sport $sport): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    public function update(User $user, Sport $sport): bool
    {
        return $user->isAdmin();
    }

    public function delete(User $user, Sport $sport): bool
    {
        return $user->isSuperAdmin();
    }
}
