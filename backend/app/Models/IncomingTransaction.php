<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class IncomingTransaction extends Model
{
    protected $fillable = [
        'transaction_no',
        'transaction_date',
        'supplier_id',
        'item_id',
        'quantity',
        'purchase_price',
        'delivery_note',
        'status',
        'user_id',
        'cancelled_at',
        'cancelled_by',
    ];

    public function item(): BelongsTo
    {
        return $this->belongsTo(Item::class);
    }
}