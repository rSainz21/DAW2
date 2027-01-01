<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $product=Product::all();
        return response()->json($product);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data=$request->validate([
            'name'=>['required', 'string', 'min:3', 'max:50'],
            'price'=>['required', 'numeric', 'min:0'],
            'stock'=>['required', 'integer', 'min:0']
        ]);
        $product=Product::create($data);

        return response()->json($product);
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return response()->json($product);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $data=$request->validate([
            'name'=>['required','string','min:3','max:50'],
            'price'=>['required','numeric','min:0'],
            'stock'=>['required','integer','min:0']
        ]);
        $product->update($data);

        return response()->json($product);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        $product->delete();

        return response()->json(['message'=>'Se ha borraooo']);
    }
}
