<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ShopController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\NewsletterController;
use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\StockController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CheckoutController;

// ── Auth client ─────────────────────────────────────────────────
Route::get('/login',    [AuthController::class, 'showLogin'])->name('login');
Route::post('/login',   [AuthController::class, 'login'])->name('login.post');
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register',[AuthController::class, 'register'])->name('register.post');
Route::post('/logout',  [AuthController::class, 'logout'])->name('logout');

// ── Boutique publique ───────────────────────────────────────────
Route::get('/', [ShopController::class, 'index'])->name('home');

Route::prefix('cart')->name('cart.')->group(function () {
    Route::get('/',            [CartController::class, 'show'])->name('show');
    Route::post('/add',        [CartController::class, 'add'])->name('add');
    Route::patch('/update/{id}', [CartController::class, 'update'])->name('update');
    Route::delete('/remove/{id}', [CartController::class, 'remove'])->name('remove');
});

Route::post('/checkout',          [CheckoutController::class, 'store'])->name('checkout.store');
Route::get('/checkout/success',   [CheckoutController::class, 'success'])->name('checkout.success');
Route::get('/checkout/cancel',    [CheckoutController::class, 'cancel'])->name('checkout.cancel');
Route::post('/checkout/webhook',  [CheckoutController::class, 'webhook'])->name('checkout.webhook');

Route::post('/newsletter', [NewsletterController::class, 'store'])->name('newsletter.store');

// ── Admin auth ──────────────────────────────────────────────────
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login',  [AdminAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminAuthController::class, 'login'])->name('login.post');
    Route::post('/logout',[AdminAuthController::class, 'logout'])->name('logout');

    // ── Admin protégé ───────────────────────────────────────────
    Route::middleware('admin')->group(function () {
        Route::get('/',             [DashboardController::class, 'index'])->name('dashboard');
        Route::resource('products', ProductController::class);
        Route::resource('categories', CategoryController::class)
            ->only(['index', 'store', 'update', 'destroy']);
        Route::get('stock',              [StockController::class, 'index'])->name('stock.index');
        Route::put('stock/{stock}',      [StockController::class, 'update'])->name('stock.update');
    });
});
