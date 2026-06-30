<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductStockFactory extends Factory
{
    public function definition(): array
    {
        return [
            'product_id'      => Product::factory(),
            'size'            => null,
            'color'           => null,
            'quantity'        => fake()->numberBetween(0, 50),
            'alert_threshold' => 5,
        ];
    }
}
