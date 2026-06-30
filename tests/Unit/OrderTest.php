<?php

use App\Models\Order;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('isPaid retourne true quand le statut est paid', function () {
    $order = Order::factory()->paid()->create();

    expect($order->isPaid())->toBeTrue();
});

it('isPaid retourne false quand le statut est pending', function () {
    $order = Order::factory()->create(['status' => 'pending']);

    expect($order->isPaid())->toBeFalse();
});

it('appartient à un utilisateur', function () {
    $user  = \App\Models\User::factory()->create();
    $order = Order::factory()->forUser($user)->create();

    expect($order->user->id)->toBe($user->id);
});
