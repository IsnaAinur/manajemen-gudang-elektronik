<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OutgoingTransaction extends Model
{
    protected $fillable = [
        'transaction_no',
        'transaction_date',
        'destination',
        'item_id',
        'quantity',
        'request_doc',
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