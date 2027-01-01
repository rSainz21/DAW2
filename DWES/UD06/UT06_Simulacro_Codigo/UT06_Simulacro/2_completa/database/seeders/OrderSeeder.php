<?php

namespace Database\Seeders;

use App\Models\Order;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        foreach (range(1, 6) as $i) {
            Order::create([
                'dish_codigo' => 1,
                'client_name' => 'Cliente ' . $i,
                'ordered_at' => now(),
            ]);
        }

        Order::create([
            'dish_codigo' => 2,
            'client_name' => 'Ana',
            'ordered_at' => now(),
        ]);
    }
}
