<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

#[Fillable(['name'])]
class Allergen extends Model
{
    protected $table = 'alergenos';

    public function dishes(): BelongsToMany
    {
        return $this->belongsToMany(Dish::class);
    }
}
