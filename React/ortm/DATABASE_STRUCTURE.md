# Structure de la Base de Données - ORTM Mali

## Vue d'ensemble

Cette base de données a été conçue pour gérer tout le contenu du site web ORTM Mali, incluant les articles, émissions, journaux télévisés, radios, régions, sports, et la section Direction.

## Tables Principales

### 1. **users** (table existante modifiée)
- Ajout du champ `role` (enum: 'user', 'admin', 'super_admin')
- Seul le super_admin peut modifier tous les codes

### 2. **communiques_conseil_ministeres**
Communiqués du Conseil des Ministres affichés dans tous les body
- `titre`, `contenu`
- `logo_path` (upload depuis appareil) ou `logo_url` (depuis site externe)
- `date`, `jour`, `mois`, `annee` (pour classement par date)
- `is_active`

### 3. **a_la_une**
Informations importantes qui défilent automatiquement dans l'entête
- `titre`, `description`
- `lien` (URL pour accéder à l'information)
- `is_active`, `ordre` (pour ordonner l'affichage)

### 4. **categories**
Catégories pour les actualités (Mali, Internationale, Économie, Politique, Sport, Musique)
- `nom`, `slug`, `description`
- `type` (actualite, sport, emission, etc.)
- `is_active`

### 5. **regions**
Régions du Mali (Kayes, Koulikoro, Sikasso, Segou, Mopti, Gao, Tombouctou, Kidal, Ménaka, Taoudenit)
- `nom`, `slug`, `description`
- `is_active`, `ordre`

### 6. **sous_regions**
Sous-régions (peuvent être ajoutées/supprimées)
- `region_id` (foreign key)
- `nom`, `slug`, `description`
- `is_active`

### 7. **articles**
Articles pour "Derniers Articles" et "Articles récents"
- `titre`, `slug`, `contenu`, `resume`
- `image_path` ou `image_url`
- `category_id`, `region_id`
- `type` (actualite, sport, echos_region)
- `is_featured` (pour affichage en vedette)
- `is_published`, `published_at`
- `user_id` (auteur)
- `views` (compteur de vues)

### 8. **journaux_televises**
Journaux télévisés (LE 20H, Le 13H, Don Kibaru, etc.)
- `nom`, `slug`
- `heure_diffusion`, `chaine` (ORTM 1, ORTM 2)
- `description`
- `video_path` ou `video_url`
- `date_diffusion`, `is_live`, `is_active`, `ordre`

### 9. **radios**
Radios (Radio Mali, Radio Chaine 2, Radio Rural)
- `nom`, `slug`, `description`
- `stream_url` (pour le direct)
- `is_active`

### 10. **emissions**
Émissions télévisées et radio (Belle Epoque, etc.)
- `titre`, `slug`, `contenu`, `description`
- `animateur` (ex: Aguibou COULIBALY)
- `region_id`, `radio_id`
- `type_chaine` (ORTM 1, ORTM 2, LA CHAINE 2, RADIO MALI, RADIO RURAL)
- `audio_path`/`audio_url`, `video_path`/`video_url`
- `date_emission`, `heure_emission`
- `is_replay`, `is_live`, `is_active`
- `views`

### 11. **emissions_radio**
Émissions spécifiques par radio
- `radio_id` (foreign key)
- `nom` (Le JP de 07h00, Tchi-baw-baw, etc.)
- `slug`, `heure_diffusion`, `description`
- `audio_path` ou `audio_url`
- `date_diffusion`, `is_live`, `is_active`, `ordre`

### 12. **sports**
Articles sportifs et émissions sportives
- `titre`, `slug`, `contenu`
- `type` (article, emission)
- `categorie` (Performance, Sports, Mondial Sports, Farikolo Niènadjè, Sports et Musique, Tchi-baw-baw, Magazine des Sports)
- `image_path`/`image_url`, `video_path`/`video_url`
- `emission_id` (si c'est une émission)
- `date`, `is_published`, `published_at`
- `user_id`, `views`

### 13. **medias**
Table polymorphique pour stocker les fichiers uploadés
- `nom`, `chemin`, `url`
- `type` (image, video, audio, pdf, excel, etc.)
- `mime_type`, `taille`
- Relations polymorphiques (`mediable_type`, `mediable_id`)

### 14. **direction_appels_offres**
Appels d'offres
- `titre`, `slug`, `description`
- `reference`, `date_publication`, `date_limite`
- `fichier_path` ou `fichier_url` (PDF)
- `is_active`

### 15. **direction_cv_agents**
CV des agents
- `nom_agent`, `prenom_agent`, `poste`, `description`
- `cv_path` ou `cv_url` (PDF)
- `is_active`

### 16. **direction_tarifs**
Tarifs des prestations
- `titre`, `slug`, `description`
- `type_fichier` (pdf, excel)
- `fichier_path` ou `fichier_url`
- `is_active`, `downloads` (compteur de téléchargements)

### 17. **direction_resultats_bac**
Résultats du BAC (Baccalauréat)
- `region_id`, `sous_region_id`
- `filiere` (filière du baccalauréat malien)
- `annee`
- `fichier_path` ou `fichier_url` (PDF)
- `is_active`, `downloads`

### 18. **direction_resultats_def**
Résultats du DEF (Diplôme d'Études Fondamentales)
- `region_id`, `sous_region_id`
- `filiere` (filière du DEF malien)
- `annee`
- `fichier_path` ou `fichier_url` (PDF)
- `is_active`, `downloads`

### 19. **direction_bibliographie_dg**
Bibliographie des anciens Directeurs Généraux
- `nom`, `prenom`, `titre`
- `date_debut`, `date_fin`
- `biographie`
- `photo_path` ou `photo_url`
- `is_actuel`, `is_active`, `ordre`

### 20. **newsletter**
Abonnés à la newsletter
- `email` (unique)
- `is_active`, `subscribed_at`, `unsubscribed_at`

## Relations Principales

- **Article** → Category, Region, User
- **Emission** → Region, Radio
- **EmissionRadio** → Radio
- **SousRegion** → Region
- **Sport** → Emission, User
- **DirectionResultatBac** → Region, SousRegion
- **DirectionResultatDef** → Region, SousRegion
- **Media** → Relations polymorphiques (peut appartenir à n'importe quel modèle)

## Prochaines Étapes

1. ✅ Migrations créées
2. ✅ Modèles Eloquent créés avec relations
3. ✅ Middleware EnsureSuperAdmin créé
4. ⏳ Créer les contrôleurs (CRUD pour chaque ressource)
5. ⏳ Créer les routes (front-end public et admin)
6. ⏳ Créer les composants React (pages principales)
7. ⏳ Implémenter le système d'upload de fichiers
8. ⏳ Créer le système de newsletter
9. ⏳ Implémenter la section "À la une" avec défilement automatique
10. ⏳ Créer le footer avec informations de contact

## Notes de Sécurité

- Seul le **super_admin** peut modifier tous les codes
- Les uploads de fichiers doivent être validés
- Les téléchargements de fichiers doivent être sécurisés
- Les routes admin doivent être protégées par le middleware `EnsureSuperAdmin`
