<?php

namespace App\Http\Controllers;

use App\Models\Dish;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::orderBy('ordered_at', 'desc')->get();

        return view('orders.index', compact('orders'));
    }

    public function store(Request $request, Dish $dish)
    {
        $data = $request->validate([
            'client_name' => ['required', 'string', 'min:2', 'max:100'],
        ]);

        Order::create([
            'dish_codigo' => $dish->codigo,
            'client_name' => $data['client_name'],
            'ordered_at' => now(),
        ]);

        return redirect()->route('dishes.index')->with('message', 'Pedido realizado');
    }
}
