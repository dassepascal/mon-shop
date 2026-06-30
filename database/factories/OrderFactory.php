<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class OrderFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id'           => null,
            'email'             => fake()->safeEmail(),
            'customer_name'     => fake()->name(),
            'total'             => fake()->randomFloat(2, 10, 500),
            'status'            => 'pending',
            'stripe_session_id' => null,
        ];
    }

    public function paid(): static
    {
        return $this->state(['status' => 'paid']);
    }

    public function forUser(User $user): static
    {
        return $this->state([
            'user_id'       => $user->id,
            'email'         => $user->email,
            'customer_name' => $user->name,
        ]);
    }
}
