<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductStock;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Électronique',  'slug' => 'electronique'],
            ['name' => 'Vêtements',     'slug' => 'vetements'],
            ['name' => 'Maison',        'slug' => 'maison'],
            ['name' => 'Sport',         'slug' => 'sport'],
        ];

        foreach ($categories as $cat) {
            Category::firstOrCreate(['slug' => $cat['slug']], $cat);
        }

        $products = [
            // Électronique
            ['name' => 'Casque audio Bluetooth',    'category' => 'electronique', 'price' => 89.99,  'original_price' => 129.99, 'badge' => 'promo'],
            ['name' => 'Montre connectée Sport',     'category' => 'electronique', 'price' => 149.00, 'original_price' => null,   'badge' => 'new'],
            ['name' => 'Enceinte portable étanche',  'category' => 'electronique', 'price' => 59.90,  'original_price' => 79.90,  'badge' => 'promo'],
            ['name' => 'Chargeur sans fil 20W',      'category' => 'electronique', 'price' => 29.99,  'original_price' => null,   'badge' => null],
            ['name' => 'Clé USB 128 Go USB-C',       'category' => 'electronique', 'price' => 19.99,  'original_price' => null,   'badge' => null],

            // Vêtements
            ['name' => 'T-shirt coton bio',          'category' => 'vetements',    'price' => 24.90,  'original_price' => null,   'badge' => 'new'],
            ['name' => 'Veste imperméable légère',   'category' => 'vetements',    'price' => 79.00,  'original_price' => 110.00, 'badge' => 'promo'],
            ['name' => 'Jean slim stretch',          'category' => 'vetements',    'price' => 49.90,  'original_price' => null,   'badge' => null],
            ['name' => 'Sweat à capuche oversize',   'category' => 'vetements',    'price' => 39.90,  'original_price' => 55.00,  'badge' => 'promo'],

            // Maison
            ['name' => 'Bougie parfumée artisanale', 'category' => 'maison',       'price' => 18.00,  'original_price' => null,   'badge' => 'new'],
            ['name' => 'Plaid polaire doux',         'category' => 'maison',       'price' => 34.90,  'original_price' => null,   'badge' => null],
            ['name' => 'Lampe de bureau LED',        'category' => 'maison',       'price' => 44.99,  'original_price' => 64.99,  'badge' => 'promo'],

            // Sport
            ['name' => 'Tapis de yoga antidérapant', 'category' => 'sport',        'price' => 32.00,  'original_price' => null,   'badge' => 'new'],
            ['name' => 'Gourde isotherme 750ml',     'category' => 'sport',        'price' => 27.90,  'original_price' => null,   'badge' => null],
            ['name' => 'Bandes de résistance (set)', 'category' => 'sport',        'price' => 22.00,  'original_price' => 30.00,  'badge' => 'promo'],
        ];

        foreach ($products as $data) {
            $category = Category::where('slug', $data['category'])->first();

            $product = Product::firstOrCreate(
                ['slug' => Str::slug($data['name'])],
                [
                    'category_id'    => $category?->id,
                    'name'           => $data['name'],
                    'price'          => $data['price'],
                    'original_price' => $data['original_price'],
                    'badge'          => $data['badge'] ?? 'none',
                    'is_active'      => true,
                    'description'    => fake()->sentences(2, true),
                ]
            );

            // Stock initial si absent
            if ($product->stocks()->doesntExist()) {
                ProductStock::create([
                    'product_id'      => $product->id,
                    'quantity'        => fake()->numberBetween(10, 100),
                    'alert_threshold' => 5,
                ]);
            }
        }

        $this->command->info('✓ ' . count($products) . ' produits créés avec stock.');
    }
}
