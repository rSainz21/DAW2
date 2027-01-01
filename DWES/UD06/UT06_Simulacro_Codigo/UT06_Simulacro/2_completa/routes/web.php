<?php

use App\Http\Controllers\DishController;
use App\Http\Controllers\OrderController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/dishes');

Route::resource('dishes', DishController::class);

Route::post('/dishes/{dish}/order', [OrderController::class, 'store'])->name('dishes.order');
Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
