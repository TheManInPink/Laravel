<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class JournalTelevise extends Model
{
    use HasFactory;

    protected $table = 'journaux_televises';

    protected $fillable = [
        'nom',
        'slug',
        'heure_diffusion',
        'chaine',
        'description',
        'video_path',
        'video_url',
        'date_diffusion',
        'is_live',
        'is_active',
        'ordre',
    ];

    protected $casts = [
        'date_diffusion' => 'date',
        'is_live' => 'boolean',
        'is_active' => 'boolean',
        'ordre' => 'integer',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($journal) {
            if (empty($journal->slug)) {
                $journal->slug = Str::slug($journal->nom);
            }
        });
    }

    /**
     * Get the video URL (from path or URL).
     */
    public function getVideoUrlAttribute(): ?string
    {
        if (!empty($this->attributes['video_url'] ?? null)) {
            return $this->attributes['video_url'];
        }

        if (!empty($this->attributes['video_path'] ?? null)) {
            return asset('storage/' . $this->attributes['video_path']);
        }

        return null;
    }

    /**
     * Scope a query to only include active journals.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('ordre');
    }

    /**
     * Scope a query for today's journals.
     */
    public function scopeToday($query)
    {
        return $query->whereDate('date_diffusion', today());
    }
}
