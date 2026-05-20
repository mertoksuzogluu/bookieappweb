#!/bin/bash
# Masaüstüne push için kod kopyası oluşturur (.git dahil)

set -euo pipefail
KAYNAK="$(cd "$(dirname "$0")" && pwd)"
HEDEF="$HOME/Desktop/bookieappweb"

rm -rf "$HEDEF"
git clone --quiet "$KAYNAK" "$HEDEF"

COMMIT="$(git -C "$HEDEF" log -1 --oneline 2>/dev/null || echo '—')"
echo ""
echo "✓ Kopyalandı: $HEDEF"
echo "  Son commit: $COMMIT"
echo ""
echo "GitHub push:"
echo "  cd $HEDEF"
echo "  npm install"
echo "  git push -u origin main"
echo ""
