<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductStock;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StockController extends Controller
{
    public function index(): Response
    {
        $products = Product::with(['category', 'stocks'])
            ->where('is_active', true)
            ->orderBy('name')
            ->get()
            ->map(fn($p) => [
                'id'           => $p->id,
                'name'         => $p->name,
                'category'     => $p->category->name,
                'total_stock'  => $p->total_stock,
                'stock_status' => $p->stock_status,
                'stocks'       => $p->stocks->map(fn($s) => [
                    'id'              => $s->id,
                    'size'            => $s->size,
                    'color'           => $s->color,
                    'quantity'        => $s->quantity,
                    'alert_threshold' => $s->alert_threshold,
                    'status'          => $s->status,
                ]),
            ]);

        $alerts = ProductStock::with('product.category')
            ->where('quantity', '>', 0)
            ->whereColumn('quantity', '<=', 'alert_threshold')
            ->get()
            ->count();

        $outOfStock = ProductStock::where('quantity', 0)->count();

        return Inertia::render('Admin/Stock/Index', [
            'products'   => $products,
            'alertCount' => $alerts,
            'outOfStock' => $outOfStock,
        ]);
    }

    public function update(Request $request, ProductStock $stock): RedirectResponse
    {
        $data = $request->validate([
            'quantity'        => 'required|integer|min:0',
            'alert_threshold' => 'required|integer|min:0',
        ]);

        $stock->update($data);

        return back()->with('success', 'Stock mis à jour.');
    }
}
