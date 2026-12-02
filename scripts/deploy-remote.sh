#!/usr/bin/env bash
# Runs on the droplet after GitHub Actions syncs the tree.
# Preserves .env, then upserts SLACK_WEBHOOK_URL when the secret is set.
# Does not seed (would reset the admin password).
set -euo pipefail

APP="${APP:-/opt/vitalpass}"
cd "$APP"

if [[ ! -f .env ]]; then
  echo "missing $APP/.env — create it on the server before deploying" >&2
  exit 1
fi

apply_slack_webhook() {
  local raw="${SLACK_WEBHOOK_URL_B64:-}"
  if [[ -z "$raw" ]]; then
    echo "==> slack webhook unchanged"
    return
  fi

  local value
  value="$(printf '%s' "$raw" | base64 -d)"
  if [[ -z "$value" || "$value" == *$'\n'* ]]; then
    echo "SLACK_WEBHOOK_URL is empty or invalid" >&2
    exit 1
  fi

  local tmp
  tmp="$(mktemp)"
  awk -v value="$value" '
    BEGIN { updated = 0 }
    /^SLACK_WEBHOOK_URL=/ {
      print "SLACK_WEBHOOK_URL=\"" value "\""
      updated = 1
      next
    }
    { print }
    END {
      if (!updated) {
        print "SLACK_WEBHOOK_URL=\"" value "\""
      }
    }
  ' .env > "$tmp"
  chmod --reference=.env "$tmp"
  mv "$tmp" .env
  echo "==> slack webhook updated"
}

apply_slack_webhook

echo "==> postgres"
docker compose up -d --remove-orphans
ready=0
for _ in $(seq 1 30); do
  if docker compose exec -T postgres pg_isready -U vitalpass -d vitalpass >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 2
done
if [[ "$ready" -ne 1 ]]; then
  echo "postgres did not become ready" >&2
  docker compose ps
  exit 1
fi

echo "==> npm ci"
npm ci

echo "==> prisma migrate deploy"
npx prisma migrate deploy

echo "==> build"
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=1536}"
npm run build

echo "==> restart vitalpass"
systemctl restart vitalpass

echo "==> healthcheck"
ok=0
for _ in $(seq 1 30); do
  if curl -sf -o /dev/null http://127.0.0.1:3023/login; then
    ok=1
    break
  fi
  sleep 1
done
if [[ "$ok" -ne 1 ]]; then
  echo "healthcheck failed" >&2
  systemctl --no-pager --full status vitalpass | tail -40
  exit 1
fi

echo "deploy ok"
