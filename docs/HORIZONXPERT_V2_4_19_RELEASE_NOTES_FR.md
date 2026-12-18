# HORIZONXPERT V2.4.19 — Expérience publique et séparation des espaces

## Objectif de la version

La V2.4.19 corrige la confusion entre les modules internes de gestion et les offres destinées au public. Elle transforme le portail public en point d’entrée commercial et institutionnel, tout en conservant les 19 modules dans l’administration.

## Changements publics

- Suppression du catalogue public des 19 modules et redirection des anciennes routes `/modules` et `/modules/:code` vers `/solutions`.
- Nouvelle page **Offres & services** avec sept domaines d’intervention : commerce/sourcing, équipements, installation/maintenance, agriculture, ingénierie/numérique, représentation/distribution et structuration de projets.
- Les sept domaines sont explicitement signalés **En préparation**. Les textes ne promettent ni stock, ni disponibilité, ni prix, ni délai sans confirmation écrite.
- Ajout d’un carrousel institutionnel « À la une » alimenté par les contenus publiés.
- Ajout de flux conditionnels pour les campagnes publicitaires et les logos de partenaires. Ils restent masqués tant qu’aucune campagne réelle ou aucun partenaire confirmé n’est publié.
- Le portail des écosystèmes présente HORIZONXPERT, EQUIPMALL et NENYO, sans exposer les modules de gouvernance.

## Changements administratifs

- Les 19 modules, leur registre, leurs dépendances, leurs statuts et leur CMS restent dans le Control Center.
- Le bouton d’aperçu du CMS des modules ouvre désormais un aperçu privé dans l’administration.
- Ajout d’un espace distinct **Catalogue public & contenus** pour créer, modifier, publier ou archiver des offres, services, bannières, actualités, partenaires et campagnes.
- Le CMS public permet de téléverser des images JPEG, PNG, WebP ou AVIF (8 Mo maximum) dans un stockage public réservé aux médias du site.
- Les logos de partenaires ne doivent être publiés qu’après confirmation de la relation et autorisation d’utilisation.

## Supabase et sécurité

Migration additive : `supabase/migrations/202611260002_hx_public_content_and_private_modules.sql`.

Elle :

1. crée `public.hx_public_content_items` avec RLS ;
2. publie sept fiches de services et trois bannières initiales, toutes avec un statut de préparation explicite ;
3. crée le bucket public `hx-public-media` pour les images destinées au site ;
4. retire l’accès anonyme aux tables du CMS des 19 modules ;
5. rend privé le bucket dédié `hx-module-media` et convertit les anciennes références publiques en références de stockage privé ;
6. conserve les enregistrements du registre des modules, les statuts opérationnels, les dépendances, les permissions et les intégrations.

La migration ne doit être exécutée que dans le projet Supabase HORIZONXPERT. Vérification en lecture seule : `supabase/manual/HX_V2_4_19_PUBLIC_CONTENT_VERIFY.sql`.

## Configuration locale

Le fichier `.env.example` contient les identifiants publics du projet Supabase HORIZONXPERT. Le script `scripts/prepare-termux.sh` crée `.env.local` sans écraser une configuration déjà présente. Aucune clé `service_role` n’est incluse.

## Tests et limites de validation

- Tests statiques : **197/197 réussis**.
- Transpilation syntaxique TypeScript/TSX : **37 fichiers vérifiés, zéro diagnostic syntaxique** (ce contrôle ne remplace pas le type-check complet).
- La compilation Vite n’a pas pu être exécutée dans l’environnement de préparation, car l’accès à `registry.npmjs.org` a échoué par résolution DNS (`EAI_AGAIN`).
- Le build doit donc être confirmé dans Termux après `npm ci`, `npm run test:static` et `npm run build`.
- Aucun changement n’a été déployé sur Netlify depuis cette archive.
