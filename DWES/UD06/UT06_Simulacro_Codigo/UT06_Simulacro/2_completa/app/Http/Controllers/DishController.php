<?php

namespace App\Http\Controllers;

use App\Models\Allergen;
use App\Models\Dish;
use Illuminate\Http\Request;

class DishController extends Controller
{
    public function index()
    {
        $dishes = Dish::orderBy('name')->get();

        return view('dishes.index', compact('dishes'));
    }

    public function create()
    {
        $allergens = Allergen::orderBy('name')->get();

        return view('dishes.create', compact('allergens'));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'price' => ['required', 'numeric', 'min:0'],
            'allergens' => ['nullable', 'array'],
        ]);

        $dish = Dish::create([
            'name' => $data['name'],
            'price' => $data['price'],
        ]);

        $dish->allergens()->sync($data['allergens'] ?? []);

        return redirect()->route('dishes.index')->with('message', 'Plato creado');
    }

    public function show(Dish $dish)
    {
        return view('dishes.show', compact('dish'));
    }

    public function edit(Dish $dish)
    {
        $allergens = Allergen::orderBy('name')->get();

        return view('dishes.edit', compact('dish', 'allergens'));
    }

    public function update(Request $request, Dish $dish)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'price' => ['required', 'numeric', 'min:0'],
            'allergens' => ['nullable', 'array'],
        ]);

        $dish->update([
            'name' => $data['name'],
            'price' => $data['price'],
        ]);

        $dish->allergens()->sync($data['allergens'] ?? []);

        return redirect()->route('dishes.index')->with('message', 'Plato actualizado');
    }

    public function destroy(Dish $dish)
    {
        $dish->delete();

        return redirect()->route('dishes.index')->with('message', 'Plato eliminado');
    }
}
