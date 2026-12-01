#!/usr/bin/env bash
# Browser scenarios: builds the app into a temp folder, serves it with `vite preview` on BP_TEST_PORT
# (default 8555), drives headless Google Chrome (throwaway profile) over the DevTools protocol, then stops.
# Usage: npm run test:browser                 (all scenarios)
#        npm run test:browser -- notify,flags (selected scenarios)
# Needs Google Chrome; set BP_CHROME to its executable if it isn't in the default macOS location.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
TMP="${TMPDIR:-/tmp}"; TMP="${TMP%/}/brightpath-browser-tests"
PORT="${BP_TEST_PORT:-8555}"
ALL="a11y,after,audit,builder,confidence,create,demonotes,flags,flagsa11y,help,keys,notify,overview,parent,questions,reset,routes,s1,s2,search,students"
FEATURES="${1:-$ALL}"
mkdir -p "$TMP/fixtures" "$TMP/screenshots"
cp "$HERE/fixtures/"* "$TMP/fixtures/"
# Binary test files are generated here, not committed (the repository's .gitattributes sends images and
# PDFs to Git LFS): a 1×1 PNG "scan", an empty PDF, and a 21 MB PDF to test the size limit.
node -e "
const fs = require('fs'), dir = process.argv[1];
fs.writeFileSync(dir + '/plants-scan.png', Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64'));
fs.writeFileSync(dir + '/empty.pdf', '');
fs.writeFileSync(dir + '/big.pdf', Buffer.alloc(21 * 1024 * 1024));
" "$TMP/fixtures"
KEY="$(grep -o 'STORAGE_KEY = "[^"]*"' "$ROOT/src/assessmentData.ts" | cut -d'"' -f2)"
cd "$ROOT"
./node_modules/.bin/vite build --outDir "$TMP/build" --emptyOutDir > "$TMP/build.log" 2>&1
./node_modules/.bin/vite preview --outDir "$TMP/build" --port "$PORT" --strictPort > "$TMP/preview.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for _ in $(seq 1 50); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.2; done
PARTS=()
for part in "$HERE"/enh-*.part.mjs; do
  case "$(basename "$part")" in enh-confidence.part.mjs|enh-tail.part.mjs) ;; *) PARTS+=("$part") ;; esac
done
cat "$HERE/enh.mjs" "$HERE/enh-confidence.part.mjs" "${PARTS[@]}" "$HERE/enh-tail.part.mjs" > "$TMP/run.mjs"
BP_URL="http://localhost:$PORT/" BP_KEY="$KEY" BP_TMP="$TMP" BP_FILES="$TMP/fixtures/" \
  node --experimental-websocket "$TMP/run.mjs" "${OUTDIR:-$TMP/screenshots}" "$FEATURES" | tee "$TMP/browser.log" | grep -E "^(FAIL|FAILED)" || true
grep -q "^FAILED: 0 of" "$TMP/browser.log"
