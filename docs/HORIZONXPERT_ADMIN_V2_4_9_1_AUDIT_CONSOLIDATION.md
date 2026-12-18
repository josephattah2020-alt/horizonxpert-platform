# HORIZONXPERT ADMIN V2.4.9.1 — Audit technique et consolidation

Date de l'audit : 21 novembre 2026  
Base examinée : `HORIZONXPERT_ADMIN_V2_4_9_CURRENT_SOURCE.zip`  
Taille de l'archive : 5 781 085 octets  
SHA-256 : `029c0c4299fab75c01c7c44fe6ec3034d820f477fb3975dc582f497a3be19c66`

## 1. Périmètre et limites

L'audit porte sur l'archive source V2.4.9 retrouvée dans la bibliothèque et extraite localement. L'archive ZIP passe le contrôle d'intégrité. Elle contient le code React/TypeScript, les migrations SQL, les fonctions Supabase, les documents techniques, les scripts statiques et les assets publics.

L'archive source initiale ne contenait pas `.git`, `node_modules`, `.env.example` ni `supabase/config.toml`. Cette consolidation ajoute un `.env.example` limité aux variables publiques du frontend. Aucun accès direct au projet Supabase en production, au déploiement Netlify ou aux secrets Edge Functions n'a été utilisé pendant cet audit. Les constats concernant la base live restent donc à confirmer avec `supabase/verify_hx_admin_v2_live_audit.sql` et les contrôles du tableau de bord Supabase.

Le build Vite/TypeScript n'a pas été relancé sur cette copie, car `node_modules` est volontairement absent. La capture Termux de l'utilisateur montre un build réussi, mais le dossier Termux n'est pas synchronisé avec cette archive : son `npm run test:integrations` indique que le script est absent alors que le `package.json` de cette archive le déclare.

## 2. Inventaire vérifié

- Frontend : React 19, TypeScript, Vite 6, React Router 7, Supabase JS 2.
- Hébergement cible : Netlify.
- 16 fichiers TSX, 7 fichiers TS, 12 feuilles CSS.
- 17 fichiers de migration SQL.
- 2 Edge Functions : `hx-google-oauth` et `hx-integration-runtime`.
- 3 suites de tests statiques : V2.4.6, V2.4.7 et V2.4.9.
- Le dépôt source contient des sauvegardes locales et des répertoires de patchs historiques ; ils doivent rester archivés, mais être exclus d'une future distribution propre si la traçabilité est conservée séparément.

## 3. Résultats des tests source

### Avant consolidation du harnais

- V2.4.9 : 22/22 tests statiques réussis.
- V2.4.6 : échec d'une assertion devenue obsolète ; le runtime V2.4.9 utilise `hx_can_access_integration` à la place du contrôle historique direct `hx_has_permission`. Après correction de l'assertion, 12/12 tests réussissent.
- V2.4.7 : 11/13 ; deux assertions obsolètes portaient sur le contrôle RBAC direct et sur l'usage de l'icône compacte dans le site public. Le site public utilise le logotype complet et l'administration l'icône compacte. Après correction des attentes, 13/13 réussissent.

### Après consolidation du harnais

`npm run test:static` exécute les trois suites, soit 47 assertions statiques au total. Ces assertions vérifient la cohérence du code source ; elles ne constituent pas des tests live Supabase, des tests E2E ni une validation réelle des API Google.

## 4. Architecture et fonctionnalités présentes

### Présent dans le code source

- Site institutionnel bilingue et contenus multilingues, navigation responsive, métadonnées SEO, favicon, logo complet et icône compacte.
- Authentification Supabase et profil personnel de base.
- Control Center avec gestion des profils administrateurs, audit, registres des écosystèmes et modules.
- Tableau de bord administrateur V2 avec vues par rôle et préférences personnelles persistées dans `hx_user_dashboard_preferences`.
- Centre de sécurité pour TOTP/MFA et révocation des autres sessions.
- Gestion de projets avec portefeuille, jalons, risques et synthèse financière limitée.
- Integration Hub avec catalogue, registres, événements, contrôles et stockage serveur chiffré.
- Sources Edge Functions pour OAuth Google et le runtime d'intégration.

### Limites fonctionnelles

- Le CMS reste principalement statique/source-controlled ; le workflow complet d'édition et de publication n'est pas livré.
- Le profil utilisateur n'est pas encore un système complet d'organisations, memberships, représentants et mandats.
- Le CRM Groupe n'est pas livré.
- Finance & BI n'est pas un grand livre comptable, un système de rapprochement bancaire ou un ERP financier complet.
- Invest, data rooms, achats, stocks, opérations, marketing, publicité, Academy et IA restent planifiés ou partiels.
- R3 Crowdfunding reste préparatoire : aucune collecte, souscription ou conservation de fonds n'est activée.
- WooCommerce, Meta, WhatsApp, Microsoft 365, Canva, Odoo, Sage et les autres cartes du catalogue ne sont pas des connecteurs opérationnels simplement parce qu'ils figurent dans le catalogue.

## 5. Registre des modules

L'initialisation du registre contient 19 modules : 3 actifs (M01, M03, M05), 3 en développement (M02, M04, M09) et 13 planifiés. Le nombre de modules inscrits n'est pas un indicateur du nombre de modules opérationnels.

P6 et M19 sont conservés : ils correspondent à la décision utilisateur du 20 novembre 2026 d'approuver six pôles actifs P1–P6 et 19 modules. Le Blueprint V1.2 du 19 novembre, encore soumis à validation, doit être actualisé pour refléter cette décision ultérieure. Ne pas ramener la base à quatre pôles ni supprimer M19.

La nomenclature de la feuille de route P0–P9 doit être différenciée des codes de pôles P1–P6. Recommandation documentaire : utiliser `PH0–PH9` pour les phases et conserver `P1–P6` pour les pôles.

## 6. Sécurité et RBAC

### Points positifs observés dans le code

- Aucun secret `service_role` ou secret Google en clair n'a été détecté dans les fichiers source inspectés. Les Edge Functions lisent les secrets depuis `Deno.env`.
- Les tables de secrets et d'états OAuth sont conçues pour être inaccessibles aux rôles client ; les Edge Functions utilisent le rôle serveur.
- Le chiffrement des credentials utilise AES-GCM avec clé de 32 octets, IV aléatoire et données additionnelles liées à l'intégration.
- OAuth utilise Authorization Code + PKCE, état haché, usage unique et expiration.
- V2.4.9 ajoute les droits `none/read/manage` par intégration et administrateur, avec expiration possible et contrôle Super Admin.

### Limite majeure

Le RBAC V2 n'est pas encore intégré de bout en bout. L'interface d'administration des utilisateurs utilise encore `hx_set_admin_profile` et le rôle unique `hx_admin_profiles.role`. Aucun appel frontend à `hx_assign_admin_role`, `hx_revoke_admin_role`, `hx_set_role_permissions`, `hx_create_admin_role` ou `hx_update_admin_role` n'a été trouvé. Plusieurs politiques RLS des domaines projets continuent d'utiliser `hx_has_admin_role`. V2.4.9 apporte une autorisation individuelle pour les intégrations, pas une matrice complète sur tous les modules.

Le tableau des droits V2.4.9 concerne les profils administrateurs actifs, pas encore tous les types de comptes (clients, vendeurs, fournisseurs, partenaires et collaborateurs).

## 7. Anomalies et risques techniques

1. **Désynchronisation Termux / archive :** le `package.json` Termux ne contient pas `test:integrations`, contrairement à l'archive V2.4.9. La source locale doit être alignée sur une base de référence avant d'autres patchs.
2. **Versions de migration dupliquées :** `202611200001_hx_avatar_storage.sql` et `202611200001_hx_portfolio_modules.sql` ont le même préfixe de version. Cela peut bloquer ou rendre ambigu un usage de Supabase CLI et de son registre de migrations. Ne pas renommer avant vérification de l'historique live.
3. **Script d'environnement manquant :** le README demande `cp .env.example .env.local`, mais `.env.example` était absent de l'archive. Il est ajouté dans cette consolidation avec uniquement des variables frontend publiques.
4. **Tests non agrégés et assertions obsolètes :** les tests V2.4.6 et V2.4.7 n'étaient pas intégrés à la commande npm et contenaient des attentes historiques. Ils sont corrigés et regroupés.
5. **Pas de tests unitaires/E2E dédiés :** aucune configuration Vitest, Playwright, Cypress ou Testing Library n'a été trouvée. Les tests actuels sont des assertions source-level.
6. **Version package :** `package.json` conserve `0.1.0` alors que les livraisons portent les versions V2.4.x. À normaliser dans une future politique de release.
7. **Configuration Supabase CLI absente :** aucun `supabase/config.toml` ni dossier `.git` n'est inclus dans l'archive. La traçabilité des migrations et l'état du dépôt ne peuvent pas être vérifiés ici.
8. **Durcissement web à prévoir :** `netlify.toml` configure quelques en-têtes, mais pas encore une politique CSP, HSTS et Permissions-Policy complète.

## 8. État des intégrations Google

Le code source V2.4.9 prépare une connexion directe pour Google Analytics 4, Google Search Console et Google Business Profile. Il ne livre pas encore les tableaux de bord GA4, les rapports Search Console, la gestion des avis Business Profile, la synchronisation planifiée ou Google Ads.

La connexion réelle reste non confirmée tant que la migration V2.4.9, les secrets Edge Functions, le déploiement des deux Edge Functions, les autorisations Google Cloud et les tests API ne sont pas validés. La portée Business Profile `business.manage` est plus large que la simple lecture effectuée actuellement ; l'accès doit donc être strictement limité.

## 9. État de déploiement

La capture Termux fournie montre un build Vite réussi dans le dossier local, mais ce dossier n'est pas synchronisé avec le `package.json` de l'archive examinée. La capture confirme aussi qu'aucune migration V2.4.9, aucun déploiement Edge Function et aucune publication Netlify n'ont été lancés par la procédure montrée.

Aucun test live RLS, aucun test de connexion Google et aucune vérification de déploiement Netlify n'a été réalisé dans le présent audit.

## 10. Plan de consolidation sans perte

### Lot A — Base source

1. Conserver l'archive V2.4.9 comme baseline horodatée et vérifier son SHA-256.
2. Sauvegarder le dossier Termux existant sans le supprimer.
3. Extraire la source auditée dans un nouveau dossier propre.
4. Exécuter `npm ci`, `npm run test:static`, `npm run build`.
5. Vérifier `/admin` et le site public sur mobile et desktop.

### Lot B — Base de données live

1. Vérifier que le projet Supabase sélectionné est HORIZONXPERT, jamais EQUIPMALL.
2. Exécuter le script de vérification read-only joint.
3. Comparer les migrations du dépôt à l'historique de migration live.
4. Résoudre le doublon de version `202611200001` uniquement après confirmation de l'historique.
5. Vérifier les objets V2.4.9 avant d'appliquer la migration.

### Lot C — Sécurité et RBAC

1. Construire la matrice officielle rôles × permissions × périmètres.
2. Ajouter l'interface de gestion des rôles multiples et délégations.
3. Migrer les politiques RLS domaine par domaine.
4. Tester les accès positifs et négatifs avec plusieurs comptes.

### Lot D — Intégrations Google

1. Appliquer et vérifier la migration V2.4.9 après sauvegarde et préflight.
2. Configurer les secrets côté Supabase uniquement.
3. Déployer `hx-google-oauth` et `hx-integration-runtime`.
4. Tester GA4, Search Console et Business Profile indépendamment.
5. Déployer le frontend Netlify après validation locale et live.

### Lot E — Modules métier

Priorité proposée : finaliser M09 Projects, puis M06 CRM, M04 Identity & Organizations, M18 Integration Hub, et ensuite les modules finance, achats, opérations, marketing et BI selon ressources et business case.

## 11. Règles de non-régression

- Aucune table, colonne, route, identité visuelle ou fonction existante ne sera supprimée sans décision tracée.
- Toute migration doit être sauvegardée, additive autant que possible, vérifiée et réversible.
- Les secrets ne doivent jamais apparaître dans React, `.env.local`, les ZIP ou les captures.
- Aucune fonctionnalité ne doit être marquée active sur la seule base de son entrée dans le registre.
- Les statuts de données réelles, de démonstration et de test restent séparés.
- Aucun déploiement n'est autorisé tant que les portes de qualité et les tests live ne sont pas passés.
