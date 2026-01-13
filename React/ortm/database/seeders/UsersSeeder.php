<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Super Admin
        User::firstOrCreate(
            ['email' => 'superadmin@ortm.ml'],
            [
                'name' => 'Super Administrateur',
                'password' => Hash::make('password'),
                'role' => 'super_admin',
                'email_verified_at' => now(),
            ]
        );

        // Admin
        User::firstOrCreate(
            ['email' => 'admin@ortm.ml'],
            [
                'name' => 'Administrateur',
                'password' => Hash::make('password'),
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        // Éditeur
        User::firstOrCreate(
            ['email' => 'editor@ortm.ml'],
            [
                'name' => 'Éditeur',
                'password' => Hash::make('password'),
                'role' => 'editor',
                'email_verified_at' => now(),
            ]
        );

        // Utilisateur standard
        User::firstOrCreate(
            ['email' => 'user@ortm.ml'],
            [
                'name' => 'Utilisateur',
                'password' => Hash::make('password'),
                'role' => 'user',
                'email_verified_at' => now(),
            ]
        );

        // Journaliste
        User::firstOrCreate(
            ['email' => 'journaliste@ortm.ml'],
            [
                'name' => 'Journaliste',
                'password' => Hash::make('password'),
                'role' => 'editor', // Les journalistes utilisent le rôle editor
                'email_verified_at' => now(),
            ]
        );

        $this->command->info('Utilisateurs créés avec succès !');
        $this->command->warn('Tous les mots de passe sont : password');
        $this->command->warn('PENSEZ À LES CHANGER EN PRODUCTION !');
    }
}
