# HORIZONXPERT ADMIN V2 — Cahier d'architecture technique

**Version :** 1.0 — 20 novembre 2026  
**Statut :** architecture cible approuvée, réalisation progressive  
**Produit :** HORIZONXPERT Enterprise Operating System  
**Maison mère :** HORIZONXPERT  
**Écosystème commercial prioritaire :** EQUIPMALL

---

## 1. Vision et objectifs

HORIZONXPERT ADMIN V2 doit devenir le point de pilotage numérique du groupe : une expérience unifiée pour administrer les organisations, les six pôles stratégiques, les projets, les équipes, les opérations, les finances, les partenaires, les écosystèmes numériques et les services externes.

La plateforme ne doit pas être un assemblage de plugins ni un clone de WordPress. Elle doit combiner :

- la simplicité d'accès et la visibilité d'un tableau de bord de type Jetpack ;
- la profondeur fonctionnelle d'un ERP d'entreprise ;
- la souplesse d'un CRM et d'un système de gestion de projets ;
- une couche marketing, commerce et publicité ;
- un centre d'intégrations API ;
- une couche d'intelligence artificielle gouvernée ;
- une expérience mobile et desktop cohérente.

### Objectifs mesurables

1. Donner à chaque utilisateur un espace correspondant à son profil, ses rôles et son périmètre d'accès.
2. Centraliser les indicateurs sans centraliser abusivement les droits : une vue consolidée ne doit jamais exposer les données non autorisées.
3. Permettre l'ajout de modules sans réécrire le noyau.
4. Connecter des services tiers sans leur donner un accès direct au cœur de données.
5. Séparer strictement les données réelles, les données de démonstration et les données de test.
6. Assurer la traçabilité des opérations sensibles et la réversibilité des intégrations.
7. Préserver les fonctionnalités déjà livrées et les données existantes.

## 2. État de départ vérifié

La base auditée est une application React 19, TypeScript, Vite 6, React Router 7, Supabase JS 2 et PostgreSQL, hébergée sur Netlify.

Les éléments déjà présents dans le dépôt source sont :

- six pôles stratégiques P1 à P6 ;
- dix-neuf entrées dans le registre des modules ;
- un Control Center avec authentification Supabase ;
- un registre d'écosystèmes ;
- un registre de modules et de dépendances ;
- un portefeuille de projets avec NENYO et EQUIPMALL comme dossiers prioritaires ;
- un espace projet avec jalons, risques et synthèse financière ;
- une base de rôles et permissions RBAC V2 dans PostgreSQL, mais pas encore consommée de bout en bout par l'interface et toutes les politiques RLS.

**Limite importante :** le nombre de modules enregistrés ne signifie pas que ces modules sont réalisés ou exploitables. L'audit de Phase 3C indique également que la présence des migrations dans le dépôt ne prouve pas leur exécution dans le projet Supabase en production.

## 3. Principes d'architecture

### 3.1 Modulaire, pas monolithique

Chaque domaine fonctionnel possède son contrat, ses composants, ses services, ses permissions, ses tests et ses migrations. Les modules communiquent via des interfaces documentées et des événements métier lorsque cela est nécessaire.

### 3.2 API-first et intégration contrôlée

Les systèmes externes communiquent avec HORIZONXPERT via un Integration Hub. Aucun connecteur tiers ne reçoit un accès direct non contrôlé aux tables métier.

### 3.3 Sécurité à plusieurs niveaux

Les contrôles d'accès sont appliqués dans l'interface, les fonctions serveur et PostgreSQL RLS. L'interface peut masquer une action, mais seule la politique serveur/base de données autorise réellement l'opération.

### 3.4 Données réelles et démonstrations séparées

Les exemples visuels sont identifiés comme fictifs, ne sont pas insérés dans les tables de production et ne sont jamais agrégés dans les KPI réels. Les données de démonstration ne doivent pas être utilisées comme preuves de financement, de chiffre d'affaires, de performance ou d'activité.

### 3.5 Progressivité et réversibilité

Chaque évolution est livrée derrière un contrôle d'activation. Une migration est additive autant que possible. Toute évolution de schéma est accompagnée d'une sauvegarde, d'une vérification, d'un plan de retour arrière et de tests.

## 4. Architecture logique cible

### Couche A — Expérience utilisateur

- application web responsive ;
- espace mobile prioritaire ;
- navigation contextuelle par rôle ;
- tableaux de bord personnalisables ;
- centre de notifications ;
- recherche globale ;
- centre d'aide et documentation ;
- accès aux tâches, approbations et éléments récents.

L'application existante React/TypeScript reste le socle de l'interface. Le système de navigation V2 doit être introduit progressivement dans les routes existantes sans casser le site public.

### Couche B — Noyau ERP

Domaines fonctionnels prévus :

1. Identités, organisations, utilisateurs et habilitations.
2. CRM Groupe : prospects, clients, fournisseurs, partenaires, investisseurs et interactions.
3. Projets et portefeuille : cadrage, budgets, jalons, livrables, risques et décisions.
4. Finance & BI : budgets, engagements, dépenses, rapprochements, tableaux de bord et exports.
5. Achats & sourcing : demandes, consultations, comparatifs, commandes et fournisseurs.
6. Opérations & actifs : équipements, inventaire, ordres de travail, logistique, maintenance et SAV.
7. Gestion documentaire : dossiers, versions, accès, preuves et conservation.
8. Gouvernance : décisions, validations, audit et gestion des politiques.

### Couche C — Croissance et commerce

- marketing et campagnes ;
- publicité et promotion ;
- référencement et acquisition ;
- e-commerce et catalogue ;
- gestion des commandes ;
- affiliation et fidélisation ;
- communication multicanale ;
- analytics et mesure des conversions.

### Couche D — Intelligence et automatisation

- assistants IA par domaine ;
- recherche et extraction documentaire ;
- OCR et classification ;
- génération assistée de contenus et dossiers ;
- traduction assistée avec relecture humaine ;
- détection d'anomalies et alertes ;
- prévisions et recommandations.

Les fonctions IA doivent respecter les permissions de l'utilisateur, ne pas contourner RLS, journaliser les actions sensibles et demander une validation humaine avant les décisions financières, juridiques ou contractuelles.

### Couche E — Infrastructure

- Supabase Auth pour l'identité ;
- PostgreSQL pour les données transactionnelles ;
- RLS pour l'isolation des données ;
- Supabase Storage pour les fichiers privés, avec politiques de buckets et d'objets ;
- fonctions serveur / Edge Functions pour les appels nécessitant des secrets ;
- Netlify pour l'hébergement du frontend ;
- journalisation, surveillance, sauvegardes et procédures de restauration.

## 5. Modèle d'identité, organisation et autorisations

### 5.1 Concepts à distinguer

- **Utilisateur :** identité Auth individuelle.
- **Organisation :** société, entité, institution ou partenaire.
- **Membership :** relation entre un utilisateur et une organisation.
- **Rôle :** ensemble de responsabilités métier.
- **Permission :** action précise sur un domaine ou une ressource.
- **Scope :** périmètre d'application d'un rôle ou d'une permission : global, pôle, organisation, projet ou ressource.

Un utilisateur pourra cumuler plusieurs rôles, éventuellement sur des périmètres différents. L'interface affichera les capacités effectives, mais la base restera l'autorité finale.

### 5.2 RBAC V2 — exigence de mise en production

Les tables `hx_admin_roles`, `hx_permissions`, `hx_role_permissions` et `hx_admin_role_assignments` et les fonctions de permission existantes constituent une base, pas encore une autorisation complète.

Avant d'utiliser les rôles multiples en production, il faudra :

1. auditer les rôles hérités dans `hx_admin_profiles` ;
2. définir la matrice de permissions officielle ;
3. intégrer les affectations et scopes dans les écrans d'administration ;
4. migrer les politiques RLS domaine par domaine ;
5. tester explicitement les cas autorisés et refusés ;
6. maintenir un mode de compatibilité contrôlé pendant la transition ;
7. supprimer les anciens chemins uniquement après preuve de parité.

Les autorisations doivent être refusées par défaut. Les rôles financiers, investisseurs, marketing, communication et auditeur ne doivent pas hériter implicitement des droits d'administration globale.

## 6. Tableaux de bord par utilisateur

Le tableau de bord est composé de widgets versionnés. Chaque widget déclare :

- son identifiant et sa version ;
- les permissions nécessaires ;
- son périmètre de données ;
- sa source (réelle, démonstration ou test) ;
- sa fréquence d'actualisation ;
- son état de disponibilité.

Les profils de départ comprennent : Super Admin, Administrateur général, Finance, Projets, Investisseurs, Marketing, Communication, Traduction, Administration technique, Auditeur, Collaborateur, Client, Vendeur, Fournisseur, Partenaire et Représentant commercial.

Un rôle n'est pas un type de compte. Un même utilisateur peut être, par exemple, collaborateur d'une organisation et représentant commercial sur un autre périmètre.

Les préférences d'affichage (ordre, widgets masqués, filtres et disposition) sont stockées séparément des données métier. La première migration V2 ajoute `hx_user_dashboard_preferences`, avec RLS strictement limitée au propriétaire de la préférence.

## 7. Integration Hub

### 7.1 Rôle

Le Hub est l'unique point d'orchestration des connecteurs externes. Il gère les connexions, autorisations, webhooks, synchronisations, erreurs, limites d'API et journaux.

### 7.2 Connecteurs envisagés

| Domaine | Services possibles | Usage |
|---|---|---|
| E-commerce | WooCommerce | Catalogue, commandes, coupons, clients |
| Publicité | Meta Marketing API, Google Ads API | Campagnes, dépenses, conversions |
| Analyse | Google Analytics, Search Console | Trafic, référencement et conversions |
| Communication | WhatsApp Business Platform, email provider | Notifications et campagnes autorisées |
| Création | Canva et outils médias | Production de supports |
| Automatisation | Webhooks et orchestrateur dédié | Déclencheurs et synchronisation |

La disponibilité, les quotas, les approbations développeur, les autorisations OAuth et les coûts doivent être vérifiés pour chaque fournisseur avant activation.

### 7.3 Règles techniques

- Les secrets sont conservés côté serveur ou dans un gestionnaire de secrets ; jamais dans React, dans une variable `VITE_` ou dans Git.
- Chaque connecteur a un compte technique, des scopes minimaux et une procédure de révocation.
- Les webhooks vérifient leur signature et leur horodatage.
- Les opérations sont idempotentes et protégées contre les doublons.
- Les appels sont soumis à des limites, des délais d'expiration et des reprises contrôlées.
- Les événements entrants et sortants sont journalisés sans conserver inutilement des données personnelles.
- Une synchronisation en erreur ne doit pas bloquer les autres modules.
- Les données synchronisées portent une provenance et une date de dernière mise à jour.

### 7.4 WooCommerce

WooCommerce est un connecteur commercial, pas le noyau ERP et pas automatiquement le moteur central d'EQUIPMALL. Il peut alimenter des boutiques ou canaux de vente. Les commandes, produits et clients doivent être reliés à des identifiants de correspondance explicites. Les extensions WordPress ne sont pas installées dans l'application React. Les flux de paiement et de remboursement restent sous les contrôles du prestataire et les validations réglementaires applicables.

## 8. Gouvernance des six pôles

Le modèle de données conserve les codes P1 à P6 comme référentiel. Les modules peuvent être transversaux ou rattachés à un pôle. Les données métier doivent être liées à une organisation et, lorsque pertinent, à un pôle, un projet ou un écosystème.

Un registre de module ne devient pas automatiquement une fonctionnalité active. L'activation exige : schéma prêt, permissions vérifiées, interface terminée, tests passés, documentation, propriétaire désigné, supervision et validation du Super Admin.

## 9. Données, sécurité et conformité

- RLS activée sur toute table contenant des données privées ou métier.
- Politiques testées avec des utilisateurs de rôles et scopes différents.
- Aucun secret service-role côté client.
- MFA recommandé pour les comptes à privilèges élevés.
- Journalisation des changements d'accès, approbations et opérations sensibles.
- Minimisation des données personnelles et politique de conservation définie.
- Fichiers privés servis via URLs signées et durée limitée.
- Sauvegardes vérifiées et tests de restauration périodiques.
- Environnements distincts pour développement, test et production.
- Procédure de gestion des incidents et révocation de connecteurs.

R3 Crowdfunding reste en mode préparation et expressions d'intérêt uniquement. Aucune collecte, souscription, conservation de fonds ou transaction financière ne doit être activée sans validation juridique, réglementaire, prestataire et opérationnelle documentée.

## 10. UX et design system

L'interface doit être professionnelle, dense sans être encombrée et cohérente sur mobile, tablette et desktop.

- navigation latérale sur grand écran et navigation compacte sur mobile ;
- en-tête global avec recherche, notifications et compte ;
- espace de travail contextualisé ;
- cartes KPI avec source et date de mise à jour ;
- tables avec filtres, tri, pagination et états vides explicites ;
- formulaires avec validation, sauvegarde et messages d'erreur compréhensibles ;
- couleurs de statut cohérentes ;
- contrastes WCAG 2.2 AA visés ;
- états de chargement, erreur, absence de données et absence de droits systématiques.

Le design system doit être centralisé dans des tokens CSS et composants réutilisables. Les styles des modules ne doivent pas polluer le site public.

## 11. Architecture logicielle cible du dépôt

```text
src/
  app/                 # bootstrap, routes, providers
  components/
    shell/             # navigation globale, header, sidebar
    dashboard/         # widgets, layouts, états de données
    ui/                # composants visuels communs
  modules/
    identity/
    crm/
    projects/
    finance/
    procurement/
    operations/
    marketing/
    commerce/
    integrations/
    ai/
  lib/
    supabase/
    auth/
    permissions/
    telemetry/
  styles/
    tokens.css
    components.css
supabase/
  migrations/
  functions/
docs/
  architecture/
  runbooks/
  acceptance-tests/
```

Cette cible est une direction de refactorisation, pas une exigence de déplacer immédiatement tous les fichiers. Les composants actuels sont conservés et migrés par domaine.

## 12. Tests et qualité

### Tests unitaires

- fonctions de calcul et formatage ;
- résolution des capacités et visibilité des widgets ;
- validation des schémas de formulaire ;
- transformations et correspondances des données d'intégration.

### Tests d'intégration

- authentification et récupération du profil ;
- appels Supabase ;
- RLS par rôle et scope ;
- sauvegarde des préférences utilisateur ;
- webhooks signés et événements idempotents.

### Tests de bout en bout

- connexion, déconnexion, réinitialisation ;
- navigation selon rôle ;
- refus d'accès à une ressource non autorisée ;
- affichage responsive mobile/tablette/desktop ;
- erreurs réseau, absence de données et migration manquante.

### Portes de qualité obligatoires

1. `npm ci` réussi ;
2. `npm run build` réussi ;
3. tests unitaires et d'intégration réussis ;
4. migrations vérifiées sur une base de test ;
5. matrice RLS validée ;
6. recette manuelle mobile ;
7. sauvegarde et procédure de retour arrière prêtes ;
8. validation Super Admin avant déploiement.

## 13. Feuille de route de réalisation

| Lot | Périmètre | Critère de sortie |
|---|---|---|
| V2.0 | Architecture, shell de tableau de bord, vues par rôle, données de démonstration isolées | Build validé, responsive, aucune écriture de démo en base |
| V2.1 | Préférences de tableau de bord, profils utilisateurs et séparation rôle/type de compte | RLS propriétaire testée, aucun accès croisé |
| V2.2 | RBAC V2 de bout en bout et scopes | Matrice positive/négative validée sur chaque domaine |
| V2.3 | CRM Groupe, organisations et partenaires | Parcours métier et audit validés |
| V2.4 | Integration Hub et premier connecteur en lecture seule | Secrets côté serveur, webhook signé, journal et révocation testés |
| V2.5 | WooCommerce, marketing et analytics | Synchronisation contrôlée, idempotence et rapprochement |
| V2.6 | Finance, BI et workflows d'approbation | Séparation des tâches, exports et audit validés |
| V2.7 | IA et automatisations | Permissions respectées, validation humaine et journalisation |
| V2.8 | Espaces client, vendeur, fournisseur et partenaire | Isolation organisationnelle et recette utilisateur |

## 14. Stratégie de livraison et retour arrière

Chaque lot doit produire :

- un ZIP source de référence ;
- une sauvegarde datée avant modification ;
- un patch limité aux fichiers modifiés ;
- des migrations SQL séparées ;
- un script de vérification ;
- un rapport de tests ;
- une procédure d'application et de retour arrière.

Ne jamais déployer directement depuis une archive non vérifiée. Ne jamais exécuter une migration sur EQUIPMALL par erreur : le projet cible est le projet Supabase dédié HORIZONXPERT.

---

## Annexe A — Première migration V2

`202611210003_hx_admin_v2_dashboard_preferences.sql` ajoute uniquement les préférences personnelles des tableaux de bord. Chaque utilisateur peut lire, créer, modifier et supprimer ses propres préférences. La migration ne modifie ni les rôles existants, ni les données métier, ni l'activation des modules.

## Annexe B — Décisions explicitement exclues de V2.0

- Pas d'activation automatique des 19 modules du registre.
- Pas de migration RBAC globale sans matrice et tests.
- Pas de stockage de secrets dans le frontend.
- Pas de lancement automatique de campagnes publicitaires.
- Pas de collecte d'argent ou de souscription R3.
- Pas de remplacement d'EQUIPMALL par WooCommerce.
- Pas de suppression des tables ou colonnes existantes dans les premières migrations V2.
