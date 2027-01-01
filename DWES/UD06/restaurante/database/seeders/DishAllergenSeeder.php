<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Dish;

class DishAllergenSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Dish::find(1)->allergens()->attach([1,2]);
        Dish::find(2)->allergens()->attach([3]);
        Dish::find(3)->allergens()->attach([1,2]);
    }
}
