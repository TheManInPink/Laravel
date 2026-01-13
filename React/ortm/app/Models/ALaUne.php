<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ALaUne extends Model
{
    use HasFactory;

    protected $table = 'a_la_une';

    protected $fillable = [
        'titre',
        'description',
        'lien',
        'is_active',
        'ordre',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'ordre' => 'integer',
    ];

    /**
     * Scope a query to only include active items.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('ordre');
    }
}
