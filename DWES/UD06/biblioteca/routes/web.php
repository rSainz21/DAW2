<?php
use App\Http\Controllers\AcercaController;
use App\Http\Controllers\PaginaController;
use Illuminate\Support\Facades\Route;
Route::get('/', [PaginaController::class, 'inicio'])->name('inicio');
Route::get('/saludo/{nombre}', [PaginaController::class, 'saludo'])->name('saludo');
Route::get('/acerca', AcercaController::class)->name('acerca');
