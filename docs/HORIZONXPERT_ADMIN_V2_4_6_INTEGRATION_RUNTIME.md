# HORIZONXPERT ADMIN V2.4.6 — Integration Runtime Foundation

## 1. Objectif

V2.4.6 fait évoluer le catalogue V2.4.5 vers un socle de connexion exploitable et gouverné. Cette version prépare le runtime serveur, les contrôles de configuration, le chiffrement des identifiants et les périmètres RBAC du groupe.

Cette version ne réalise pas encore d'appel API vers Google, Meta, WhatsApp, TikTok, les prestataires de paiement ou les ERP. Un contrôle de configuration ne constitue jamais une preuve de connexion fournisseur.

## 2. Changements livrés

- Ajout des colonnes `scope_type` et `scope_id` au registre `hx_integrations` ; les fiches existantes restent au périmètre `global`.
- RLS du registre et des événements alignée sur `hx_has_permission` et les périmètres `global`, `company`, `ecosystem`, `project`, `department`, `country` et `region`.
- Nouveau journal append-only `hx_integration_checks` pour les contrôles de configuration et, ultérieurement, les tests de connectivité, d'autorisation et de synchronisation.
- Nouveau coffre `hx_integration_secrets`, inaccessible aux rôles `anon` et `authenticated` et réservé au rôle serveur `service_role`.
- Chiffrement AES-256-GCM côté Edge Function, IV aléatoire de 96 bits et données associées liées à l'identifiant de connexion et au fournisseur.
- Nouveau statut `credentials_configured`, distinct de `connected`. Les statuts `credentials_configured`, `connected` et `error` ne peuvent être définis que par un runtime de confiance.
- Nouvelle Edge Function `hx-integration-runtime` avec authentification de session, contrôle `integrations.manage`, allowlist CORS et réponses sans secret.
- L'interface affiche les vérifications récentes et permet de contrôler la préparation d'une fiche.

## 3. Limites et garanties

- Aucun secret n'est ajouté au code React, à une variable `VITE_*`, à Git ou à un ZIP.
- Le navigateur ne lit et n'écrit jamais `hx_integration_secrets`.
- La fonction ne renvoie jamais les identifiants enregistrés.
- Les journaux ne contiennent que des statuts, codes d'erreur sûrs et résumés fixes.
- `check_configuration` vérifie seulement la présence d'un coffre chiffré. Il n'envoie aucune requête au fournisseur.
- Le statut `connected` reste réservé à un futur adaptateur serveur ayant réellement validé l'API externe.
- Les nouvelles fiches créées par l'interface restent au périmètre `global`. Les autres périmètres sont préparés dans le schéma ; l'interface de sélection des entreprises/écosystèmes sera ajoutée après validation du référentiel des entités du groupe.

## 4. Migration Supabase

Fichier manuel : `supabase/manual/HX_INTEGRATION_RUNTIME_V2_4_6.sql`

Migration versionnée : `supabase/migrations/202611210007_hx_integration_runtime.sql`

Vérification : `supabase/verify_hx_integration_runtime_v2_4_6.sql`

À exécuter uniquement dans le projet Supabase **HORIZONXPERT**. Les migrations V2.4.4 et V2.4.5 doivent déjà être présentes. Le script est additif et réexécutable ; il ne supprime aucune table métier ni aucune fiche existante.

Résultats attendus :

- `hx_integrations`, `hx_integration_events`, `hx_integration_checks` et `hx_integration_secrets` ont RLS activée.
- `hx_integrations`, `hx_integration_events` et `hx_integration_checks` ont une politique SELECT limitée par RBAC et périmètre.
- `hx_integration_secrets` n'a aucune politique client et aucun privilège pour `anon` ou `authenticated`.
- Les 30 entrées du catalogue V2.4.5 et les fiches existantes sont conservées.

## 5. Déploiement de l'Edge Function

La fonction attend les variables d'environnement Supabase natives `SUPABASE_URL`, `SUPABASE_ANON_KEY` et `SUPABASE_SERVICE_ROLE_KEY`, fournies par l'environnement Edge Functions.

Deux secrets supplémentaires sont nécessaires :

- `HX_INTEGRATION_ENCRYPTION_KEY` : clé AES-256 de 32 octets encodée en Base64.
- `HX_ALLOWED_ORIGINS` : liste séparée par des virgules des origines exactes autorisées, par exemple `http://127.0.0.1:5173,http://localhost:5173` et l'origine HTTPS réelle de l'administration lorsqu'elle sera déployée.

Générer la clé une seule fois avec Node :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Conserver cette clé dans un gestionnaire de secrets sécurisé et ne jamais la publier dans le dépôt, le navigateur ou une conversation. Ne pas la régénérer après stockage de secrets chiffrés : une rotation exige un processus de déchiffrement/réchiffrement contrôlé.

Depuis le dossier du projet, après installation du Supabase CLI et connexion au bon compte :

```bash
supabase link --project-ref <PROJECT_REF_HORIZONXPERT>
supabase secrets set HX_INTEGRATION_ENCRYPTION_KEY=<CLE_BASE64> HX_ALLOWED_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
supabase functions deploy hx-integration-runtime
```

Ne pas placer la clé dans `.env.local` ni dans une variable `VITE_*`. Le JWT de l'utilisateur est vérifié dans la fonction et les autorisations sont contrôlées côté serveur.

## 6. Installation locale dans Termux

1. Conserver une copie de l'archive source et du dossier `~/HORIZONXPERT_RECOVERED`.
2. Extraire le ZIP V2.4.6 dans `$HOME`.
3. Exécuter `bash HORIZONXPERT_ADMIN_V2_4_6_INTEGRATION_RUNTIME_PATCH/apply-hx-admin-v2-4-6.sh "$HOME/HORIZONXPERT_RECOVERED"`.
4. Exécuter `node scripts/test-hx-integration-v2-4-6.mjs`.
5. Exécuter `npm run build` et arrêter si le build échoue.
6. Exécuter le SQL manuel dans Supabase HORIZONXPERT.
7. Exécuter `supabase/verify_hx_integration_runtime_v2_4_6.sql`.
8. Configurer les deux secrets Edge Function, puis déployer `hx-integration-runtime`.
9. Ouvrir `/admin` → « Extensions & intégrations » et lancer « Vérifier la configuration » sur une fiche de test.
10. Vérifier que le contrôle est journalisé et qu'aucun fournisseur externe n'est présenté comme connecté.

Le script d'application crée une sauvegarde horodatée des fichiers remplacés. Il ne lance ni SQL, ni déploiement Edge Function, ni déploiement Netlify.

## 7. Tests

Le script `scripts/test-hx-integration-v2-4-6.mjs` exécute 12 contrôles statiques sur la migration, les privilèges, le runtime, le chiffrement et l'interface. Il ne remplace pas le build TypeScript complet, les tests RLS sur le projet hébergé ni un test d'intégration réel avec un fournisseur.

Tests opérationnels à effectuer après migration et déploiement :

- profil Super Admin : peut consulter et gérer une fiche globale ;
- profil Auditeur : peut consulter si `integrations.read` est accordé, mais ne peut ni enregistrer ni supprimer des identifiants ;
- utilisateur sans permission : reçoit HTTP 403 ;
- origine non autorisée : reçoit HTTP 403 ;
- secret absent : le contrôle retourne `skipped` et n'appelle aucun fournisseur ;
- coffre présent : le contrôle retourne `succeeded` uniquement pour la configuration, sans marquer `connected` ;
- accès direct client à `hx_integration_secrets` : refusé ;
- secret chiffré : aucune valeur en clair dans les journaux, réponses ou tables accessibles au client.

## 8. Étapes suivantes

- **V2.4.7 — Google Read-only Connectors :** flux OAuth serveur, callback anti-CSRF/state, rafraîchissement des jetons chiffrés et premiers adaptateurs Google Analytics 4 et Search Console.
- **V2.4.8 — Google Business Profile & Ads :** uniquement après confirmation de l'éligibilité API, des permissions et des approbations requises.
- **V2.4.9 — Meta, WhatsApp, TikTok et YouTube :** autorisations minimales, revue d'application, webhooks signés et quotas.
- **V2.5.0 — Paiements :** CinetPay, FedaPay et autres passerelles selon pays, contrat marchand, idempotence, remboursements et rapprochement.
- **V2.5.1+ — ERP, logistique, BI et automatisations :** Odoo/Sage, transporteurs, observabilité, workflows et connecteurs par entreprise.

Chaque connecteur est livré séparément avec tests, scopes minimaux, journalisation, reprise sur erreur et procédure de révocation.
