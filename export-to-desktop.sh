#!/bin/bash
# Masaüstüne push için kod kopyası oluşturur

KAYNAK="$(cd "$(dirname "$0")" && pwd)"
HEDEF="$HOME/Desktop/bookieappweb"

mkdir -p "$HEDEF"
rsync -a --delete \
  --exclude 'node_modules' \
  --exclude '.next' \
  --exclude 'node_modules/.cache' \
  "$KAYNAK/" "$HEDEF/"

echo "Kopyalandı: $HEDEF"
echo "Push: cd $HEDEF && git push -u origin main"
