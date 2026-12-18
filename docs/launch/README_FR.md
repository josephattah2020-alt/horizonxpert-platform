# HORIZONXPERT — V2.4.20, candidate de parcours commerciaux (chantier V3.0)
Base exacte : HORIZONXPERT_V2_4_19_PUBLIC_EXPERIENCE_SOURCE.zip (source précédente). Cette livraison n'est PAS la V3.0 terminée ni un feu vert production.

## Changements
- Recherche publique augmentée des services et actualités publiés ; fiches accessibles par /content/:slug. Aucun index des modules internes.
- Les contenus archivés ne sont plus ressuscités par les fallbacks. Le catalogue signale une indisponibilité au lieu d'afficher des données locales périmées.
- /requests : dépôt de demande et référence UUID après insertion effective ; historique des 100 demandes récentes du compte. Les utilisateurs doivent se connecter. /admin?tab=commercial-requests : traitement et réponse par super administrateur actif uniquement. Aucun paiement, devis formel, notification email ni CRM complet dans cette livraison.
- /invest : page institutionnelle de prise de contact et portefeuille, sans montants fictifs. Ni documents financiers approuvés ni data room livrés.
- Trois brouillons éditoriaux FR/EN, à valider puis publier depuis Content Studio ; aucune campagne commerciale ni logo tiers inventé.
- Content Studio vérifie le retour d'une ligne modifiée ; avertissement explicite avant upload d'une image immédiatement publique. Images privées confidentielles à ne jamais déposer dans le bucket public.
- Découpage par chargement différé de quatre nouvelles/anciennes pages et pause du carrousel, sans preuve de réduction du bundle tant que le build n'est pas exécuté.
- Aucun changement des statuts des modules, du RBAC historique, des intégrations ni des projets EQUIPMALL/NENYO. La migration V2.4.19 précédemment distribuée reste requise pour privatiser le CMS interne et installer le CMS public.

## Installation dans le stockage privé Termux
Télécharger le ZIP dans Download. Arrêter le serveur précédent avec CTRL+C. Exécuter :
```sh
mkdir -p ~/HORIZONXPERT_V2_4_20_TERMUX
unzip -q ~/storage/shared/Download/HORIZONXPERT_V2_4_20_LAUNCH_WORKFLOWS_SOURCE.zip -d ~/HORIZONXPERT_V2_4_20_TERMUX
cd ~/HORIZONXPERT_V2_4_20_TERMUX
if [ ! -f .env.local ] && [ -f ~/HORIZONXPERT_V2_4_19_TERMUX/.env.local ]; then cp ~/HORIZONXPERT_V2_4_19_TERMUX/.env.local .env.local; fi
bash scripts/prepare-termux.sh
chmod 600 .env.local
npm ci && npm run test:static && npm run build
```
Ne jamais inclure de service_role dans une variable VITE. Conserver le dossier V2.4.19. Les variables publiques sont déjà dans .env.example, le script ne remplace pas .env.local.

## Installation base de données : condition préalable au test métier
1. Exécuter 01_PREDEPLOIEMENT_V2419.sql dans le projet HORIZONXPERT en lecture seule. Confirmer les helpers et le schéma. Faire une sauvegarde restaurable et privilégier une copie de recette, pas le projet EQUIPMALL.
2. Si le précontrôle est conforme, appliquer 02_V2419_PUBLIC_CONTENT.sql dans SQL Editor si non déjà appliquée. Elle modifie les accès au CMS interne et au bucket privé ; ne pas l'exécuter sans sauvegarde ni contrôle des permissions.
3. Appliquer 03_V2420_COMMERCIAL_REQUESTS.sql après succès du précédent. Il crée uniquement la nouvelle table et ajoute 3 brouillons par slug, sans écraser les contenus existants. SQL transactionnel ; pas de migration globale supabase db push, car l'historique comporte des versions dupliquées.
4. Exécuter 04_VERIFY.sql. Les tables internes et hx_commercial_requests ne doivent pas être lisibles anonymement ; le catalogue publié est lisible. Vérifier les politiques avec de véritables comptes et les droits de stockage.
5. Lancer `npm run dev -- --host 127.0.0.1 --port 5180 --strictPort`. Ouvrir http://localhost:5180/ (port séparé pour ne pas confondre avec V2.4.19).

## Recette à effectuer avant déploiement
- Ouvrir /solutions, vérifier les 7 offres initiales, ouvrir une fiche puis rechercher le titre via /search.
- Dans Content Studio, modifier un brouillon, publier après validation, chercher depuis une fenêtre anonyme ; archiver puis vérifier disparition de la recherche et de la fiche.
- Compte de recette A : déposer une demande, obtenir la référence, retrouver dans /requests. Compte B : aucune visibilité sur la demande A. Test anonyme de lecture/écriture refusé. Compte A : écriture des champs status/response refusée. Super administrateur : répondre et actualiser ; compte A relire la réponse. Ne pas faire ces essais avec des données personnelles réelles.
- Vérifier l'accès aux anciens dossiers internes uniquement par les rôles habilités ; contrôler les anciennes URL et les médias privés. Confirmer le bouton retour Android.
- Mesurer la taille du bundle et vérifier mobile/desktop, accessibilité et liens.

## Validation réelle et limites
197 contrôles historiques + 12 nouveaux = 209 contrôles statiques exécutés ; 42 TS/TSX transpilés sans diagnostic syntaxique. Les assertions historiques sur le numéro de version et le fallback CMS ont été mises à jour intentionnellement. npm ci hors ligne échoue ENOTCACHED, tentative réseau interrompue par timeout. Aucun tsc complet, build, test SQL réel, navigateur ou déploiement exécuté dans cet environnement. Aucune donnée Supabase modifiée. RLS à valider par tests de comptes, pas seulement par inspection. Le formulaire Netlify d'origine est conservé. Le catalogue multisite, la data room, l'ensemble CRM/devis, les notifications, les connecteurs, l'optimisation visuelle et les autres travaux de V3 restent à réaliser. Ne pas déployer comme produit fini.
