<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function show(): Response
    {
        $cart = session()->get('cart', []);
        $items = collect($cart)->map(fn ($item, $id) => array_merge($item, ['id' => (int) $id]))->values();
        $total = $items->sum(fn ($i) => $i['price'] * $i['quantity']);

        return Inertia::render('Cart', ['items' => $items, 'total' => $total]);
    }

    public function add(Request $request): RedirectResponse
    {
        $request->validate([
            'product_id'   => 'required|integer',
            'product_name' => 'required|string',
            'price'        => 'required|numeric',
        ]);

        $cart = session()->get('cart', []);
        $id   = $request->product_id;

        if (isset($cart[$id])) {
            $cart[$id]['quantity']++;
        } else {
            $cart[$id] = [
                'name'     => $request->product_name,
                'price'    => $request->price,
                'quantity' => 1,
            ];
        }

        session()->put('cart', $cart);

        return back()->with('cart_success', "« {$request->product_name} » ajouté au panier.");
    }

    public function update(Request $request, int $id): RedirectResponse
    {
        $request->validate([
            'quantity' => 'required|integer|min:1|max:99',
        ]);

        $cart = session()->get('cart', []);

        if (isset($cart[$id])) {
            $cart[$id]['quantity'] = (int) $request->quantity;
            session()->put('cart', $cart);
        }

        return back();
    }

    public function remove(int $id): RedirectResponse
    {
        $cart = session()->get('cart', []);
        unset($cart[$id]);
        session()->put('cart', $cart);

        return back();
    }
}
