<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::create(['name'=>'teclao','price'=>24.55,'stock'=>23]);
        Product::create(['name'=>'raton','price'=>12.34,'stock'=>21]);
        Product::create(['name'=>'altavo','price'=>100.99,'stock'=>3]);
    }
}
