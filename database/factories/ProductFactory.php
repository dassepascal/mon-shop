<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    public function definition(): array
    {
        $price = fake()->randomFloat(2, 5, 200);

        return [
            'category_id'    => Category::factory(),
            'name'           => fake()->words(3, true),
            'description'    => fake()->sentence(),
            'price'          => $price,
            'original_price' => null,
            'image'          => null,
            'badge'          => 'none',
            'is_active'      => true,
        ];
    }

    public function inactive(): static
    {
        return $this->state(['is_active' => false]);
    }

    public function withDiscount(): static
    {
        return $this->state(function (array $attributes) {
            return [
                'original_price' => $attributes['price'] * 1.3,
                'badge'          => 'promo',
            ];
        });
    }
}
