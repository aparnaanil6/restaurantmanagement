<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Table extends Model
{
    protected $fillable = ['table_number', 'status', 'capacity', 'assistance_status', 'assistance_requested_at'];

    protected $casts = [
        'assistance_requested_at' => 'datetime',
    ];

    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
