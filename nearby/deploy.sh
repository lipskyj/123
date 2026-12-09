#!/usr/bin/env bash
# Deploys "karov" to Cloudflare Workers via the REST API (no wrangler needed).
# Needs CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID (in the Claude cloud
# session the proxy injects the token automatically).
set -euo pipefail
cd "$(dirname "$0")"
ACC="${CLOUDFLARE_ACCOUNT_ID:?set CLOUDFLARE_ACCOUNT_ID}"
NAME="${WORKER_NAME:-karov}"
API="https://api.cloudflare.com/client/v4/accounts/$ACC/workers/scripts/$NAME"
AUTH=(); [ -n "${CLOUDFLARE_API_TOKEN:-}" ] && AUTH=(-H "Authorization: Bearer $CLOUDFLARE_API_TOKEN")
# Durable Object migration is only sent on first deploy.
if curl -sf "${AUTH[@]}" "$API/settings" >/dev/null; then MIG=''; else
  MIG=',"migrations":{"new_tag":"v1","new_sqlite_classes":["Hub"]}'; fi
META='{"main_module":"worker.js","compatibility_date":"2025-09-01","bindings":[{"type":"durable_object_namespace","name":"HUB","class_name":"Hub"}]'"$MIG"'}'
curl -sS "${AUTH[@]}" -X PUT "$API" \
  -F "metadata=$META;type=application/json" \
  -F "worker.js=@worker.js;type=application/javascript+module" \
  -F "app.html=@app.html;type=text/plain" | python3 -c 'import json,sys;d=json.load(sys.stdin);print("deploy ok" if d["success"] else d["errors"])'
curl -sS "${AUTH[@]}" -X POST "$API/subdomain" -H 'content-type: application/json' \
  -d '{"enabled":true,"previews_enabled":false}' | python3 -c 'import json,sys;d=json.load(sys.stdin);print("workers.dev enabled" if d["success"] else d["errors"])'
