<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Order;

class OrderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach (range(1,6) as $i){
            Order::create([
                'dish_codigo'=>1,
                'client_name'=>'Cliente ' . $i,
                'ordered_at'=>now()
            ]);
        }

        Order::create([
            'dish_codigo'=>2,
            'client_name'=>'Ana',
            'ordered_at'=>now()
        ]);
    }
}
