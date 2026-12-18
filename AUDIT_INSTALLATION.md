# HORIZONXPERT ADMIN V2.4.10 — Installation du patch RBAC (Termux)

Cette livraison ajoute la gestion des rôles complémentaires RBAC V2 et un durcissement initial des en-têtes Netlify. Elle est construite sur la source auditée V2.4.9.2. Elle ne remplace pas automatiquement le dossier de travail et ne lance aucune migration SQL ni publication.

## Installation recommandée

1. Télécharge `HORIZONXPERT_ADMIN_V2_4_10_RBAC_MULTIROLE_PATCH.zip` dans `Download`.
2. Décompresse le patch dans un dossier temporaire :

```bash
mkdir -p ~/hx-v2-4-10-patch
unzip -o ~/storage/downloads/HORIZONXPERT_ADMIN_V2_4_10_RBAC_MULTIROLE_PATCH.zip -d ~/hx-v2-4-10-patch
```

3. Applique-le à la source V2.4.9.2 actuelle. Le script vérifie les empreintes des fichiers de base et crée une sauvegarde avant toute copie :

```bash
bash ~/hx-v2-4-10-patch/apply-hx-v2-4-10-rbac.sh ~/HORIZONXPERT_RECOVERED
```

Si ton dossier porte un autre nom, remplace uniquement le chemin final par le chemin exact de ton projet. Si le script signale une empreinte différente, arrête-toi et transmets le message : ne force pas l'installation.

## Vérification locale

```bash
cd ~/HORIZONXPERT_RECOVERED
npm ci --include=dev --no-audit --no-fund
npm run test:static
npm run build
```

Résultat attendu des tests statiques : 60 contrôles réussis. Le build TypeScript/Vite doit également réussir avant publication.

## Vérification Supabase

Dans le projet Supabase dédié HORIZONXPERT, exécute d'abord le script read-only `supabase/verify_hx_rbac_multirole_v2_4_10.sql`, puis `supabase/verify_hx_admin_v2_live_audit.sql`. Ces scripts ne modifient pas la base. Vérifie notamment les quatre tables RBAC, RLS, les politiques, les fonctions et l'historique des migrations.

Attention : deux fichiers source portent actuellement le préfixe de migration `202611200001`. Ne renomme aucun fichier et n'utilise pas `supabase db push` avant d'avoir vérifié le nom exact enregistré dans `supabase_migrations.schema_migrations`.

## Recette minimale

- Avec le Super Admin : sélectionner un compte, attribuer un rôle complémentaire global et un rôle à périmètre limité, vérifier leur affichage, puis révoquer le rôle de test.
- Avec un compte administrateur ordinaire : vérifier que le panneau multi-rôles n'apparaît pas et que les RPC de gestion sont refusées.
- Avec le compte cible : vérifier `hx_my_admin_capabilities` et les accès réels sur les tables concernées.
- Tester le site public et `/admin` sur mobile et ordinateur.

Ne publie sur Netlify qu'après réussite des tests et vérification des droits en base. Ne partage jamais une clé `service_role` et ne l'insère jamais dans une variable `VITE_*`.
