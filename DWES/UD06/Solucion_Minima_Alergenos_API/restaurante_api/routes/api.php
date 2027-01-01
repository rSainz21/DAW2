<?php

use App\Http\Controllers\AllergenController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Esta ruta la crea sola "php artisan install:api"; se puede dejar o borrar.
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Las 5 rutas de la API de alérgenos (Laravel les añade el prefijo /api)
Route::apiResource('allergens', AllergenController::class);
