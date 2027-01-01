<?php

namespace App\Http\Controllers;

use App\Models\Allergen;
use Illuminate\Http\Request;

class AllergenController extends Controller
{
    // GET /api/allergens: lista todos los alérgenos
    public function index()
    {
        $allergens = Allergen::all();

        return response()->json($allergens);
    }

    // POST /api/allergens: crea un alérgeno
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:50'],
        ]);

        $allergen = Allergen::create($data);

        return response()->json($allergen, 201);
    }

    // GET /api/allergens/{allergen}: muestra un alérgeno (404 si no existe)
    public function show(Allergen $allergen)
    {
        return response()->json($allergen);
    }

    // PUT /api/allergens/{allergen}: modifica el nombre
    public function update(Request $request, Allergen $allergen)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:50'],
        ]);

        $allergen->update($data);

        return response()->json($allergen);
    }

    // DELETE /api/allergens/{allergen}: elimina el alérgeno
    public function destroy(Allergen $allergen)
    {
        $allergen->delete();

        return response()->json([
            'message' => 'Alérgeno eliminado',
        ]);
    }
}
