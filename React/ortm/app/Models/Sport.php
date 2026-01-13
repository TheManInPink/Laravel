<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class Sport extends Model
{
    use HasFactory;

    protected $fillable = [
        'titre',
        'slug',
        'contenu',
        'type',
        'categorie',
        'image_path',
        'image_url',
        'video_path',
        'video_url',
        'emission_id',
        'date',
        'is_published',
        'published_at',
        'user_id',
        'views',
    ];

    protected $casts = [
        'date' => 'date',
        'is_published' => 'boolean',
        'published_at' => 'datetime',
        'views' => 'integer',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($sport) {
            if (empty($sport->slug)) {
                $sport->slug = Str::slug($sport->titre);
            }
        });
    }

    /**
     * Get the emission that owns the sport.
     */
    public function emission(): BelongsTo
    {
        return $this->belongsTo(Emission::class);
    }

    /**
     * Get the user that created the sport.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the image URL (from path or URL).
     */
    public function getImageUrlAttribute(): ?string
    {
        if (!empty($this->attributes['image_url'] ?? null)) {
            return $this->attributes['image_url'];
        }

        if (!empty($this->attributes['image_path'] ?? null)) {
            return asset('storage/' . $this->attributes['image_path']);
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
     * Scope a query to only include published sports.
     */
    public function scopePublished($query)
    {
        return $query->where('is_published', true)
            ->where('published_at', '<=', now());
    }
}
