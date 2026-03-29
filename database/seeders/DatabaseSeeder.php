<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin user
        User::updateOrCreate(
            ['email' => 'admin@toddyandco.com'],
            [
                'name' => 'Admin',
                'password' => Hash::make('password'),
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        // Kitchen Staff user
        User::updateOrCreate(
            ['email' => 'kitchen@toddyandco.com'],
            [
                'name' => 'Kitchen Staff',
                'password' => Hash::make('password'),
                'role' => 'kitchen',
                'email_verified_at' => now(),
            ]
        );
        // Call the CategorySeeder to populate the categories table
        $this->call(CategorySeeder::class);
    }
}
