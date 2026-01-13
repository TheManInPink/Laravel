<?php

namespace App\Policies;

use App\Models\JournalTelevise;
use App\Models\User;

class JournalTelevisePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin();
    }

    public function view(User $user, JournalTelevise $journalTelevise): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    public function update(User $user, JournalTelevise $journalTelevise): bool
    {
        return $user->isAdmin();
    }

    public function delete(User $user, JournalTelevise $journalTelevise): bool
    {
        return $user->isSuperAdmin();
    }
}
