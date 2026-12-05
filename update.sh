#!/usr/bin/env bash
set -euo pipefail

cd /opt/portfolio-web

if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

if [ -n "${JELLYFIN_URL:-}" ] && [ -n "${JELLYFIN_API_KEY:-}" ] && command -v python3 >/dev/null 2>&1; then
  mkdir -p live
  python3 jellyfin-sync.py || echo "$(date -Is) Warning: jellyfin-sync.py failed" >&2
fi

IMAGE="${PORTFOLIO_IMAGE:-portfolio-web:local}"

# Only auto-pull when configured with a remote registry image (e.g. ghcr.io/...)
case "$IMAGE" in
  ghcr.io/*|*/*:*)
    BEFORE_ID="$(docker image inspect -f '{{.Id}}' "$IMAGE" 2>/dev/null || true)"
    if ! docker compose pull -q 2>/dev/null; then
      exit 0
    fi
    AFTER_ID="$(docker image inspect -f '{{.Id}}' "$IMAGE" 2>/dev/null || true)"
    if [ "$BEFORE_ID" != "$AFTER_ID" ]; then
      echo "$(date -Is) New image detected ($IMAGE), updating container..."
      docker compose up -d --no-build --remove-orphans
      docker image prune -f >/dev/null 2>&1 || true
    fi
    ;;
  *)
    # Local build mode; nothing to pull remotely
    exit 0
    ;;
esac
