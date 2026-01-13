# 🚀 Accès Rapide - ORTM Mali

## 🔑 Connexion

**URL** : `http://localhost:8000/login`

## 👑 Super-Admin (Accès Total)

### Compte par défaut
- **Email** : `admin@ortm.ml`
- **Mot de passe** : `password` ⚠️

### Créer le super-admin
```bash
php artisan db:seed --class=SuperAdminSeeder
```

### URLs d'accès
- **Dashboard Admin** : `/admin/dashboard`
- **Gestion Articles** : `/admin/articles`
- **Gestion Actualités** : `/admin/actualites`
- **Gestion Émissions** : `/admin/emissions`
- **Gestion Journaux** : `/admin/journaux-televises`
- **Gestion Sports** : `/admin/sports`
- **Gestion Régions** : `/admin/regions`
- **Gestion À la Une** : `/admin/a-la-une`
- **Gestion Communiqués** : `/admin/communiques`

## 👨‍💼 Admin / Éditeur / Journaliste

### Créer des utilisateurs
```bash
php artisan db:seed --class=UsersSeeder
```

### Comptes créés
- **Admin** : `admin@ortm.ml` / `password`
- **Éditeur** : `editor@ortm.ml` / `password`
- **Journaliste** : `journaliste@ortm.ml` / `password`
- **User** : `user@ortm.ml` / `password`

### Accès
- **Dashboard Utilisateur** : `/dashboard`
- ⚠️ **Pas d'accès** aux routes `/admin/*` (réservées au super-admin)

## 🚶 Guest (Non authentifié)

### Pages publiques accessibles
- **Accueil** : `/`
- **Journaux** : `/journaux`
- **Actualités** : `/actualites`
- **Émissions** : `/emissions`
- **Régions** : `/regions`
- **Sport** : `/sport`
- **Direction** : `/direction`
- **Newsletter** : Formulaire dans le footer

## 📝 Permissions par Rôle

| Rôle | Admin Dashboard | Créer | Modifier | Supprimer |
|------|----------------|-------|----------|-----------|
| **super_admin** | ✅ | ✅ | ✅ | ✅ |
| **admin** | ❌ | ✅* | ✅* | ❌ |
| **user** | ❌ | ❌ | ❌ | ❌ |
| **guest** | ❌ | ❌ | ❌ | ❌ |

*Selon les policies Laravel

## 🔧 Commandes Utiles

### Créer tous les utilisateurs de test
```bash
php artisan db:seed --class=UsersSeeder
```

### Créer uniquement le super-admin
```bash
php artisan db:seed --class=SuperAdminSeeder
```

### Créer un utilisateur via Tinker
```bash
php artisan tinker
```
```php
User::create([
    'name' => 'Nom',
    'email' => 'email@example.com',
    'password' => Hash::make('password'),
    'role' => 'admin', // ou 'super_admin', 'user'
    'email_verified_at' => now(),
]);
```

## ⚠️ Sécurité en Production

1. **Changer tous les mots de passe par défaut**
2. **Désactiver l'inscription** si non nécessaire
3. **Activer la vérification email**
4. **Activer la 2FA** pour les admins
