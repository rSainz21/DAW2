<?php

namespace Database\Seeders;

use App\Models\Material;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MaterialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Material::create(['name'=>'Esterilla', 'stock'=>20]);
        Material::create(['name'=>'botella','stock'=>12]);
        Material::create(['name'=>'Toalla', 'stock'=>45]);
        Material::create(['name'=>'mancuerna', 'stock'=>56]);
    }
}
