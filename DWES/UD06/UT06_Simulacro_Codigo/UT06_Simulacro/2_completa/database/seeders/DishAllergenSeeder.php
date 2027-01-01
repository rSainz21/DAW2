<?php

namespace Database\Seeders;

use App\Models\Dish;
use Illuminate\Database\Seeder;

class DishAllergenSeeder extends Seeder
{
    public function run(): void
    {
        Dish::find(1)->allergens()->attach([1, 2]); // Croquetas: Gluten y Huevo
        Dish::find(2)->allergens()->attach([3]);    // Ensalada: Nueces
        Dish::find(3)->allergens()->attach([1, 2]); // Tarta: Gluten y Huevo
    }
}
