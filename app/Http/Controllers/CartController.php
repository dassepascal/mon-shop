<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;

class CartController extends Controller
{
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

    public function remove(int $id): RedirectResponse
    {
        $cart = session()->get('cart', []);
        unset($cart[$id]);
        session()->put('cart', $cart);

        return back();
    }
}
