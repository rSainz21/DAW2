<?php

namespace App\Http\Controllers;

use App\Models\Car;
use Illuminate\Http\Request;

class CarController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $car=Car::all();
        return response()->json($car);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data=$request->validate([
            'brand'=>['required','string','min:2','max:40'],
            'price'=>['required','numeric','min:0'],
            'year'=>['required','integer','min:1950']
        ]);
        $car=Car::create($data);

        return response()->json($car);
    }

    /**
     * Display the specified resource.
     */
    public function show(Car $car)
    {
        return response()->json($car);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Car $car)
    {
        $data=$request->validate([
            'brand'=>['required','string','min:2','max:40'],
            'price'=>['required','numeric','min:0'],
            'year'=>['required','integer','min:1950']
        ]);
        $car->update($data);

        return response()->json($car);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Car $car)
    {
        $car->delete();

        return response()->json(['message'=>'Se a borrao el coche']);
    }
}
