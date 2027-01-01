<?php

namespace Database\Seeders;

use App\Models\Car;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CarSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Car::create(['brand'=>'seat','price'=>21000.99,'year'=>2017]);
        Car::create(['brand'=>'renault','price'=>23500.00,'year'=>2019]);
        Car::create(['brand'=>'volkswagen','price'=>31800.00,'year'=>2022]);
    }
}
