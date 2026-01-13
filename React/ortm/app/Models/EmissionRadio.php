<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class EmissionRadio extends Model
{
    use HasFactory;

    protected $table = 'emissions_radio';

    protected $fillable = [
        'radio_id',
        'nom',
        'slug',
        'heure_diffusion',
        'description',
        'audio_path',
        'audio_url',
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

        static::creating(function ($emission) {
            if (empty($emission->slug)) {
                $emission->slug = Str::slug($emission->nom);
            }
        });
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
     * Scope a query to only include active emissions.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('ordre');
    }
}
