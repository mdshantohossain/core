<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $users = [
            [
                'name' => 'Admin',
                'email' => 'admin@gmail.com',
                'type' => 'system',
            ],
            [
                'name' => 'Tenant ABC',
                'email' => 'user@gmail.com',
                'type' => 'user',
            ],
        ];

        foreach ($users as $user) {
            User::factory()->create($user);
        }
    }
}
