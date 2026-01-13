<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DirectionResultatDef extends Model
{
    use HasFactory;

    protected $fillable = [
        'region_id',
        'sous_region_id',
        'filiere',
        'annee',
        'fichier_path',
        'fichier_url',
        'is_active',
        'downloads',
    ];

    protected $casts = [
        'annee' => 'integer',
        'is_active' => 'boolean',
        'downloads' => 'integer',
    ];

    /**
     * Get the region that owns the result.
     */
    public function region(): BelongsTo
    {
        return $this->belongsTo(Region::class);
    }

    /**
     * Get the sous region that owns the result.
     */
    public function sousRegion(): BelongsTo
    {
        return $this->belongsTo(SousRegion::class);
    }

    /**
     * Get the file URL (from path or URL).
     */
    public function getFileUrlAttribute(): ?string
    {
        if (!empty($this->attributes['fichier_url'] ?? null)) {
            return $this->attributes['fichier_url'];
        }

        if (!empty($this->attributes['fichier_path'] ?? null)) {
            return asset('storage/' . $this->attributes['fichier_path']);
        }

        return null;
    }

    /**
     * Increment download count.
     */
    public function incrementDownloads(): void
    {
        $this->increment('downloads');
    }

    /**
     * Scope a query to only include active results.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
