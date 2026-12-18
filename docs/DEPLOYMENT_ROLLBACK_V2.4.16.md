# HORIZONXPERT V2.4.16 — Déploiement et retour arrière

## Conditions préalables

- Travailler exclusivement sur le projet HORIZONXPERT.
- Sauvegarder le code V2.4.14, la base Supabase et les médias existants.
- Vérifier l'historique des migrations. Ne pas utiliser `supabase db push` tant que le conflit de préfixe `202611200001` de la source V2.4.14 n'est pas réconcilié.
- Confirmer les permissions `content.manage` et `modules.manage` dans le projet cible.
- Ne pas inclure de clé `service_role` dans les variables `VITE_` ou dans le navigateur.

## Ordre de déploiement

1. Décompresser la source complète ou appliquer le patch limité.
2. Vérifier que `.env.local` contient uniquement l'URL Supabase et la clé publique attendues pour HORIZONXPERT.
3. Exécuter `npm ci`.
4. Exécuter `npm run test:static`.
5. Exécuter `npm run build`.
6. Si un contrôle échoue, arrêter le déploiement et restaurer la source précédente.
7. Dans le SQL Editor du projet HORIZONXPERT, appliquer `202611260001_hx_module_cms_v2416.sql`.
8. Exécuter `supabase/verify_v2416.sql` et contrôler 19 pages publiées, 95 sections, 57 KPI placeholders, 19 médias de couverture, 38 FAQ et 19 graphiques indicatifs.
9. Tester les comptes Super Admin, admin_general, admin_communication, admin_marketing et admin_technical selon leurs permissions réelles. Tester également un compte sans droit CMS et vérifier le refus RLS.
10. Tester `/modules`, `/modules/corporate`, `/modules/funding_impact`, `/admin?tab=module-content`, l'actualisation et le bouton Retour Android.
11. Déployer sur Netlify uniquement après réussite des tests locaux et des vérifications Supabase.

## Retour arrière du frontend

1. Retirer temporairement les liens publics `/modules` et l'entrée « Contenus CMS » si le module présente un défaut.
2. Restaurer les fichiers sauvegardés par le patch ou la source V2.4.14.
3. Refaire `npm ci`, `npm run test:static` et `npm run build`.
4. Conserver les tables CMS et les données tant qu'une suppression n'est pas nécessaire. Un retour arrière frontend ne nécessite pas une suppression de schéma.

## Retour arrière Supabase destructif

`supabase/rollback_v2416.sql` supprime les tables et les données CMS. Il ne doit être exécuté qu'après :

- export des tables `hx_module_pages`, `hx_module_sections`, `hx_module_kpis`, `hx_module_media`, `hx_module_faqs`, `hx_module_charts` et `hx_module_page_revisions` ;
- sauvegarde des fichiers du bucket `hx-module-media` ;
- vérification que le bucket n'était pas utilisé avant V2.4.16 ;
- approbation explicite du responsable.

Le script laisse le bucket et les objets Storage en place pour éviter une suppression accidentelle. Nettoyez-les manuellement seulement après vérification de leur origine et de leur contenu.

## Limites et interdictions

- Ne pas activer les modules planifiés ou en développement pour rendre leurs pages visibles.
- Ne pas modifier les dépendances des modules.
- Ne pas fusionner les bases HORIZONXPERT et EQUIPMALL.
- Ne pas ouvrir la collecte ou la souscription R3.
- Ne pas publier de média confidentiel dans le bucket public.
- Ne pas annoncer une migration ou un déploiement réussi sans résultat observé.
