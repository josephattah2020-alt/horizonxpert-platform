#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"

if [ ! -f .env.local ]; then
  cp .env.example .env.local
  echo "Configuration Supabase locale créée dans .env.local."
else
  echo ".env.local existe déjà : aucune valeur n'a été écrasée."
fi

if ! grep -q '^VITE_SUPABASE_URL=https://wcwpvfizxzrbsydmqhhc.supabase.co$' .env.local; then
  echo "Attention : VITE_SUPABASE_URL ne correspond pas au projet HORIZONXPERT attendu."
fi
if ! grep -q '^VITE_SUPABASE_ANON_KEY=sb_publishable_' .env.local; then
  echo "Attention : la clé publique Supabase est absente ou incorrecte."
fi

echo "Projet : $PROJECT_DIR"
echo "Prêt pour npm ci, npm run test:static et npm run build."
