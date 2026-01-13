<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class SousRegion extends Model
{
    use HasFactory;

    protected $fillable = [
        'region_id',
        'nom',
        'slug',
        'description',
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

        static::creating(function ($sousRegion) {
            if (empty($sousRegion->slug)) {
                $sousRegion->slug = Str::slug($sousRegion->nom);
            }
        });
    }

    /**
     * Get the region that owns the sous region.
     */
    public function region(): BelongsTo
    {
        return $this->belongsTo(Region::class);
    }
}
