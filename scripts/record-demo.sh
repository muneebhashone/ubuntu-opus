#!/usr/bin/env bash
set -euo pipefail
export DISPLAY="${DISPLAY:-:1}"

pkill -f 'google-chrome|chromium' 2>/dev/null || true
sleep 0.5

pgrep -f 'http.server 8765' >/dev/null || python3 -m http.server 8765 --directory /workspace &

cd /workspace
node scripts/demo-record.mjs
