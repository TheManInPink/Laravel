<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CommuniqueConseilMinistre extends Model
{
    use HasFactory;

    protected $table = 'communiques_conseil_ministeres';

    protected $fillable = [
        'titre',
        'contenu',
        'logo_path',
        'logo_url',
        'date',
        'jour',
        'mois',
        'annee',
        'is_active',
    ];

    protected $casts = [
        'date' => 'date',
        'is_active' => 'boolean',
        'jour' => 'integer',
        'mois' => 'integer',
        'annee' => 'integer',
    ];

    /**
     * Get the logo URL (from path or URL).
     */
    public function getLogoUrlAttribute(): ?string
    {
        if (!empty($this->attributes['logo_url'] ?? null)) {
            return $this->attributes['logo_url'];
        }

        if (!empty($this->attributes['logo_path'] ?? null)) {
            return asset('storage/' . $this->attributes['logo_path']);
        }

        return null;
    }

    /**
     * Scope a query to only include active communiqués.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope a query ordered by date.
     */
    public function scopeOrderedByDate($query)
    {
        return $query->orderBy('annee', 'desc')
            ->orderBy('mois', 'desc')
            ->orderBy('jour', 'desc');
    }
}
