<?php

namespace Modules\Core\Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Core\Models\User;

class CoreDatabaseSeeder extends Seeder
{
    /**
     * Run the database seeds.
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
                'type' => 'tenant',
            ],
        ];

        foreach ($users as $user) {
            User::factory()->create($user);
        }
    }
}
