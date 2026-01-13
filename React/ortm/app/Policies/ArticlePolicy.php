<?php

namespace App\Policies;

use App\Models\Article;
use App\Models\User;

class ArticlePolicy
{
    /**
     * Determine if the user can view any articles.
     */
    public function viewAny(User $user): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine if the user can view the article.
     */
    public function view(User $user, Article $article): bool
    {
        return true; // Tout le monde peut voir les articles publiés
    }

    /**
     * Determine if the user can create articles.
     */
    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine if the user can update the article.
     */
    public function update(User $user, Article $article): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine if the user can delete the article.
     */
    public function delete(User $user, Article $article): bool
    {
        return $user->isSuperAdmin();
    }

    /**
     * Determine if the user can restore the article.
     */
    public function restore(User $user, Article $article): bool
    {
        return $user->isSuperAdmin();
    }

    /**
     * Determine if the user can permanently delete the article.
     */
    public function forceDelete(User $user, Article $article): bool
    {
        return $user->isSuperAdmin();
    }
}
