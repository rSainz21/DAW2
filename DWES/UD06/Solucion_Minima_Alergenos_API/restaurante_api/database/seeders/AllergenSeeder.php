<?php

namespace Database\Seeders;

use App\Models\Allergen;
use Illuminate\Database\Seeder;

class AllergenSeeder extends Seeder
{
    public function run(): void
    {
        $names = [
            'Gluten',
            'Huevo',
            'Nueces',
            'Lactosa',
        ];

        foreach ($names as $name) {
            Allergen::create([
                'name' => $name,
            ]);
        }
    }
}
