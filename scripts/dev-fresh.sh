#!/usr/bin/env bash
# Bookie site — temiz önbellek ile geliştirme sunucusu
set -euo pipefail
cd "$(dirname "$0")/.."

echo "→ Port 3000 serbest bırakılıyor..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || true

echo "→ .next ve webpack önbelleği siliniyor..."
npm run clean

echo "→ Geliştirme sunucusu başlatılıyor (http://localhost:3000)"
echo "   Sayfayı tarayıcıda bu adresle açın — HTML dosyasını doğrudan açmayın."
exec npm run dev
