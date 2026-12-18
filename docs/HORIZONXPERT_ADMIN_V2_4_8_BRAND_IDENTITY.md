# HORIZONXPERT ADMIN V2.4.8 — Brand Identity Refinement

## Objectif
Intégrer le logo horizontal officiel HORIZONXPERT — Solutions Multisectorielles, en conservant ses couleurs bleu/orange, son globe orbital et sa typographie, et améliorer son affichage sur le site public et dans l'administration.

## Changements
- Le bandeau public utilise le logo horizontal officiel au lieu de reconstruire le nom et le slogan avec une typographie différente.
- Le pied de page utilise le même logo sur un support blanc discret afin de préserver la lisibilité sur fond bleu nuit.
- Le menu latéral d'administration affiche le logo complet dans un cartouche blanc compact, avec la signature ENTERPRISE OS.
- L'en-tête administratif utilise une version miniature du globe orbital.
- L'icône carrée est fournie dans le patch pour éviter de conserver l'ancienne icône après installation.
- Le titre HTML et les métadonnées de partage sont harmonisés avec le positionnement multisectoriel de la marque.
- Le PNG source est conservé et une version WebP optimisée est utilisée à l'écran.
- Le logo de secours existant `horizonxpert-logo-backup.png` n'est pas modifié.

## Sécurité et périmètre
- Aucune migration SQL Supabase.
- Aucune modification des tables, politiques RLS, fonctions ou secrets.
- Aucune modification du flux Google OAuth.
- Aucun déploiement Netlify.
- Aucun secret ou fichier `.env` ajouté au patch.

## Installation dans Termux
Depuis le dossier où se trouve le ZIP :

```bash
cd ~
unzip -o HORIZONXPERT_ADMIN_V2_4_8_1_BRAND_IDENTITY_PATCH.zip
bash HORIZONXPERT_ADMIN_V2_4_8_1_BRAND_IDENTITY_PATCH/apply-hx-admin-v2-4-8-1.sh "$HOME/HORIZONXPERT_RECOVERED"
bash HORIZONXPERT_ADMIN_V2_4_8_1_BRAND_IDENTITY_PATCH/verify-hx-admin-v2-4-8-1.sh "$HOME/HORIZONXPERT_RECOVERED"
cd "$HOME/HORIZONXPERT_RECOVERED"
npm run build
```

Le script crée une sauvegarde horodatée avant de remplacer les fichiers.

## Publication
Après un build réussi, vérifier sur mobile et ordinateur :
1. le logo horizontal dans le bandeau public ;
2. le pied de page sur fond bleu nuit ;
3. le logo complet dans le menu latéral `/admin` ;
4. l'icône miniature dans l'en-tête administratif ;
5. le favicon et l'icône mobile ;
6. l'absence de débordement ou de chevauchement dans le menu mobile.

Publier sur Netlify seulement après ces vérifications. Le patch ne lance aucune publication automatiquement.
