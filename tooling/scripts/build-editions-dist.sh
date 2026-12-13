#!/usr/bin/env bash
# Build every locale's pages into one dist/ for the edition builder.
#
# build-editions-sharded.sh does this with its own inline `astro build`, which
# dies in V8 Zone Allocation on this machine; the same pages build fine through
# build-locales.sh. This drives that instead: build a group of locales into
# dist/, park the result, merge at the end.
#
# Two records of hard-won detail:
#   * the content-layer cache keeps every collection it has synced, so it is
#     dropped before each group -- left in place it grows until a build dies;
#   * a second build in the same process tree can also die in Zone Allocation
#     even with a clean cache, so run at most two groups per invocation:
#       build-editions-dist.sh --group 4 a b c d e f g h
#       build-editions-dist.sh --merge
#
# Usage: build-editions-dist.sh [--group N] [--merge] [locale ...]
set -euo pipefail
cd "$(dirname "$0")/../.."
# node 26 lives under the user's Hermes tools dir; $HOME keeps the path portable
NODE_BIN="${NODE_BIN:-$HOME/.hermes/tools/node-26.12.1-linux-x64/bin}"
[ -d "$NODE_BIN" ] && PATH="$NODE_BIN:$PATH" && export PATH
GROUP=4
MERGE=0
if [ "${1:-}" = "--group" ]; then GROUP="$2"; shift 2; fi
if [ "${1:-}" = "--merge" ]; then MERGE=1; shift; fi
WORK=".edition-shards"

if [ "$MERGE" = 1 ]; then
  [ -d "$WORK" ] || { echo "nothing to merge: $WORK is missing" >&2; exit 1; }
  echo "=== merging $(ls -d "$WORK"/shard-* | wc -l) shard(s)"
  rm -rf dist
  first=$(ls -d "$WORK"/shard-* | sort -V | head -1)
  mv "$first" dist
  for d in $(ls -d "$WORK"/shard-* | sort -V); do
    [ -e "$d" ] || continue
    cp -a "$d"/. dist/
    rm -rf "$d"
  done
  rmdir "$WORK" 2>/dev/null || true
  echo "Merged: $(find dist -name 'index.html' | wc -l) page(s)"
  exit 0
fi

mkdir -p "$WORK"
locs=("$@")
[ "${#locs[@]}" -gt 0 ] || { echo "no locales given" >&2; exit 1; }

i=0
while [ "$i" -lt "${#locs[@]}" ]; do
  group=("${locs[@]:$i:$GROUP}")
  # Named by its first locale, so separate invocations cannot collide.
  tag="${group[0]}"
  echo "=== shard $tag: en ${group[*]}"
  rm -rf .astro
  bash tooling/scripts/build-locales.sh "${group[@]}"
  rm -rf "$WORK/shard-$tag"
  mv dist "$WORK/shard-$tag"
  i=$((i + GROUP))
done
echo "parked $(ls -d "$WORK"/shard-* | wc -l) shard(s) in $WORK"
