<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check() && auth()->user()->is_admin;
    }

    public function rules(): array
    {
        return [
            'category_id'    => 'required|exists:categories,id',
            'name'           => 'required|string|max:255',
            'description'    => 'nullable|string',
            'price'          => 'required|numeric|min:0',
            'original_price' => 'nullable|numeric|min:0|gt:price',
            'image'          => 'nullable|image|max:2048',
            'badge'          => 'required|in:none,new,promo',
            'is_active'      => 'boolean',
            'stocks'         => 'nullable|array',
            'stocks.*.size'            => 'nullable|string|max:50',
            'stocks.*.color'           => 'nullable|string|max:50',
            'stocks.*.quantity'        => 'required|integer|min:0',
            'stocks.*.alert_threshold' => 'required|integer|min:0',
        ];
    }
}
