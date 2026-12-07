#!/bin/bash
# MS4 study servers: production builds of Version K (study/design-a) and Version M (study/design-b),
# served with `vite preview` on fixed ports. Usage: serve.sh start | stop | status
set -u
HCI="$(cd "$(dirname "$0")/../../../.." && pwd)"
A="$HCI/brightpath-design-a"; B="$HCI/brightpath-design-b"; RUN=/tmp/bp-study
case "${1:-status}" in
  start)
    mkdir -p "$RUN"
    (cd "$A" && ./node_modules/.bin/vite build --outDir "$RUN/k" --emptyOutDir > "$RUN/build-k.log" 2>&1) || { echo "K build failed"; exit 1; }
    (cd "$B" && ./node_modules/.bin/vite build --outDir "$RUN/m" --emptyOutDir > "$RUN/build-m.log" 2>&1) || { echo "M build failed"; exit 1; }
    (cd "$A" && nohup ./node_modules/.bin/vite preview --outDir "$RUN/k" --port 8443 --strictPort > "$RUN/k.log" 2>&1 & echo $! > "$RUN/k.pid")
    (cd "$B" && nohup ./node_modules/.bin/vite preview --outDir "$RUN/m" --port 8444 --strictPort > "$RUN/m.log" 2>&1 & echo $! > "$RUN/m.pid")
    sleep 3
    echo "K: A $(git -C "$A" rev-parse --short HEAD) on http://localhost:8443/  M: B $(git -C "$B" rev-parse --short HEAD) on http://localhost:8444/"
    curl -s -o /dev/null -w "K %{http_code}\n" http://localhost:8443/; curl -s -o /dev/null -w "M %{http_code}\n" http://localhost:8444/ ;;
  stop) for f in "$RUN"/k.pid "$RUN"/m.pid; do [ -f "$f" ] && kill "$(cat "$f")" 2>/dev/null; rm -f "$f"; done; echo stopped ;;
  status) curl -s -o /dev/null -w "K %{http_code}\n" http://localhost:8443/; curl -s -o /dev/null -w "M %{http_code}\n" http://localhost:8444/ ;;
esac
