# HORIZONXPERT ADMIN V2.4.2 — Premium interface refresh

## Base de travail
Patch prévu pour `HORIZONXPERT_ADMIN_V2_4_1_CURRENT_SOURCE.zip` et le dossier local `~/HORIZONXPERT_RECOVERED`.

## Changements
- Palette visuelle harmonisée avec l'identité HorizonXpert : bleu institutionnel, bleu nuit et orange.
- Contraste renforcé dans la navigation, les libellés et les états.
- Tableau de bord exécutif plus lisible : bandeau de pilotage, indicateurs, panneaux d'activité et cartes.
- Uniformisation des boutons, formulaires, tableaux, cartes de modules et écrans de sécurité.
- Amélioration des tailles tactiles et de la lisibilité sur téléphone.
- Respect des préférences de réduction des animations.
- Styles limités à l'administration privée ; le site public n'est pas modifié.

## Sécurité et périmètre
- Aucun changement de schéma Supabase.
- Aucune migration automatique.
- Aucun changement des rôles/RLS.
- Aucun secret ni clé privée ajouté au frontend.
- Aucun déploiement Netlify.

## Application
Le script sauvegarde les fichiers remplacés dans `backups/`, puis copie les deux fichiers du patch.

Après application :
```bash
cd ~/HORIZONXPERT_RECOVERED
npm run build
```

## Photo de profil
Le code de téléversement existe déjà. Pour que la photo fonctionne, le bucket privé `hx-avatars` doit être créé dans le projet Supabase HORIZONXPERT.

Dans Supabase → SQL Editor, exécuter le fichier :
`supabase/manual/HX_AVATAR_STORAGE_SETUP.sql`

Le résultat attendu est un bucket `hx-avatars` avec `public = false` et quatre politiques `hx_avatars_*`. Ne pas rendre ce bucket public. Après exécution, recharger l'administration et choisir la photo via l'avatar du menu latéral ou de l'en-tête.

## Contrôle
Le patch ne déclare pas le build comme réussi. Le résultat de `npm run build` doit être vérifié dans Termux après application.
