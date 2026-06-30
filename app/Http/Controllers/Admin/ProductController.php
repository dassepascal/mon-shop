<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        $products = Product::with(['category', 'stocks'])
            ->latest()
            ->paginate(15)
            ->through(fn($p) => [
                'id'           => $p->id,
                'name'         => $p->name,
                'category'     => $p->category->name,
                'price'        => $p->price,
                'original_price' => $p->original_price,
                'badge'        => $p->badge,
                'total_stock'  => $p->total_stock,
                'stock_status' => $p->stock_status,
                'is_active'    => $p->is_active,
                'image'        => $p->image ? Storage::url($p->image) : null,
                'created_at'   => $p->created_at->format('d/m/Y'),
            ]);

        return Inertia::render('Admin/Products/Index', [
            'products'   => $products,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Products/Create', [
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $data['slug']   = Str::slug($data['name']);
        $data['badge'] ??= 'none';
        $stocks = $data['stocks'] ?? [];
        unset($data['stocks']);

        $product = Product::create($data);

        foreach ($stocks as $stock) {
            $product->stocks()->create($stock);
        }

        return redirect()->route('admin.products.index')
            ->with('success', 'Produit créé avec succès.');
    }

    public function edit(Product $product): Response
    {
        $product->load('stocks');

        return Inertia::render('Admin/Products/Edit', [
            'product' => [
                'id'             => $product->id,
                'name'           => $product->name,
                'description'    => $product->description,
                'category_id'    => $product->category_id,
                'price'          => $product->price,
                'original_price' => $product->original_price,
                'badge'          => $product->badge,
                'is_active'      => $product->is_active,
                'image'          => $product->image ? Storage::url($product->image) : null,
                'stocks'         => $product->stocks,
            ],
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $stocks = $data['stocks'] ?? [];
        unset($data['stocks']);

        $product->update($data);

        // Sync stocks
        $existingIds = collect($stocks)->pluck('id')->filter()->toArray();
        $product->stocks()->whereNotIn('id', $existingIds)->delete();

        foreach ($stocks as $stock) {
            if (! empty($stock['id'])) {
                $product->stocks()->where('id', $stock['id'])->update($stock);
            } else {
                $product->stocks()->create($stock);
            }
        }

        return redirect()->route('admin.products.index')
            ->with('success', 'Produit mis à jour.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();

        return back()->with('success', 'Produit supprimé.');
    }
}
