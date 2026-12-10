#!/usr/bin/env bash
# Build the English-first "lean" website for GitHub Pages.
#
# Why: the full multilingual site measures ~2,450 MB across 38,065 files, well
# over GitHub Pages' 1 GB published-site limit, and its Pages deployments began
# stalling in `syncing_files` until the deploy action's hard 10-minute cap
# aborted them. Lean output publishes the English corpus plus one landing page
# per configured locale, and is roughly a quarter of the size.
#
# Translated sources are NOT deleted, untracked or ignored: every
# `content/<locale>/` directory is moved outside `content/` for the duration of
# the build and moved back afterwards, including after a failure or SIGINT. The
# exporters in tooling/ read those directories, and the full build
# (build-site-sharded.sh) still uses them.
#
# The mode is carried by `AIED_WEB_MODE=lean`, which src/i18n/webMode.ts reads:
# translation maps come back empty, only route `/` counts as translated, and the
# locale-level index routes return no static paths. The lean build deliberately
# does not write .translation-map.json / .titles-map.json /.newsletters-map.json
# — nothing in this mode reads them, and a stale whole-tree map would advertise
# translated routes that do not exist in dist/.
#
# Usage: build-site-lean.sh [--keep-dist]
set -euo pipefail

cd "$(dirname "$0")/../.."
ROOT="$PWD"
HOLD="$ROOT/.content-hold-lean"
DEFAULT_LOCALE="en"

restore_all() {
  [ -d "$HOLD" ] || return 0
  local restored=0
  for d in "$HOLD"/*; do
    [ -e "$d" ] || continue
    local name
    name="$(basename "$d")"
    if [ -e "$ROOT/content/$name" ]; then
      echo "REFUSING to restore content/$name: that path already exists." >&2
      echo "Both copies are intact; reconcile them by hand before rebuilding." >&2
      return 1
    fi
    mv "$d" "$ROOT/content/$name"
    restored=$((restored + 1))
  done
  rmdir "$HOLD" 2>/dev/null || true
  echo "Restored $restored locale director(ies) to content/"
}

on_exit() {
  local code=$?
  restore_all || code=1
  exit "$code"
}
trap on_exit EXIT
trap 'restore_all; exit 130' INT TERM

# Recover from an interrupted earlier run before holding anything again: a stale
# hold directory means the previous build never reached its trap.
if [ -d "$HOLD" ]; then
  echo "Found a leftover hold directory from an interrupted build; restoring it first"
  restore_all
fi

locales=()
for d in content/*/; do
  name="$(basename "$d")"
  [ "$name" = "$DEFAULT_LOCALE" ] && continue
  locales+=("$name")
done

if [ "${#locales[@]}" = 0 ]; then
  echo "No non-default locale directories found under content/ - nothing to hold." >&2
  exit 1
fi

before_total=$(find content -mindepth 1 -maxdepth 1 -type d | wc -l)
echo "Holding ${#locales[@]} locale director(ies) out of the build tree"
mkdir -p "$HOLD"
for l in "${locales[@]}"; do
  mv "content/$l" "$HOLD/$l"
done

held_total=$(find content -mindepth 1 -maxdepth 1 -type d | wc -l)
if [ "$held_total" != 1 ]; then
  echo "Expected only $DEFAULT_LOCALE under content/ during the lean build, found $held_total" >&2
  exit 1
fi

rm -rf dist
AIED_WEB_MODE=lean npx astro build
node tooling/scripts/pagefind-index.mjs
node generate-sw.mjs

pages=$(find dist -name 'index.html' | wc -l)
files=$(find dist -type f | wc -l)
bytes=$(find dist -type f -printf '%s\n' | awk '{s+=$1} END {print s+0}')
echo "Lean build: $pages page(s), $files file(s), $bytes byte(s) uncompressed"

restore_all

after_total=$(find content -mindepth 1 -maxdepth 1 -type d | wc -l)
if [ "$after_total" != "$before_total" ]; then
  echo "Locale restoration mismatch: $before_total director(ies) before, $after_total after." >&2
  exit 1
fi
echo "content/ restored: $after_total locale director(ies)"

if [ "${1:-}" = "--keep-dist" ]; then
  echo "Keeping dist/ for inspection"
fi
