<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class DirectionTarif extends Model
{
    use HasFactory;

    protected $fillable = [
        'titre',
        'slug',
        'description',
        'type_fichier',
        'fichier_path',
        'fichier_url',
        'is_active',
        'downloads',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'downloads' => 'integer',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($tarif) {
            if (empty($tarif->slug)) {
                $tarif->slug = Str::slug($tarif->titre);
            }
        });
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
     * Scope a query to only include active tarifs.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
