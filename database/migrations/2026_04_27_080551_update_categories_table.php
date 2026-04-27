<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Change "Toddy's Special" to "Coconut Toddy (Signature)"
        \DB::table('categories')->where('name', "Toddy's Special")->update(['name' => "Coconut Toddy (Signature)"]);

        // Add new categories
        $newCategories = [
            'Beer', 'Spirits', 'Juice', 'Mocktails', 'Cocktails', 'Wine', 'Hot Drinks'
        ];

        foreach ($newCategories as $name) {
            $exists = \DB::table('categories')->where('name', $name)->exists();
            if (!$exists) {
                \DB::table('categories')->insert([
                    'name' => $name,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Optional: reverse the changes if needed
        \DB::table('categories')->where('name', "Coconut Toddy (Signature)")->update(['name' => "Toddy's Special"]);
        
        $newCategories = [
            'Beer', 'Spirits', 'Juice', 'Mocktails', 'Cocktails', 'Wine', 'Hot Drinks'
        ];
        
        \DB::table('categories')->whereIn('name', $newCategories)->delete();
    }
};
