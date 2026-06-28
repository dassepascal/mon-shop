<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class ShopController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Home', [
            'categories' => $this->categories(),
            'featuredProducts' => $this->featuredProducts(),
            'newProducts' => $this->newProducts(),
            'brands' => $this->brands(),
        ]);
    }

    private function categories(): array
    {
        return [
            ['id' => 1, 'name' => 'Femme',  'count' => 248, 'color' => 'from-pink-100 to-purple-100'],
            ['id' => 2, 'name' => 'Homme',  'count' => 185, 'color' => 'from-blue-100 to-indigo-100'],
            ['id' => 3, 'name' => 'Enfant', 'count' => 120, 'color' => 'from-yellow-100 to-orange-100'],
            ['id' => 4, 'name' => 'Maison', 'count' => 93,  'color' => 'from-green-100 to-teal-100'],
        ];
    }

    private function featuredProducts(): array
    {
        return [
            ['id' => 1,  'name' => 'Robe d\'été florale',    'price' => 49.99,  'originalPrice' => null,   'rating' => 5, 'reviews' => 124, 'badge' => null,    'category' => 'Femme'],
            ['id' => 2,  'name' => 'Jean slim stretch',       'price' => 49.00,  'originalPrice' => 70.00,  'rating' => 4, 'reviews' => 89,  'badge' => 'promo',  'category' => 'Homme'],
            ['id' => 3,  'name' => 'Sneakers urbaines',       'price' => 89.99,  'originalPrice' => null,   'rating' => 5, 'reviews' => 201, 'badge' => 'new',    'category' => 'Homme'],
            ['id' => 4,  'name' => 'T-shirt coton bio',       'price' => 34.99,  'originalPrice' => null,   'rating' => 4, 'reviews' => 67,  'badge' => null,    'category' => 'Femme'],
            ['id' => 5,  'name' => 'Veste en lin',            'price' => 79.00,  'originalPrice' => 110.00, 'rating' => 4, 'reviews' => 55,  'badge' => 'promo',  'category' => 'Femme'],
            ['id' => 6,  'name' => 'Polo classique',          'price' => 44.99,  'originalPrice' => null,   'rating' => 5, 'reviews' => 148, 'badge' => null,    'category' => 'Homme'],
            ['id' => 7,  'name' => 'Sandales cuir',           'price' => 64.99,  'originalPrice' => 85.00,  'rating' => 4, 'reviews' => 33,  'badge' => 'promo',  'category' => 'Femme'],
            ['id' => 8,  'name' => 'Casquette brodée',        'price' => 24.99,  'originalPrice' => null,   'rating' => 5, 'reviews' => 92,  'badge' => 'new',    'category' => 'Unisexe'],
        ];
    }

    private function newProducts(): array
    {
        return [
            ['id' => 9,  'name' => 'Combinaison wide-leg',   'price' => 69.99,  'originalPrice' => null,   'rating' => 5, 'reviews' => 18,  'badge' => 'new',    'category' => 'Femme'],
            ['id' => 10, 'name' => 'Short cargo',            'price' => 39.99,  'originalPrice' => null,   'rating' => 4, 'reviews' => 24,  'badge' => 'new',    'category' => 'Homme'],
            ['id' => 11, 'name' => 'Sac cabas toile',        'price' => 54.99,  'originalPrice' => null,   'rating' => 5, 'reviews' => 11,  'badge' => 'new',    'category' => 'Femme'],
            ['id' => 12, 'name' => 'Montre minimaliste',     'price' => 119.99, 'originalPrice' => null,   'rating' => 5, 'reviews' => 7,   'badge' => 'new',    'category' => 'Unisexe'],
            ['id' => 13, 'name' => 'Parka légère',           'price' => 94.99,  'originalPrice' => null,   'rating' => 4, 'reviews' => 15,  'badge' => 'new',    'category' => 'Unisexe'],
            ['id' => 14, 'name' => 'Bijoux dorés set',       'price' => 29.99,  'originalPrice' => null,   'rating' => 5, 'reviews' => 42,  'badge' => 'new',    'category' => 'Femme'],
            ['id' => 15, 'name' => 'Baskets rétro',          'price' => 74.99,  'originalPrice' => null,   'rating' => 4, 'reviews' => 9,   'badge' => 'new',    'category' => 'Unisexe'],
            ['id' => 16, 'name' => 'Sweat oversize',         'price' => 44.99,  'originalPrice' => null,   'rating' => 5, 'reviews' => 6,   'badge' => 'new',    'category' => 'Unisexe'],
        ];
    }

    private function brands(): array
    {
        return ['Nike', 'Adidas', 'Zara', 'H&M', "Levi's", 'Puma', 'New Balance', 'Mango'];
    }
}
