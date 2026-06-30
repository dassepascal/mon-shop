<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductStock;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $totalProducts  = Product::count();
        $activeProducts = Product::where('is_active', true)->count();
        $totalCategories = Category::count();

        $stockAlerts = ProductStock::where('quantity', '>', 0)
            ->whereColumn('quantity', '<=', 'alert_threshold')
            ->count();

        $outOfStock = ProductStock::where('quantity', 0)->count();

        $recentProducts = Product::with('category')
            ->latest()
            ->take(5)
            ->get()
            ->map(fn($p) => [
                'id'           => $p->id,
                'name'         => $p->name,
                'category'     => $p->category->name,
                'price'        => $p->price,
                'total_stock'  => $p->total_stock,
                'stock_status' => $p->stock_status,
                'is_active'    => $p->is_active,
            ]);

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total_products'   => $totalProducts,
                'active_products'  => $activeProducts,
                'total_categories' => $totalCategories,
                'stock_alerts'     => $stockAlerts,
                'out_of_stock'     => $outOfStock,
            ],
            'recentProducts' => $recentProducts,
        ]);
    }
}
