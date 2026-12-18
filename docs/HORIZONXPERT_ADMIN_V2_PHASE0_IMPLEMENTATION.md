# HORIZONXPERT ADMIN V2 — Lot V2.0 / Phase 0

## Objectif livré dans ce patch

- Remplacer la vue générale rudimentaire du Control Center par un tableau de bord exécutif V2.
- Présenter une vue adaptée au rôle administrateur courant.
- Afficher des exemples métier clairement étiquetés comme démonstration.
- Conserver les écrans existants : utilisateurs, audit, écosystèmes, modules et projets.
- Ajouter une migration additive pour les préférences personnelles de tableau de bord.

## Fichiers ajoutés

- `src/components/AdminV2Dashboard.tsx`
- `src/admin-v2-dashboard.css`
- `docs/HORIZONXPERT_ADMIN_V2_ARCHITECTURE.md`
- `docs/HORIZONXPERT_ADMIN_V2_PHASE0_IMPLEMENTATION.md`
- `supabase/migrations/202611210003_hx_admin_v2_dashboard_preferences.sql`

## Fichier modifié

- `src/pages/AdminControlCenter.tsx` : branchement du nouveau tableau de bord dans l'onglet Vue générale.

## Règles de données

- Les exemples de finance, marketing, projets, investisseurs, communication, traduction et technique sont fictifs.
- Aucun exemple n'est inséré dans Supabase.
- Les nombres de pôles et de modules proviennent du registre Supabase lorsque la requête réussit.
- Les raccourcis sont filtrés selon les droits déjà connus par l'interface. Les politiques RLS restent la protection réelle.
- Cette première livraison ne prétend pas activer RBAC V2 de bout en bout.

## Migration

La migration crée `hx_user_dashboard_preferences`, active RLS et limite toutes les opérations à `auth.uid()`. Elle ne touche pas aux tables existantes. Vérifier le JSON `admin_v2_dashboard_preferences_verification` après exécution.

## Application locale dans Termux

1. Créer une sauvegarde du dépôt actuel.
2. Extraire le ZIP du patch dans `~/HORIZONXPERT_RECOVERED` en préservant les chemins.
3. Exécuter `npm ci` puis `npm run build`.
4. Lancer `npm run dev -- --host 0.0.0.0` et vérifier `/admin` sur mobile.
5. Tester au minimum les profils Super Admin, administrateur général, finance, projets, marketing et auditeur.
6. Ne pas déployer tant que les tests n'ont pas été validés.

## Contrôles à effectuer dans Supabase

- Vérifier que le projet ouvert est le projet HORIZONXPERT dédié.
- Vérifier l'existence de la table et l'activation RLS.
- Tester qu'un utilisateur A ne peut pas lire ou modifier les préférences d'un utilisateur B.
- Tester qu'un utilisateur non connecté ne peut pas lire les préférences.

## Limites connues

- La personnalisation enregistrée des widgets n'est pas encore branchée à l'interface ; la migration prépare le stockage.
- Les espaces non administrateurs (client, vendeur, fournisseur, partenaire, collaborateur) seront traités dans le lot V2.1 après audit du schéma réel `hx_user_profiles` et des politiques RLS.
- Les connecteurs WooCommerce, Meta et Google ne sont pas activés dans ce lot.
