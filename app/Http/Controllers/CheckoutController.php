<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Stripe\Stripe;
use Stripe\Checkout\Session as StripeSession;
use Stripe\Webhook;
use Stripe\Exception\SignatureVerificationException;

class CheckoutController extends Controller
{
    public function store(Request $request)
    {
        $cart = session()->get('cart', []);

        if (empty($cart)) {
            return redirect()->route('cart.show')->with('error', 'Votre panier est vide.');
        }

        $lineItems = [];
        $total = 0;
        $cartData = [];

        foreach ($cart as $productId => $item) {
            $name  = $item['name'];
            $price = (float) $item['price'];
            $qty   = (int) $item['quantity'];

            $product = Product::find($productId);
            if ($product) {
                if (! $product->is_active) continue;
                $price = (float) $product->price;
                $name  = $product->name;
            }

            $total += $price * $qty;
            $cartData[$productId] = ['name' => $name, 'price' => $price, 'quantity' => $qty];

            $lineItems[] = [
                'price_data' => [
                    'currency'     => 'eur',
                    'unit_amount'  => (int) round($price * 100),
                    'product_data' => ['name' => $name],
                ],
                'quantity' => $qty,
            ];
        }

        if (empty($lineItems)) {
            return redirect()->route('cart.show')->with('error', 'Votre panier est vide.');
        }

        // Créer la commande en attente
        $order = Order::create([
            'user_id'       => auth()->id(),
            'email'         => auth()->user()?->email ?? 'guest@monshop.com',
            'customer_name' => auth()->user()?->name ?? 'Client',
            'total'         => $total,
            'status'        => 'pending',
        ]);

        foreach ($cartData as $productId => $item) {
            $order->items()->create([
                'product_id' => $productId,
                'name'       => $item['name'],
                'price'      => $item['price'],
                'quantity'   => $item['quantity'],
            ]);
        }

        // Créer la session Stripe Checkout
        Stripe::setApiKey(config('services.stripe.secret'));

        $session = StripeSession::create([
            'payment_method_types' => ['card'],
            'line_items'           => $lineItems,
            'mode'                 => 'payment',
            'success_url'          => route('checkout.success') . '?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url'           => route('checkout.cancel'),
            'metadata'             => ['order_id' => $order->id],
        ]);

        $order->update(['stripe_session_id' => $session->id]);

        return Inertia::location($session->url);
    }

    public function success(Request $request): Response
    {
        $sessionId = $request->query('session_id');
        $order = Order::where('stripe_session_id', $sessionId)->with('items')->first();

        return Inertia::render('CheckoutSuccess', ['order' => $order]);
    }

    public function cancel(): RedirectResponse
    {
        return redirect()->route('cart.show')->with('error', 'Paiement annulé. Votre panier a été conservé.');
    }

    public function webhook(Request $request)
    {
        $payload   = $request->getContent();
        $sigHeader = $request->header('Stripe-Signature');
        $secret    = config('services.stripe.webhook_secret');

        try {
            $event = Webhook::constructEvent($payload, $sigHeader, $secret);
        } catch (SignatureVerificationException $e) {
            return response('Invalid signature', 400);
        }

        if ($event->type === 'checkout.session.completed') {
            $session = $event->data->object;
            $order   = Order::where('stripe_session_id', $session->id)->first();

            if ($order && ! $order->isPaid()) {
                $order->update(['status' => 'paid']);

                // Réduire le stock
                foreach ($order->items as $item) {
                    if ($item->product_id) {
                        $stock = \App\Models\ProductStock::where('product_id', $item->product_id)->first();
                        if ($stock) {
                            $stock->decrement('quantity', $item->quantity);
                        }
                    }
                }
            }
        }

        return response('OK', 200);
    }
}
