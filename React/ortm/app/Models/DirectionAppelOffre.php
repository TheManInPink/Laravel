<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class DirectionAppelOffre extends Model
{
    use HasFactory;

    protected $fillable = [
        'titre',
        'slug',
        'description',
        'reference',
        'date_publication',
        'date_limite',
        'fichier_path',
        'fichier_url',
        'is_active',
    ];

    protected $casts = [
        'date_publication' => 'date',
        'date_limite' => 'date',
        'is_active' => 'boolean',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($appel) {
            if (empty($appel->slug)) {
                $appel->slug = Str::slug($appel->titre);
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
     * Scope a query to only include active appels.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
