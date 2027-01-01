<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Allergen;

class AllergenController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $allergens=Allergen::all();
        return response()->json($allergens);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data=$request->validate([
            'name'=>['required', 'string', 'min:2', 'max:50']
        ]);

        $allergen=Allergen::create($data);
        return response()->json($allergen, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Allergen $allergen)
    {
        return response()->json($allergen);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Allergen $allergen)
    {
        $data=$request->validate([
            'name'=>['required','string','min:2','max:50']
        ]);

        $allergen->update($data);
        return response()->json($allergen);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Allergen $allergen)
    {
        $allergen->delete();
        return response()->json(['message'=>'Allergeno eliminao']);
    }
}
