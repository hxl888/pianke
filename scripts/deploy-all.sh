#!/usr/bin/env bash
# 一次发版：GitHub Pages + VPS
#
# 用法：bash scripts/deploy-all.sh
# 只上其一：bash scripts/deploy-pages.sh | bash scripts/deploy-frontend.sh
#
# 约定：先 commit + push main，再部署。详见 docs/release.md
# 应急跳过脏检查：ALLOW_DIRTY=1 bash scripts/deploy-all.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ "${ALLOW_DIRTY:-}" != "1" ]]; then
  if [[ -n "$(git status --porcelain 2>/dev/null)" ]]; then
    echo "error: 工作区有未提交改动。请先 commit（并 push main），再部署。" >&2
    echo "       说明见 docs/release.md；应急可 ALLOW_DIRTY=1" >&2
    git status --short
    exit 1
  fi
  if git rev-parse '@{u}' >/dev/null 2>&1; then
    AHEAD="$(git rev-list --count '@{u}..HEAD' 2>/dev/null || echo 0)"
    if [[ "${AHEAD}" != "0" ]]; then
      echo "error: 有 ${AHEAD} 个本地提交尚未 push。请先 git push origin main，再部署。" >&2
      echo "       说明见 docs/release.md；应急可 ALLOW_DIRTY=1" >&2
      exit 1
    fi
  fi
else
  echo "warn: ALLOW_DIRTY=1 — 跳过「先提交再部署」检查"
fi

echo "======== 1/2 GitHub Pages ========"
bash "$ROOT/scripts/deploy-pages.sh"

echo
echo "======== 2/2 VPS frontend ========"
bash "$ROOT/scripts/deploy-frontend.sh"

echo
echo "All done."
echo "  Pages: https://hxl888.github.io/pianke/"
echo "  VPS:   http://38.55.194.234/pianke/"
