<?php

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('redirige vers le panier si le panier est vide', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post(route('checkout.store'));

    $response->assertRedirect(route('cart.show'));
    $response->assertSessionHas('error');
});

it('ignore les produits inactifs du panier', function () {
    $user    = User::factory()->create();
    $product = Product::factory()->inactive()->create(['price' => 25.00]);

    $this->withSession(['cart' => [
        $product->id => ['name' => $product->name, 'price' => 25.00, 'quantity' => 1],
    ]]);

    // Stripe n'est pas appelé car le panier devient vide après filtrage
    $response = $this->actingAs($user)->post(route('checkout.store'));

    $response->assertRedirect(route('cart.show'));
    $response->assertSessionHas('error');
});

it('page de succès charge la commande via session_id Stripe', function () {
    $order = Order::factory()->create([
        'stripe_session_id' => 'cs_test_abc123',
        'status'            => 'pending',
    ]);

    $response = $this->get(route('checkout.success', ['session_id' => 'cs_test_abc123']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('CheckoutSuccess', false)
        ->where('order.id', $order->id)
    );
});

it('cancel redirige vers le panier avec un message d\'erreur', function () {
    $response = $this->get(route('checkout.cancel'));

    $response->assertRedirect(route('cart.show'));
    $response->assertSessionHas('error');
});

it('le webhook rejette une signature invalide', function () {
    $response = $this->postJson(route('checkout.webhook'), [], [
        'Stripe-Signature' => 'invalide',
    ]);

    $response->assertStatus(400);
});
