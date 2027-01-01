<?php

use App\Http\Controllers\AllergenController;
use Illuminate\Support\Facades\Route;

Route::apiResource('allergens', AllergenController::class);
