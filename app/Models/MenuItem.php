<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MenuItem extends Model
{
    protected $fillable = ['name', 'description', 'price', 'image_path', 'category_id', 'availability', 'estimated_time'];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
