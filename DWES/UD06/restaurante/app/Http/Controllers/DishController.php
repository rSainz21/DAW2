<?php

namespace App\Http\Controllers;

use App\Models\Dish;
use App\Models\Allergen;
use Illuminate\Http\Request;

class DishController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $dishes = Dish::orderBy('name')->get();
        return view('dishes.index', compact('dishes'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $allergens = Allergen::orderBy('name')->get();
        return view('dishes.create', compact('allergens'));

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'price' => ['required', 'numeric', 'min:0'],
            'allergens' => ['nullable', 'array']
        ]);

        $dish = Dish::create([
            'name' => $data['name'],
            'price' => $data['price']
        ]);

        $dish->allergens()->sync($data['allergens'] ?? []);
        return redirect()->route('dishes.index')->with('message', 'Plato creado');
    }

    /**
     * Display the specified resource.
     */
    public function show(Dish $dish)
    {
        return view('dishes.show', compact('dish'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Dish $dish)
    {
        $allergens = Allergen::orderBy('name')->get();
        return view('dishes.edit', compact('dish', 'allergens'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Dish $dish)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'price' => ['required', 'numeric', 'min:0'],
            'allergens' => ['nullable', 'array'],
        ]);

        $dish->update([
            'name'=>$data['name'],
            'price'=>$data['price'],
        ]);

        $dish->allergens()->sync($data['allergens']??[]);
        return redirect()->route('dishes.index')->with('message', 'Plato actualizao');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Dish $dish)
    {
        $dish->delete();
        return redirect()->route('dishes.index')->with('message', 'Plato eliminado');
    }
}
