#!/usr/bin/env bash
# Build the full multilingual site in N shards, for the edition exporter.
#
# Why this exists: build-site-sharded.sh splits the corpus into two halves, which
# was enough when the corpus was smaller. A half now dies during the content
# data-store flatten (V8 "Invalid string length"), and that is a string-length
# ceiling rather than a heap limit, so raising --max-old-space-size does not fix
# it. This keeps the same hold-and-restore discipline but takes many small shards
# and an explicit locale list.
#
# Usage: build-editions-sharded.sh [--group N] locale [locale ...]
set -euo pipefail

cd "$(dirname "$0")/../.."
ROOT="$PWD"
HOLD="$ROOT/.content-hold"
WORK="$ROOT/.shards"
GROUP=4

if [ "${1:-}" = "--group" ]; then GROUP="$2"; shift 2; fi
wanted=("$@")
[ "${#wanted[@]}" -gt 0 ] || { echo "no locales given" >&2; exit 1; }

cleanup() {
  if [ -d "$HOLD" ]; then
    for d in "$HOLD"/*; do
      [ -e "$d" ] || continue
      mv "$d" "$ROOT/content/$(basename "$d")"
    done
    rmdir "$HOLD" 2>/dev/null || true
  fi
}
trap cleanup EXIT

python3 tooling/scripts/write-translation-map.py

rm -rf "$WORK"; mkdir -p "$WORK" "$HOLD"

all=()
for d in content/*/; do all+=("$(basename "$d")"); done

# Python computes the groups and writes one line per shard: "loc loc loc".
python3 - "$GROUP" "${wanted[@]}" > "$WORK/groups.txt" <<'PY'
import sys
group = int(sys.argv[1])
locs = sys.argv[2:]
for i in range(0, len(locs), group):
    print(' '.join(locs[i:i + group]))
PY

shards=()
while IFS= read -r line; do shards+=("$line"); done < "$WORK/groups.txt"
total=${#shards[@]}
g=0
for spec in "${shards[@]}"; do
  echo "=== shard $((g + 1))/$total: en $spec"
  mkdir -p "$HOLD"
  for l in "${all[@]}"; do
    [ "$l" = "en" ] && continue
    keep=0
    for k in $spec; do [ "$l" = "$k" ] && keep=1; done
    [ "$keep" = 1 ] || mv "content/$l" "$HOLD/"
  done
  rm -rf dist
  # An edition build needs the pages, not the Pagefind index: the index is the
  # memory hog, and a shard of en plus four locales dies in Zone Allocation with
  # it on. The heap cap keeps one shard from taking the machine down with it.
  SKIP_INDEX=1 NODE_OPTIONS=--max-old-space-size=4608 npx astro build
  mv dist "$WORK/shard-$g"
  for d in "$HOLD"/*; do
    [ -e "$d" ] || continue
    mv "$d" "content/$(basename "$d")"
  done
  rmdir "$HOLD" 2>/dev/null || true
  g=$((g + 1))
done

rm -rf dist
mv "$WORK/shard-0" dist
for i in $(seq 1 $((g - 1))); do
  cp -a "$WORK/shard-$i"/. dist/
done
rm -rf "$WORK"
echo "Merged: $(find dist -name 'index.html' | wc -l) page(s)"
