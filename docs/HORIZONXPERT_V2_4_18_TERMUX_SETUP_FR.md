# V2.4.18 — Recette locale Termux

## Pré-requis

Le projet doit rester dans le répertoire privé Termux, par exemple `~/HORIZONXPERT_V2_4_17_TERMUX`. Ne pas exécuter `npm ci` dans `/storage/emulated/0/Download`, car Android peut bloquer la création des liens symboliques dans `node_modules`.

## Configuration Supabase locale

Créer `.env.local` à la racine du projet avec l'URL du projet HORIZONXPERT et la clé publique publishable fournie par le propriétaire. Ne jamais inclure de `service_role`, secret OAuth ou clé de chiffrement dans une variable `VITE_`.

Le fichier `.env.local` ne doit jamais être ajouté à une archive source ni envoyé dans un dépôt public.

## Contrôles

Depuis la racine du projet :

```bash
npm run test:static
npm run build
npm run dev -- --host 0.0.0.0
```

Après toute modification de `.env.local`, arrêter puis redémarrer le serveur Vite. Si la configuration est ajoutée après un build, reconstruire avant `npm run preview`.

## Recette fonctionnelle

- Ouvrir `/` : vérifier le nouveau positionnement commerce et services multisectoriels.
- Ouvrir `/ecosystems` : vérifier les trois entrées, leurs statuts et leurs liens.
- Vérifier le lien EQUIPMALL dans un nouvel onglet.
- Vérifier que NENYO est présenté comme un dossier en structuration.
- Ouvrir `/divisions` et les six pôles.
- Ouvrir `/modules` et vérifier les 19 dossiers.
- Ouvrir `/admin?tab=module-content` et tester lecture, modification, sauvegarde, actualisation et historique avec un compte autorisé.
- Tester un compte non autorisé et confirmer que les contrôles d'édition restent masqués ou refusés.
- Vérifier les langues FR/EN, les écrans mobiles, la navigation et le retour Android.

Aucune migration Supabase n'est requise pour V2.4.18. Ne pas exécuter de SQL de changement de schéma dans le cadre de cette recette.
