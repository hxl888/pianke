#!/usr/bin/env bash
# 构建并同步到 VPS（挂在经盘同站 /pianke/ 下）
# 用法：bash scripts/deploy-frontend.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
HOST="${PIANKE_HOST:-root@38.55.194.234}"
# 与经盘共用 80 端口 SPA：真实目录优先，故放到 jingpan 根下的子路径
REMOTE_DIR="${PIANKE_REMOTE_DIR:-/var/www/jingpan/pianke}"
ORIGIN="${SITE_ORIGIN:-http://38.55.194.234/pianke}"

cd "$ROOT"

echo "==> Build for $ORIGIN (混淆)"
SITE_ORIGIN="$ORIGIN" npm run build

if [[ ! -f dist/index.html ]]; then
  echo "error: dist/index.html missing" >&2
  exit 1
fi

echo "==> Rsync dist/ → $HOST:$REMOTE_DIR"
ssh "$HOST" "mkdir -p '$REMOTE_DIR'"
rsync -avz --delete \
  --exclude '.DS_Store' \
  dist/ "$HOST:$REMOTE_DIR/"

echo "==> Health"
ssh "$HOST" "curl -sI http://127.0.0.1/pianke/ | head -8"
ssh "$HOST" "curl -sI http://127.0.0.1/pianke/hands.html | head -5"

echo "Done. Open ${ORIGIN}/"
echo "  (经盘首页仍在 http://38.55.194.234/ )"
