<?php

namespace Database\Seeders;

use App\Models\Pet;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PetSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Pet::create(['name'=>'Luna','age'=>4,'notes'=>'alergica al pollo']);
        Pet::create(['name'=>'toby','age'=>9]);
        Pet::create(['name'=>'Nube','age'=>1]);
    }
}
