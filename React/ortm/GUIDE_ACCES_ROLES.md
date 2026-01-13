# 🔐 Guide d'Accès par Rôles - ORTM Mali

## 📋 Rôles Disponibles

Le système utilise les rôles suivants (définis dans la migration `add_role_to_users_table`) :

- **`super_admin`** : Super administrateur (accès total) ✅
- **`admin`** : Administrateur (accès limité) ✅
- **`user`** : Utilisateur standard (lecture seule) ✅
- **`guest`** : Visiteur non authentifié (accès public uniquement) - Pas de rôle en DB

> **Note** : Les rôles `editor`, `journaliste`, `staff` peuvent être ajoutés en modifiant la migration. Pour l'instant, utilisez `admin` pour les éditeurs/journalistes.

## 🔑 Connexion

### URL de Connexion
```
http://localhost:8000/login
```

### Compte Super-Admin par Défaut
Après avoir exécuté le seeder :
- **Email** : `admin@ortm.ml`
- **Mot de passe** : `password` ⚠️ **À CHANGER EN PRODUCTION !**

### Créer le Super-Admin
```bash
php artisan db:seed --class=SuperAdminSeeder
```

## 🎯 Accès par Rôle

### 1. 👑 Super-Admin (`super_admin`)

**Accès complet** à toutes les fonctionnalités administratives.

#### URLs d'Accès :
- **Dashboard Admin** : `http://localhost:8000/admin/dashboard`
- **Gestion Articles** : `http://localhost:8000/admin/articles`
- **Gestion Actualités** : `http://localhost:8000/admin/actualites`
- **Gestion Émissions** : `http://localhost:8000/admin/emissions`
- **Gestion Journaux** : `http://localhost:8000/admin/journaux-televises`
- **Gestion Sports** : `http://localhost:8000/admin/sports`
- **Gestion Régions** : `http://localhost:8000/admin/regions`
- **Gestion À la Une** : `http://localhost:8000/admin/a-la-une`
- **Gestion Communiqués** : `http://localhost:8000/admin/communiques`

#### Permissions :
- ✅ Créer, modifier, supprimer toutes les ressources
- ✅ Gérer les régions
- ✅ Upload de fichiers
- ✅ Accès au dashboard avec statistiques
- ✅ Voir les logs d'actions admin

#### Middleware :
Toutes les routes admin sont protégées par :
```php
Route::middleware(['auth', 'super.admin'])
```

### 2. 👨‍💼 Admin (`admin`)

**Accès limité** aux fonctionnalités administratives (pas de suppression).

#### URLs d'Accès :
- **Dashboard Utilisateur** : `http://localhost:8000/dashboard`
- ⚠️ **Pas d'accès** aux routes `/admin/*` (réservées au super-admin)

#### Permissions :
- ✅ Créer et modifier du contenu (via policies)
- ❌ Supprimer du contenu (réservé au super-admin)
- ❌ Gérer les régions
- ❌ Accéder au dashboard admin

### 3. ✍️ Éditeur (`editor`)

**Accès en écriture** pour créer et modifier du contenu.

#### URLs d'Accès :
- **Dashboard Utilisateur** : `http://localhost:8000/dashboard`
- ⚠️ **Pas d'accès** aux routes `/admin/*`

#### Permissions :
- ✅ Créer des articles (selon les policies)
- ✅ Modifier ses propres articles
- ❌ Supprimer du contenu
- ❌ Accéder au dashboard admin

### 4. 👤 Utilisateur (`user`)

**Accès en lecture seule**.

#### URLs d'Accès :
- **Dashboard Utilisateur** : `http://localhost:8000/dashboard`
- **Pages Publiques** : Toutes les pages frontend

#### Permissions :
- ✅ Consulter le contenu public
- ✅ S'abonner à la newsletter
- ❌ Créer ou modifier du contenu
- ❌ Accéder aux pages admin

### 5. 🚶 Guest (Non authentifié)

**Accès public uniquement**.

#### URLs d'Accès :
- **Page d'Accueil** : `http://localhost:8000/`
- **Journaux** : `http://localhost:8000/journaux`
- **Actualités** : `http://localhost:8000/actualites`
- **Émissions** : `http://localhost:8000/emissions`
- **Régions** : `http://localhost:8000/regions`
- **Sport** : `http://localhost:8000/sport`
- **Direction** : `http://localhost:8000/direction`
- **Newsletter** : Formulaire dans le footer
- **Désinscription** : `http://localhost:8000/newsletter/unsubscribe`

#### Permissions :
- ✅ Consulter tout le contenu public
- ✅ S'abonner à la newsletter
- ❌ Accéder aux pages nécessitant une authentification

## 🛠️ Créer des Utilisateurs avec Différents Rôles

### Via Tinker (Console Laravel)
```bash
php artisan tinker
```

```php
// Créer un admin
User::create([
    'name' => 'Administrateur',
    'email' => 'admin@example.com',
    'password' => Hash::make('password'),
    'role' => 'admin',
    'email_verified_at' => now(),
]);

// Créer un éditeur
User::create([
    'name' => 'Éditeur',
    'email' => 'editor@example.com',
    'password' => Hash::make('password'),
    'role' => 'editor',
    'email_verified_at' => now(),
]);

// Créer un utilisateur standard
User::create([
    'name' => 'Utilisateur',
    'email' => 'user@example.com',
    'password' => Hash::make('password'),
    'role' => 'user',
    'email_verified_at' => now(),
]);
```

### Via Seeder
Créer un fichier `database/seeders/UsersSeeder.php` :

```php
<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsersSeeder extends Seeder
{
    public function run(): void
    {
        // Super Admin
        User::firstOrCreate(
            ['email' => 'superadmin@ortm.ml'],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('password'),
                'role' => 'super_admin',
                'email_verified_at' => now(),
            ]
        );

        // Admin
        User::firstOrCreate(
            ['email' => 'admin@ortm.ml'],
            [
                'name' => 'Admin',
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

        // Utilisateur
        User::firstOrCreate(
            ['email' => 'user@ortm.ml'],
            [
                'name' => 'Utilisateur',
                'password' => Hash::make('password'),
                'role' => 'user',
                'email_verified_at' => now(),
            ]
        );
    }
}
```

Puis exécuter :
```bash
php artisan db:seed --class=UsersSeeder
```

## 🔒 Protection des Routes

### Routes Publiques
```php
// Accessibles à tous (guest, user, editor, admin, super_admin)
Route::get('/', [HomeController::class, 'index']);
Route::get('/actualites', [ActualitesController::class, 'index']);
// etc.
```

### Routes Authentifiées
```php
// Nécessitent une authentification (user, editor, admin, super_admin)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    });
});
```

### Routes Super-Admin
```php
// Nécessitent le rôle super_admin
Route::middleware(['auth', 'super.admin'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);
    // etc.
});
```

## 📝 Vérifier le Rôle d'un Utilisateur

### Dans les Contrôleurs
```php
if ($request->user()->isSuperAdmin()) {
    // Code pour super-admin
}

if ($request->user()->isAdmin()) {
    // Code pour admin (inclut super-admin)
}
```

### Dans les Policies
Les policies vérifient automatiquement les rôles :
- `ArticlePolicy` : Seul le super-admin peut supprimer
- `RegionPolicy` : Seul le super-admin peut modifier

### Dans les Vues React
```tsx
const { auth } = usePage().props as any;

if (auth?.user?.role === 'super_admin') {
    // Afficher les options admin
}
```

## 🚨 Sécurité

### ⚠️ Important en Production

1. **Changer le mot de passe par défaut** du super-admin
2. **Désactiver l'inscription** si non nécessaire :
   ```php
   // config/fortify.php
   'features' => [
       // Features::registration(), // Commenter cette ligne
       Features::resetPasswords(),
       // ...
   ],
   ```
3. **Activer la vérification email** pour tous les utilisateurs
4. **Activer la 2FA** pour les comptes admin

## 📊 Tableau Récapitulatif

| Rôle | Dashboard Admin | Dashboard User | Créer | Modifier | Supprimer | Gérer Régions |
|------|----------------|----------------|-------|----------|-----------|---------------|
| **super_admin** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **admin** | ❌ | ✅ | ✅* | ✅* | ❌ | ❌ |
| **editor** | ❌ | ✅ | ✅* | ✅* | ❌ | ❌ |
| **user** | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **guest** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

*Selon les policies Laravel

## 🔗 URLs Utiles

### Authentification
- Login : `/login`
- Register : `/register`
- Forgot Password : `/forgot-password`
- Reset Password : `/reset-password`
- Verify Email : `/email/verify`

### Admin (Super-Admin uniquement)
- Dashboard : `/admin/dashboard`
- Articles : `/admin/articles`
- Actualités : `/admin/actualites`
- Émissions : `/admin/emissions`
- Journaux : `/admin/journaux-televises`
- Sports : `/admin/sports`
- Régions : `/admin/regions`
- À la Une : `/admin/a-la-une`
- Communiqués : `/admin/communiques`

### Public
- Accueil : `/`
- Journaux : `/journaux`
- Actualités : `/actualites`
- Émissions : `/emissions`
- Régions : `/regions`
- Sport : `/sport`
- Direction : `/direction`
