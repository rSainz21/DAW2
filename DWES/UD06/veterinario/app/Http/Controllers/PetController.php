<?php

namespace App\Http\Controllers;

use App\Models\Pet;
use Illuminate\Http\Request;

class PetController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $pet=Pet::all();

        return response()->json($pet);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data=$request->validate([
            'name'=>['required','string','min:3','max:50'],
            'age'=>['required','integer','min:0'],
            'notes'=>['nullable','string','min:1','max:200']
        ]);
        $pet=Pet::create($data);

        return response()->json($pet);
    }

    /**
     * Display the specified resource.
     */
    public function show(Pet $pet)
    {
        return response()->json($pet);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Pet $pet)
    {
        $data=$request->validate([
            'name'=>['required','string','min:3','max:50'],
            'age'=>['required','integer','min:0'],
            'notes'=>['nullable','string','min:1','max:200']
        ]);
        $pet->update($data);

        return response()->json($pet);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Pet $pet)
    {
        $pet->delete();
        
        return response()->json(['message'=>'Se a bporrao la mascotilla']);
    }
}
