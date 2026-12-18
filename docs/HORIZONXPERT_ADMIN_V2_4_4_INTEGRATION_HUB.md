# HORIZONXPERT ADMIN V2.4.4 — Integration Hub foundation

## Objectif

Introduire un centre de contrôle des intégrations externes, avec un registre sécurisé, une première vérification interne en lecture seule et une traçabilité des modifications.

## Fonctions livrées dans ce lot

- Ajout de l'entrée « Extensions & intégrations » dans la navigation d'administration.
- Accès au centre d'intégrations depuis le tableau de bord pour les profils autorisés.
- Contrôle en lecture seule de la session Supabase et du profil administrateur.
- Catalogue initial : WooCommerce, Google Analytics, Google Search Console, Meta Ads, WhatsApp Business, Canva et API partenaire.
- Création de fiches de connexion contenant uniquement des métadonnées non secrètes.
- États de préparation, attente de configuration côté serveur et désactivation.
- Journal append-only des créations, modifications et changements de statut.
- Permissions distinctes `integrations.read` et `integrations.manage`.
- RLS sur le registre et les événements ; seuls les profils autorisés peuvent consulter ou gérer les fiches.
- Les états `connected` et `error` sont réservés à un traitement serveur de confiance. Le navigateur ne peut pas déclarer une connexion comme vérifiée.
- Accès initial en lecture seule ; aucun connecteur externe n'est activé par la création d'une fiche.

## Limites explicites

Ce lot ne stocke aucun secret, clé API, jeton OAuth ou mot de passe. Il ne réalise pas encore de synchronisation WooCommerce, Google, Meta, WhatsApp ou Canva. La carte Supabase Core est un contrôle interne réel en lecture seule ; elle ne prouve pas qu'un fournisseur externe est connecté.

Le premier connecteur externe à activer sera préparé séparément après validation du domaine et du fournisseur. WooCommerce est prévu comme connecteur de catalogue en lecture seule, sans remplacer EQUIPMALL ni accéder à sa base de production.

## Migration Supabase

Fichier à exécuter dans le SQL Editor du projet **HORIZONXPERT uniquement** :

`supabase/manual/HX_INTEGRATION_HUB_SETUP.sql`

La migration correspondante est également placée dans :

`supabase/migrations/202611210005_hx_integration_hub.sql`

Après exécution, vérifier :

- les tables `hx_integrations` et `hx_integration_events` existent ;
- RLS est activée sur les deux tables ;
- les permissions `integrations.read` et `integrations.manage` existent ;
- les politiques de lecture et de gestion sont présentes ;
- la création d'une fiche produit un événement dans `hx_integration_events`.

## Sécurité

- Ne jamais placer une clé privée dans `VITE_*`, React, `.env.local` ou un fichier ZIP.
- Ne pas saisir de secret dans le formulaire du Hub.
- Les identifiants de fournisseur devront être configurés côté serveur, avec des scopes minimaux.
- Les événements ne contiennent ni URL complète, ni identifiant de compte, ni secret.
- Les connexions sont désactivées plutôt que supprimées afin de préserver la traçabilité.

## Installation locale dans Termux

1. Sauvegarder le dépôt.
2. Extraire le patch V2.4.4.
3. Exécuter `apply-hx-admin-v2-4-4.sh` en lui passant `~/HORIZONXPERT_RECOVERED`.
4. Exécuter `npm run build`.
5. Exécuter le SQL manuel dans le projet Supabase HORIZONXPERT.
6. Redémarrer Vite et ouvrir `/admin`, puis « Extensions & intégrations ».
7. Tester le contrôle Supabase Core, créer une fiche WooCommerce en lecture seule et vérifier son événement.

Aucune migration ni aucun déploiement n'est exécuté automatiquement par le patch.
