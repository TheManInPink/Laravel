<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SuperAdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@ortm.ml'],
            [
                'name' => 'Super Administrateur',
                'password' => Hash::make('password'), // À changer en production !
                'role' => 'super_admin',
                'email_verified_at' => now(),
            ]
        );

        $this->command->info('Super administrateur créé avec succès !');
        $this->command->warn('Email: admin@ortm.ml');
        $this->command->warn('Mot de passe: password (PENSEZ À LE CHANGER EN PRODUCTION !)');
    }
}
