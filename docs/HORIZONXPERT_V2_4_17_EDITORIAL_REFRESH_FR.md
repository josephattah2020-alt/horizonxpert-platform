# HORIZONXPERT V2.4.17 — Refonte éditoriale institutionnelle

## Objet de cette version

Cette version améliore la présentation institutionnelle de HORIZONXPERT et la qualité des dossiers CMS des 19 modules.

- Positionnement public corrigé : entreprise enregistrée au Togo en 2025, en phase de structuration et de préparation du lancement.
- Page d'accueil orientée portefeuille de projets, investisseurs et partenaires à mobiliser.
- Six pôles et fonctions transversales présentés dans une architecture cohérente.
- Titres publics des 19 modules réécrits en français et en anglais.
- Cinq sections CMS par module avec des contenus de gouvernance et de préparation spécifiques.
- KPI individualisés, avec distinction entre éléments établis et informations à consolider.
- FAQ propres à chaque module.
- Feuilles de route bilingues, non datées et explicitement illustratives.
- Palette visuelle harmonisée sur les couleurs déjà définies dans `admin-enterprise-theme.css` : bleu nuit `#071b5a`, bleu `#0750b7`, orange `#e8750a`, accent `#f59e0b`.
- Éditeur CMS amélioré : valeurs KPI FR/EN, notes sources FR/EN et données de graphiques FR/EN.
- Statuts publics reformulés pour éviter de confondre l'état technique d'un module avec le démarrage commercial de l'entreprise.

## Périmètre de sécurité

Le patch SQL `supabase/manual/HX_V2_4_17_CMS_EDITORIAL_REFRESH.sql` est une mise à jour de contenu uniquement.

Il ne modifie pas :
- `hx_module_registry.status`, `is_enabled`, `is_public` ou `dependencies` ;
- les rôles, permissions, fonctions RBAC ou politiques RLS ;
- les comptes, secrets, fonctions Edge ou configurations OAuth ;
- les budgets, engagements financiers ou statuts d'exploitation ;
- les limites R3 : préparation et expressions d'intérêt uniquement, sans collecte, souscription ou transaction.

Les images actuelles sont conservées. Elles restent explicitement marquées comme illustrations sectorielles, et non comme preuves de réalisations, références clients ou partenariats HORIZONXPERT.

## Procédure Supabase — à faire avant toute mise en ligne

1. Ouvrir le projet Supabase dédié à HORIZONXPERT. Ne pas utiliser le projet EQUIPMALL.
2. Vérifier qu'une sauvegarde récente de la base existe.
3. Ouvrir `supabase/manual/HX_V2_4_17_CMS_EDITORIAL_REFRESH.sql`.
4. Exécuter le fichier en entier dans SQL Editor, sans le découper.
5. En cas d'erreur, arrêter et transmettre le message complet. Ne pas improviser une modification SQL.
6. Exécuter `supabase/manual/HX_V2_4_17_CMS_EDITORIAL_VERIFY.sql`.
7. Vérifier les 19 pages, 95 sections, 57 KPI, 38 FAQ et 19 graphiques. Les nombres de médias peuvent dépendre des ajouts antérieurs.

Le script vérifie le nombre de pages et de modules avant toute mise à jour. Il est réexécutable : les sections, KPI et graphiques sont mis à jour par leurs clés ; les FAQ principales sont actualisées par ordre d'affichage. Les FAQ supplémentaires sont conservées.

## Procédure Termux

Depuis la racine du projet :

```bash
npm ci
npm run test:static
npm run build
npm run dev -- --host 0.0.0.0
```

Le build de cette version n'a pas pu être confirmé dans l'environnement de préparation, car l'installation des dépendances a dépassé le délai disponible. Les tests statiques présents dans la source initiale avaient réussi (163/163) avant les modifications. Les tests doivent être relancés dans Termux après extraction de cette archive.

## Recette fonctionnelle obligatoire

### Site public
- Accueil : vérifier le statut « enregistrée au Togo en 2025 » et la phase de structuration.
- `/modules` : vérifier les six pôles, les 19 titres et la note de transparence des statuts.
- `/modules/corporate` : vérifier le dossier M01, les indicateurs, la feuille de route et le statut du module.
- `/modules/cms-media-center` : vérifier les 19 pages préconfigurées et la distinction publication éditoriale / activation métier.
- `/modules/funding-impact` : vérifier la limite R3 (pas de collecte, souscription ou transaction).
- Changer la langue FR/EN et vérifier les contenus, FAQ, KPI et étapes de graphiques.

### Administration CMS
- Ouvrir `/admin?tab=module-content`.
- Vérifier les titres localisés dans le sélecteur de module.
- Modifier un titre ou un paragraphe de test, sauvegarder, actualiser et confirmer la persistance.
- Modifier une valeur KPI FR et EN.
- Modifier les données de graphique FR et EN.
- Vérifier l'historique de révision et les droits d'un compte non autorisé.
- Ne pas activer de module ni changer ses dépendances pendant la recette éditoriale.

### Déploiement
Ne pas publier sur Netlify tant que `npm run test:static`, `npm run build`, la recette CMS et les contrôles RBAC/RLS n'ont pas réussi sur la version extraite.

## Version et limites

- Version source : V2.4.17.
- Socle technique repris : React 19, TypeScript, Vite 6, React Router 7 et Supabase JS 2.
- Tests statiques d'origine : 163/163 réussis avant modifications.
- Build après modifications : à confirmer dans Termux après `npm ci`.
- Migration de contenu Supabase : à exécuter manuellement puis vérifier.
- Les 19 modules restent soumis à leur statut technique et à leurs dépendances existantes. Une page publique complète ne signifie pas que le module est opérationnel.
