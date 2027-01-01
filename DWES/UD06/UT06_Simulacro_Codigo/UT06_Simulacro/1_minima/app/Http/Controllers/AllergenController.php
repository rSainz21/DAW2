<?php

namespace App\Http\Controllers;

use App\Models\Allergen;
use Illuminate\Http\Request;

class AllergenController extends Controller
{
    public function index()
    {
        $allergens = Allergen::all();

        return response()->json($allergens);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:50'],
        ]);

        $allergen = Allergen::create($data);

        return response()->json($allergen, 201);
    }

    public function show(Allergen $allergen)
    {
        return response()->json($allergen);
    }

    public function update(Request $request, Allergen $allergen)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:50'],
        ]);

        $allergen->update($data);

        return response()->json($allergen);
    }

    public function destroy(Allergen $allergen)
    {
        $allergen->delete();

        return response()->json(['message' => 'Alérgeno eliminado']);
    }
}
