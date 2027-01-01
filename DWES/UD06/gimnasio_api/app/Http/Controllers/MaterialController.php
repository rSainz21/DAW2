<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Material;

class MaterialController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $materials=Material::all();
        return response()->json($materials);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data=$request->validate([
            'name'=>['required', 'string', 'min:3', 'max:60'],
            'stock'=>['required', 'integer', 'min:0']
        ]);
        $material=Material::create($data);
        return response()->json($material, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Material $material)
    {
        return response()->json($material);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Material $material)
    {
        $data=$request->validate([
            'name'=>['required', 'string', 'min:3', 'max:60'],
            'stock'=>['required', 'integer', 'min:0']
        ]);

        $material->update($data);
        return response()->json($material);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Material $material)
    {
        $material->delete();
        return response()->json(['message'=>'Material eliminado']);
    }
}
