<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Radio extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'slug',
        'description',
        'stream_url',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($radio) {
            if (empty($radio->slug)) {
                $radio->slug = Str::slug($radio->nom);
            }
        });
    }

    /**
     * Get the emissions for the radio.
     */
    public function emissions(): HasMany
    {
        return $this->hasMany(EmissionRadio::class);
    }

    /**
     * Scope a query to only include active radios.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
