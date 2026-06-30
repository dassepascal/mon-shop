<?php

use App\Models\Product;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('ajoute un produit au panier', function () {
    $response = $this->post(route('cart.add'), [
        'product_id'   => 1,
        'product_name' => 'Tee-shirt',
        'price'        => 29.99,
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('cart_success');

    $cart = session('cart');
    expect($cart)->toHaveKey(1);
    expect($cart[1]['name'])->toBe('Tee-shirt');
    expect($cart[1]['quantity'])->toBe(1);
});

it('incrémente la quantité si le produit est déjà dans le panier', function () {
    $this->withSession(['cart' => [
        42 => ['name' => 'Polo', 'price' => 39.99, 'quantity' => 1],
    ]]);

    $this->post(route('cart.add'), [
        'product_id'   => 42,
        'product_name' => 'Polo',
        'price'        => 39.99,
    ]);

    expect(session('cart')[42]['quantity'])->toBe(2);
});

it('retire un produit du panier', function () {
    $this->withSession(['cart' => [
        5 => ['name' => 'Casquette', 'price' => 19.99, 'quantity' => 1],
    ]]);

    $response = $this->delete(route('cart.remove', 5));

    $response->assertRedirect();
    expect(session('cart'))->not->toHaveKey(5);
});

it('affiche le panier avec les articles et le total', function () {
    $this->withSession(['cart' => [
        1 => ['name' => 'Tee-shirt', 'price' => 29.99, 'quantity' => 2],
        2 => ['name' => 'Polo',      'price' => 39.99, 'quantity' => 1],
    ]]);

    $response = $this->get(route('cart.show'));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('Cart', false)
        ->has('items', 2)
        ->where('total', 29.99 * 2 + 39.99)
    );
});

it('valide les champs obligatoires à l\'ajout', function () {
    $response = $this->post(route('cart.add'), []);

    $response->assertSessionHasErrors(['product_id', 'product_name', 'price']);
});
