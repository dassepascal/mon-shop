<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductStock extends Model
{
    use HasFactory;

    protected $fillable = ['product_id', 'size', 'color', 'quantity', 'alert_threshold'];

    protected $casts = [
        'quantity'        => 'integer',
        'alert_threshold' => 'integer',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function getStatusAttribute(): string
    {
        if ($this->quantity === 0)                     return 'rupture';
        if ($this->quantity <= $this->alert_threshold) return 'alerte';
        return 'ok';
    }
}
