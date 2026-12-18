# HORIZONXPERT V2.4.19 — Portail public et CMS séparés

## 1. Objet de la version

La V2.4.19 applique une séparation nette entre le site public et l’administration interne.

- Le site public présente l’entreprise, ses six pôles, ses offres et services, ses plateformes, ses projets, ses actualités, ses partenaires confirmés et ses opportunités.
- Les 19 modules restent des fonctions internes de gouvernance, de gestion et d’exploitation. Ils ne sont pas des produits publics.
- EQUIPMALL et NENYO conservent leurs identités, infrastructures, administrations et finances autonomes.

## 2. Ce que le public peut découvrir

La page `/solutions` présente sept domaines d’intervention : commerce/sourcing, équipements et matériaux, installation/maintenance, agriculture, ingénierie/numérique, représentation/distribution et structuration de projets.

Les offres initiales portent le statut « En préparation ». Elles ne signifient pas qu’un stock, un prix, un délai, un contrat ou une capacité opérationnelle sont déjà confirmés. Les visiteurs peuvent soumettre une demande pour qualification.

L’accueil comprend un carrousel « À la une ». Les campagnes publicitaires et les logos partenaires sont affichés uniquement après création et publication d’éléments réels dans le CMS public. Aucun partenaire ou annonceur fictif n’est préchargé.

Les anciennes routes `/modules` et `/modules/:code` redirigent vers `/solutions`.

## 3. Espaces d’administration

- `/admin?tab=module-content` : CMS interne des 19 modules, avec dossiers, sections, KPI, médias, graphiques, FAQ et historique de révisions. L’aperçu est privé.
- `/admin?tab=public-content` : CMS distinct du catalogue public, des bannières, actualités, partenaires et campagnes.

Le CMS public autorise les états `draft`, `published` et `archived`, les traductions FR/EN et l’import d’images JPEG, PNG, WebP ou AVIF (8 Mo maximum).

## 4. Configuration locale et Termux

Le projet doit être installé dans le répertoire privé Termux, pas dans `/storage/emulated/0/Download`, afin d’éviter les erreurs de liens symboliques npm.

```bash
cd ~
mkdir -p ~/HORIZONXPERT_V2_4_19_TERMUX
unzip -q ~/storage/shared/Download/HORIZONXPERT_V2_4_19_PUBLIC_EXPERIENCE_SOURCE.zip -d ~/HORIZONXPERT_V2_4_19_TERMUX
cd ~/HORIZONXPERT_V2_4_19_TERMUX
bash scripts/prepare-termux.sh
npm ci
npm run test:static
npm run build
npm run dev -- --host 0.0.0.0
```

Ouvrir ensuite `http://localhost:5173` sur le téléphone.

`.env.example` contient les paramètres publics du projet Supabase HORIZONXPERT. `scripts/prepare-termux.sh` crée `.env.local` uniquement s’il n’existe pas. Il ne remplace jamais une configuration locale existante. Aucune clé `service_role` n’est incluse.

## 5. Migration Supabase

Appliquer manuellement, dans **le projet Supabase HORIZONXPERT uniquement** :

`supabase/migrations/202611260002_hx_public_content_and_private_modules.sql`

La migration crée `hx_public_content_items`, ajoute les contenus publics initiaux, crée `hx-public-media`, retire les accès anonymes au CMS des modules et rend privé le bucket `hx-module-media`. Elle convertit les anciennes références d’images du CMS interne en références de stockage privé, sans supprimer les fichiers.

Vérifier ensuite avec :

`supabase/manual/HX_V2_4_19_PUBLIC_CONTENT_VERIFY.sql`

La migration ne modifie pas le registre des modules, leurs statuts opérationnels, leurs dépendances, les rôles, les permissions existantes ou les intégrations. Ne l’appliquez jamais au projet Supabase d’EQUIPMALL ou de NENYO.

## 6. Validation

- Tests statiques : 197/197 réussis.
- Build Vite : non confirmé dans l’environnement de préparation, car `npm ci` n’a pas pu télécharger les dépendances depuis `registry.npmjs.org` (erreur DNS `EAI_AGAIN`). Il doit être exécuté dans Termux.
- Migration Supabase live : non exécutée.
- Test visuel sur téléphone et déploiement Netlify : non effectués.

Cette archive est une livraison source candidate. Elle ne signifie pas que la migration a été appliquée ou que la version est déjà en production.

## 7. Documents de référence

- `docs/HORIZONXPERT_PUBLIC_PRIVATE_ARCHITECTURE_V2_4_19.md` : séparation des espaces et architecture cible.
- `docs/HORIZONXPERT_V2_4_19_RELEASE_NOTES_FR.md` : liste des changements.
- `docs/HORIZONXPERT_V2_4_19_TERMUX_SETUP_FR.md` : installation et test sur téléphone.
- `docs/HORIZONXPERT_V2_4_19_VALIDATION_REPORT_FR.md` : résultats et limites de validation.
- `docs/HORIZONXPERT_DIGITAL_ECOSYSTEM_MASTER_ARCHITECTURE_V2_4_18.md` : document d’architecture historique de la version précédente.
