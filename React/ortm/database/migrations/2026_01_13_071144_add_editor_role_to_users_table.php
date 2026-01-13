<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Pour SQLite, on doit recréer la colonne
        if (DB::getDriverName() === 'sqlite') {
            // Sauvegarder les données existantes
            $users = DB::table('users')->get(['id', 'name', 'email', 'password', 'role', 'email_verified_at', 'created_at', 'updated_at']);
            
            // Supprimer la colonne role
            Schema::table('users', function (Blueprint $table) {
                $table->dropColumn('role');
            });
            
            // Recréer la colonne avec les nouvelles valeurs
            Schema::table('users', function (Blueprint $table) {
                $table->enum('role', ['user', 'admin', 'super_admin', 'editor'])->default('user')->after('email');
            });
            
            // Restaurer les données
            foreach ($users as $user) {
                DB::table('users')
                    ->where('id', $user->id)
                    ->update(['role' => $user->role ?? 'user']);
            }
        } else {
            // Pour MySQL/PostgreSQL, on peut utiliser ALTER TABLE
            DB::statement("ALTER TABLE users MODIFY COLUMN role ENUM('user', 'admin', 'super_admin', 'editor') DEFAULT 'user'");
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Pour SQLite, on doit recréer la colonne
        if (DB::getDriverName() === 'sqlite') {
            // Sauvegarder les données existantes
            $users = DB::table('users')->get(['id', 'name', 'email', 'password', 'role', 'email_verified_at', 'created_at', 'updated_at']);
            
            // Supprimer la colonne role
            Schema::table('users', function (Blueprint $table) {
                $table->dropColumn('role');
            });
            
            // Recréer la colonne avec les anciennes valeurs
            Schema::table('users', function (Blueprint $table) {
                $table->enum('role', ['user', 'admin', 'super_admin'])->default('user')->after('email');
            });
            
            // Restaurer les données (convertir 'editor' en 'admin')
            foreach ($users as $user) {
                $role = ($user->role === 'editor') ? 'admin' : ($user->role ?? 'user');
                DB::table('users')
                    ->where('id', $user->id)
                    ->update(['role' => $role]);
            }
        } else {
            // Pour MySQL/PostgreSQL
            DB::statement("ALTER TABLE users MODIFY COLUMN role ENUM('user', 'admin', 'super_admin') DEFAULT 'user'");
        }
    }
};
