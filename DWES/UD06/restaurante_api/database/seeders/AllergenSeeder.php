<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Allergen;

class AllergenSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $names=['Gluten','Huevos','Nueces','Lactosa'];

        foreach($names as $name){
            Allergen::create(['name'=>$name]);
        }
    }
}
