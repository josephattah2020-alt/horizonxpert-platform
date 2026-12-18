# Installation locale HORIZONXPERT V2.4.19 dans Termux

## Important

Ne pas extraire le projet dans `/storage/emulated/0/Download` pour installer `node_modules`. Android peut refuser les liens symboliques nécessaires à npm. Garder le projet dans le répertoire privé Termux (`$HOME`).

## Commandes

Depuis Termux :

```bash
termux-setup-storage
cd ~
mkdir -p ~/HORIZONXPERT_V2_4_19_TERMUX
unzip -q ~/storage/shared/Download/HORIZONXPERT_V2_4_19_PUBLIC_EXPERIENCE_SOURCE.zip -d ~/HORIZONXPERT_V2_4_19_TERMUX
cd ~/HORIZONXPERT_V2_4_19_TERMUX
bash scripts/prepare-termux.sh
npm ci
npm run test:static
npm run build
```

Si `unzip` indique que le fichier n’existe pas, vérifier le nom exact dans le dossier Download.

## Connexion au site local

Après un build réussi :

```bash
npm run dev -- --host 0.0.0.0
```

Ouvrir ensuite dans le navigateur du téléphone : `http://localhost:5173`.

Le fichier `.env.example` est déjà renseigné avec l’URL Supabase HORIZONXPERT et la clé publique `sb_publishable`. Le script crée `.env.local` s’il n’existe pas et ne remplace jamais un fichier existant.

## Migration Supabase

Dans le SQL Editor du projet Supabase HORIZONXPERT uniquement :

1. ouvrir `supabase/migrations/202611260002_hx_public_content_and_private_modules.sql` ;
2. exécuter le script complet une seule fois ;
3. ouvrir `supabase/manual/HX_V2_4_19_PUBLIC_CONTENT_VERIFY.sql` ;
4. vérifier que les droits anonymes sur les tables du CMS interne sont `false`, que le bucket `hx-module-media` est privé et que le bucket `hx-public-media` est public.

Ne pas exécuter cette migration dans le projet Supabase d’EQUIPMALL ou de NENYO.

## Vérification fonctionnelle

- Accueil : carrousel « À la une », écosystèmes, six pôles, offres et services.
- `/solutions` : catalogue public des sept domaines, tous marqués « En préparation ».
- `/modules` : redirection vers `/solutions`.
- `/admin?tab=module-content` : CMS interne des 19 modules.
- `/admin?tab=public-content` : CMS distinct du catalogue public, des bannières, partenaires et campagnes.

Les logos partenaires et campagnes publicitaires ne s’affichent que lorsque des éléments réels sont ajoutés et publiés dans le CMS public.
