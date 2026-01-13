<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Media extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'chemin',
        'url',
        'type',
        'mime_type',
        'taille',
        'mediable_type',
        'mediable_id',
    ];

    protected $casts = [
        'taille' => 'integer',
    ];

    /**
     * Get the owning mediable model.
     */
    public function mediable()
    {
        return $this->morphTo();
    }

    /**
     * Get the media URL (from path or URL).
     */
    public function getMediaUrlAttribute(): ?string
    {
        if (!empty($this->attributes['url'] ?? null)) {
            return $this->attributes['url'];
        }

        if (!empty($this->attributes['chemin'] ?? null)) {
            return asset('storage/' . $this->attributes['chemin']);
        }

        return null;
    }
}
