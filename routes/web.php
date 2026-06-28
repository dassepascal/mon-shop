<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ShopController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\NewsletterController;

Route::get('/', [ShopController::class, 'index'])->name('home');

Route::prefix('cart')->name('cart.')->group(function () {
    Route::post('/add', [CartController::class, 'add'])->name('add');
    Route::delete('/remove/{id}', [CartController::class, 'remove'])->name('remove');
});

Route::post('/newsletter', [NewsletterController::class, 'store'])->name('newsletter.store');
