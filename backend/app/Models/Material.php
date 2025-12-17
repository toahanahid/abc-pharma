<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Material extends Model
{
    protected $fillable = [
        'name',
        'code',
        'unit',
        'stock_quantity',
        'min_stock_level',
    ];

    public function materialConsumptions()
    {
        return $this->hasMany(MaterialConsumption::class);
    }
}
