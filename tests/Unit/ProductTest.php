<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductStock;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('génère un slug automatiquement à la création', function () {
    $category = Category::factory()->create();
    $product = Product::create([
        'category_id' => $category->id,
        'name'        => 'Tee-shirt Bleu',
        'price'       => 29.99,
    ]);

    expect($product->slug)->toBe('tee-shirt-bleu');
});

it('calcule le pourcentage de réduction correctement', function () {
    $product = Product::factory()->make([
        'price'          => 70,
        'original_price' => 100,
    ]);

    expect($product->discount_percent)->toBe(30);
});

it('retourne null comme réduction si pas de prix original', function () {
    $product = Product::factory()->make([
        'price'          => 70,
        'original_price' => null,
    ]);

    expect($product->discount_percent)->toBeNull();
});

it('retourne null si le prix original est inférieur au prix actuel', function () {
    $product = Product::factory()->make([
        'price'          => 100,
        'original_price' => 80,
    ]);

    expect($product->discount_percent)->toBeNull();
});

it('calcule le stock total depuis les entrées de stock', function () {
    $product = Product::factory()->create();
    ProductStock::factory()->create(['product_id' => $product->id, 'quantity' => 10]);
    ProductStock::factory()->create(['product_id' => $product->id, 'quantity' => 5, 'size' => 'L']);

    expect($product->fresh()->load('stocks')->total_stock)->toBe(15);
});

it('retourne le statut "rupture" si stock à zéro', function () {
    $product = Product::factory()->create();
    ProductStock::factory()->create(['product_id' => $product->id, 'quantity' => 0]);

    expect($product->fresh()->load('stocks')->stock_status)->toBe('rupture');
});

it('retourne le statut "alerte" si stock sous le seuil', function () {
    $product = Product::factory()->create();
    ProductStock::factory()->create([
        'product_id'      => $product->id,
        'quantity'        => 3,
        'alert_threshold' => 5,
    ]);

    expect($product->fresh()->load('stocks')->stock_status)->toBe('alerte');
});

it('retourne le statut "ok" si stock suffisant', function () {
    $product = Product::factory()->create();
    ProductStock::factory()->create([
        'product_id'      => $product->id,
        'quantity'        => 20,
        'alert_threshold' => 5,
    ]);

    expect($product->fresh()->load('stocks')->stock_status)->toBe('ok');
});
