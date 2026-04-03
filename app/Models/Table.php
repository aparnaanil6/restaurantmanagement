<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Table extends Model
{
    protected $fillable = ['table_number', 'status', 'capacity'];

    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
