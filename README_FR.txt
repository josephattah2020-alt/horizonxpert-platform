HORIZONXPERT V2.4.16 — Correctif TypeScript des profils territoriaux

Contenu : src/components/AdminV2Dashboard.tsx uniquement.

Depuis la racine HORIZONXPERT_ADMIN_V2_4_16_SOURCE, extraire ce ZIP avec remplacement :
  unzip -o HORIZONXPERT_V2_4_16_ROLEFIX_PATCH.zip -d .

Puis lancer :
  npm run test:static
  npm run build

Le correctif ajoute les vues dashboard continental, national et régional manquantes.
Il ne modifie ni les permissions, ni les politiques RLS, ni les données Supabase.
