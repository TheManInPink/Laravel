<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class Emission extends Model
{
    use HasFactory;

    protected $fillable = [
        'titre',
        'slug',
        'contenu',
        'description',
        'animateur',
        'region_id',
        'radio_id',
        'type_chaine',
        'audio_path',
        'audio_url',
        'video_path',
        'video_url',
        'date_emission',
        'heure_emission',
        'is_replay',
        'is_live',
        'is_active',
        'views',
    ];

    protected $casts = [
        'date_emission' => 'date',
        'heure_emission' => 'datetime',
        'is_replay' => 'boolean',
        'is_live' => 'boolean',
        'is_active' => 'boolean',
        'views' => 'integer',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($emission) {
            if (empty($emission->slug)) {
                $emission->slug = Str::slug($emission->titre);
            }
        });
    }

    /**
     * Get the region that owns the emission.
     */
    public function region(): BelongsTo
    {
        return $this->belongsTo(Region::class);
    }

    /**
     * Get the radio that owns the emission.
     */
    public function radio(): BelongsTo
    {
        return $this->belongsTo(Radio::class);
    }

    /**
     * Get the audio URL (from path or URL).
     */
    public function getAudioUrlAttribute(): ?string
    {
        if (!empty($this->attributes['audio_url'] ?? null)) {
            return $this->attributes['audio_url'];
        }

        if (!empty($this->attributes['audio_path'] ?? null)) {
            return asset('storage/' . $this->attributes['audio_path']);
        }

        return null;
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
     * Scope a query to only include active emissions.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
