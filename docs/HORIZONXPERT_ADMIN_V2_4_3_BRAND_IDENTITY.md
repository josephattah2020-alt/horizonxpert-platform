# HORIZONXPERT ADMIN V2.4.3 — Official Brand Identity

## Objectif

Aligner l'espace d'administration sur l'identité officielle HorizonXpert, sans modifier les modules métier ni les données.

## Changements

- Remplacement du pictogramme générique et du texte simple dans l'en-tête du menu latéral par le logo officiel HorizonXpert — Solutions Multisectorielles.
- Conservation de « ENTERPRISE OS » comme signature de la plateforme d'administration.
- Nouveau favicon globe HorizonXpert bleu et orange ; icône PNG pour les raccourcis mobiles lorsque le navigateur la prend en charge.
- Harmonisation de la palette de l'administration : bleu profond, bleu royal, orange HorizonXpert, blanc et gris bleuté.
- Ajustements responsive du bloc logo pour les écrans mobiles et les écrans larges.
- Aucun changement du logo du site public, des profils, des règles RLS, des buckets ou des migrations Supabase.

## Prérequis

Le dépôt doit déjà contenir le rafraîchissement visuel V2.4.2. Le patch vérifie la présence de l'ancien bloc de marque avant de le remplacer.

## Installation dans Termux

```bash
cd ~
unzip -o HORIZONXPERT_ADMIN_V2_4_3_BRAND_IDENTITY_PATCH.zip
bash HORIZONXPERT_ADMIN_V2_4_3_BRAND_IDENTITY_PATCH/apply-hx-admin-v2-4-3.sh "$HOME/HORIZONXPERT_RECOVERED"
cd "$HOME/HORIZONXPERT_RECOVERED"
npm run build
```

Le script sauvegarde les fichiers modifiés avant toute écriture. Il ne lance aucune migration Supabase et aucun déploiement Netlify.
