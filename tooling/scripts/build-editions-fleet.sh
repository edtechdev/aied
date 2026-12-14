#!/usr/bin/env bash
# Build the offline editions for a list of locales, one after another.
# Usage: build-editions-fleet.sh locale [locale ...]
# Each locale needs its built pages under dist/<locale>/ (build-editions-sharded.sh).
set -uo pipefail
cd "$(dirname "$0")/../.."
# node 26 lives under the user's Hermes tools dir; $HOME keeps the path portable
NODE_BIN="${NODE_BIN:-$HOME/.hermes/tools/node-26.12.1-linux-x64/bin}"
[ -d "$NODE_BIN" ] && PATH="$NODE_BIN:$PATH" && export PATH
mkdir -p .artifacts/logs
for loc in "$@"; do
  out=".artifacts/offline/$loc"
  mkdir -p "$out"
  log=".artifacts/logs/epub-$loc.log"
  echo "=== $loc $(date -Is)" >> .artifacts/logs/fleet.log
  if [ "$loc" = en ]; then
    python3 tooling/build-epub.py --output-dir "$out" --work-dir dist >> "$log" 2>&1
  else
    python3 tooling/build-epub.py --locale "$loc" --output-dir "$out" --work-dir dist >> "$log" 2>&1
  fi
  rc=$?
  echo "$loc build exit=$rc $(date -Is)" >> .artifacts/logs/fleet.log
  if [ "$rc" -eq 0 ]; then
    python3 tooling/scripts/check-edition-links.py "$out"/*.epub --locale "$loc" >> "$log" 2>&1
    python3 tooling/scripts/check-edition-links.py --pdf "$out"/*.pdf --locale "$loc" >> "$log" 2>&1
    echo "$loc verify:" >> .artifacts/logs/fleet.log
    grep -h "site links to in-book pages" "$log" | tail -2 >> .artifacts/logs/fleet.log
  fi
done
echo "DONE $(date -Is)" >> .artifacts/logs/fleet.log
