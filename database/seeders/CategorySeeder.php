<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'Most Ordered'],
            ['name' => 'Starters'],
            ['name' => 'Mains - Chicken'],
            ['name' => 'Mains - Beef'],
            ['name' => 'Mains - Lamb'],
            ['name' => 'Mains - Seafood'],
            ['name' => 'Mains - Vegetable'],
            ['name' => 'Sides'],
            ['name' => 'Rice'],
            ['name' => "Toddy's Special"],
            ['name' => 'Water'],
            ['name' => 'Soft Drinks']
        ];

        foreach ($categories as $category) {
            \App\Models\Category::updateOrCreate(['name' => $category['name']], $category);
        }
    }
}
