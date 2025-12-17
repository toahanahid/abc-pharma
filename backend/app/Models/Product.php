<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'name',
        'code',
        'description',
        'unit',
        'standard_batch_size',
        'active',
    ];

    protected $casts = [
        'active' => 'boolean',
    ];

    public function productions()
    {
        return $this->hasMany(Production::class);
    }
}
