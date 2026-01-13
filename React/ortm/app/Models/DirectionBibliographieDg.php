<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DirectionBibliographieDg extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'prenom',
        'titre',
        'date_debut',
        'date_fin',
        'biographie',
        'photo_path',
        'photo_url',
        'is_actuel',
        'is_active',
        'ordre',
    ];

    protected $casts = [
        'date_debut' => 'date',
        'date_fin' => 'date',
        'is_actuel' => 'boolean',
        'is_active' => 'boolean',
        'ordre' => 'integer',
    ];

    /**
     * Get full name.
     */
    public function getNomCompletAttribute(): string
    {
        return trim($this->prenom . ' ' . $this->nom);
    }

    /**
     * Get the photo URL (from path or URL).
     */
    public function getPhotoUrlAttribute(): ?string
    {
        if (!empty($this->attributes['photo_url'] ?? null)) {
            return $this->attributes['photo_url'];
        }

        if (!empty($this->attributes['photo_path'] ?? null)) {
            return asset('storage/' . $this->attributes['photo_path']);
        }

        return null;
    }

    /**
     * Scope a query to only include active DG.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('ordre');
    }

    /**
     * Scope a query to get current DG.
     */
    public function scopeActuel($query)
    {
        return $query->where('is_actuel', true)->where('is_active', true);
    }
}
