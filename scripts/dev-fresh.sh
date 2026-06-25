#!/usr/bin/env bash
# Temiz önbellek + tek dev sunucusu (500 / bozuk .next / EMFILE için)
set -euo pipefail
cd "$(dirname "$0")/.."

echo "→ Eski Next süreçleri kapatılıyor (3000, 3001)..."
lsof -ti:3000,3001 2>/dev/null | xargs kill -9 2>/dev/null || true

echo "→ Dosya limiti artırılıyor (EMFILE önlemi)..."
ulimit -n 10240 2>/dev/null || true

echo "→ Önbellek temizleniyor..."
npm run clean

export WATCHPACK_POLLING=true

echo "→ Dev sunucusu: http://127.0.0.1:3000"
echo "   (localhost:3000 yerine bu adresi kullanın)"
exec npm run dev
