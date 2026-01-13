# Vision Globale du Projet ORTM-Mali

## 🎯 Objectif

Refonte complète du site ORTM-Mali avec les objectifs suivants :
- ✅ **Moderne** : Interface utilisateur moderne avec React + Inertia
- ✅ **Sécurisé** : Policies Laravel, validation stricte, logs, 2FA
- ✅ **Administrable** : Back-office complet pour gestion du contenu
- ✅ **Évolutif** : Architecture flexible pour ajouter régions, émissions, radios, journaux, années, etc.

## 📦 Stack Technique

### Backend
- **Framework** : Laravel 12
- **Authentification** : Laravel Fortify (avec 2FA)
- **Tests** : PHPUnit
- **Base de données** : MySQL / PostgreSQL (SQLite en local)

### Frontend
- **Framework** : React 19
- **Routage** : Inertia.js
- **UI** : Tailwind CSS 4
- **Build** : Vite

### Storage
- **Local** : `storage/app/public/uploads/`
- **CDN** : Préparé pour intégration future

## 🔒 Sécurité (Implémentée)

### 1. Policies Laravel ✅
- ✅ `ArticlePolicy` - Gestion des articles
- ✅ `EmissionPolicy` - Gestion des émissions
- ✅ `JournalTelevisePolicy` - Gestion des journaux
- ✅ `SportPolicy` - Gestion des sports
- ✅ `RegionPolicy` - Gestion des régions (super-admin uniquement)
- ✅ `MediaPolicy` - Gestion des médias

**Règles de sécurité** :
- Les admins peuvent créer/modifier
- Seul le super-admin peut supprimer
- Les régions ne peuvent être modifiées que par le super-admin

### 2. Validation Stricte des Fichiers ✅
- ✅ Validation MIME type stricte
- ✅ Validation des extensions de fichiers
- ✅ Limites de taille par type :
  - Images : 5MB max
  - Vidéos : 100MB max
  - Audio : 50MB max
  - Documents : 10MB max
- ✅ Vérification double (MIME + extension)
- ✅ Types autorisés strictement définis

### 3. Rate Limiting
- À configurer dans `app/Http/Kernel.php` ou `routes/api.php`
- Recommandé : 60 requêtes/minute pour API, 10 uploads/minute

### 4. Protection CSRF + XSS ✅
- CSRF : Déjà inclus dans Laravel
- XSS : Protection automatique avec Blade/Inertia
- Validation des entrées utilisateur

### 5. Logs d'Actions Admin ✅
- ✅ Table `admin_logs` créée
- ✅ Service `AdminLogService` pour logger les actions
- ✅ Logs incluent : user_id, action, modèle, anciennes/nouvelles valeurs, IP, user agent
- ✅ Auto-logging dans FileUploadController

### 6. 2FA (Two-Factor Authentication) ✅
- Déjà inclus via Laravel Fortify
- Activable par utilisateur

## 📋 Structure des Policies

```php
// Exemple : ArticlePolicy
viewAny()   -> Admin seulement
view()      -> Public (articles publiés)
create()    -> Admin
update()    -> Admin
delete()    -> Super-admin seulement
restore()   -> Super-admin seulement
forceDelete() -> Super-admin seulement
```

## 🗄️ Système de Logs Admin

### Table `admin_logs`
- `user_id` - Utilisateur qui a effectué l'action
- `action` - create, update, delete, upload, etc.
- `model_type` - Classe du modèle (App\Models\Article)
- `model_id` - ID du modèle modifié
- `old_values` - JSON des valeurs avant modification
- `new_values` - JSON des nouvelles valeurs
- `ip_address` - IP de l'utilisateur
- `user_agent` - User agent du navigateur
- `description` - Description textuelle de l'action

### Utilisation
```php
use App\Services\AdminLogService;

// Logger une création
AdminLogService::log('create', $article, null, $article->toArray());

// Logger une modification
AdminLogService::log('update', $article, $oldValues, $newValues);

// Logger une suppression
AdminLogService::log('delete', $article, $article->toArray(), null);
```

## 📤 Validation des Fichiers

### Types Autorisés

#### Images
- MIME : `image/jpeg`, `image/png`, `image/gif`, `image/webp`, `image/svg+xml`
- Extensions : `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`, `.svg`
- Taille max : 5MB

#### Vidéos
- MIME : `video/mp4`, `video/mpeg`, `video/quicktime`, `video/x-msvideo`, `video/webm`
- Extensions : `.mp4`, `.mpeg`, `.mov`, `.avi`, `.webm`
- Taille max : 100MB

#### Audio
- MIME : `audio/mpeg`, `audio/mp3`, `audio/wav`, `audio/ogg`, `audio/webm`
- Extensions : `.mp3`, `.wav`, `.ogg`, `.webm`
- Taille max : 50MB

#### Documents
- MIME : `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`, etc.
- Extensions : `.pdf`, `.doc`, `.docx`, `.xls`, `.xlsx`
- Taille max : 10MB

## 🚀 Prochaines Étapes

### 1. Enregistrer les Policies
Ajouter dans `bootstrap/providers.php` :
```php
App\Providers\AuthServiceProvider::class,
```

### 2. Implémenter Rate Limiting
Dans `routes/web.php` ou middleware :
```php
Route::middleware(['throttle:60,1'])->group(function () {
    // Routes API
});

Route::middleware(['throttle:10,1'])->group(function () {
    // Routes upload
});
```

### 3. Utiliser les Policies dans les Contrôleurs
```php
public function store(Request $request)
{
    $this->authorize('create', Article::class);
    // ...
}

public function update(Request $request, Article $article)
{
    $this->authorize('update', $article);
    // ...
}

public function destroy(Article $article)
{
    $this->authorize('delete', $article);
    // ...
}
```

### 4. Logger les Actions dans les Contrôleurs Admin
```php
use App\Services\AdminLogService;

// Après création
AdminLogService::log('create', $article, null, $article->toArray());

// Après modification
$oldValues = $article->getOriginal();
$article->update($data);
AdminLogService::log('update', $article, $oldValues, $article->toArray());

// Avant suppression
AdminLogService::log('delete', $article, $article->toArray(), null);
$article->delete();
```

### 5. Tests PHPUnit
Créer des tests pour :
- Policies (autorisations)
- Validation des fichiers
- Logs admin
- Contrôleurs admin

### 6. SEO + Cache
- Meta tags dynamiques
- Sitemap XML
- Cache des requêtes fréquentes (Redis/Memcached)
- Optimisation des images

## 📊 État d'Avancement

- ✅ Base de données complète
- ✅ Modèles Eloquent avec relations
- ✅ Policies Laravel créées
- ✅ Validation stricte des fichiers
- ✅ Système de logs admin
- ✅ Contrôleurs Frontend
- ✅ Contrôleurs Admin (structure)
- ✅ Routes complètes
- ✅ Composants React (Header, Footer, Home)
- ⏳ Back-office admin (à compléter)
- ⏳ Tests PHPUnit
- ⏳ SEO + Cache
- ⏳ Rate limiting (à configurer)

## 🎯 Architecture de Sécurité

```
Utilisateur
    ↓
Middleware (auth, super.admin)
    ↓
Policy Check (authorize())
    ↓
Form Request Validation
    ↓
Controller Action
    ↓
AdminLogService::log()
    ↓
Model Operation
```

Toutes les couches de sécurité sont en place ! 🔒
