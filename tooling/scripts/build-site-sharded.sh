#!/usr/bin/env bash
# Build the site in two halves and merge the output.
#
# Why: a single `astro build` over the whole corpus dies during static-entrypoint
# compilation with `Failed to convert rust `&str` into napi `string`` once the site passes
# roughly 15.5k pages. It is not a heap limit (raising --max-old-space-size to 12 GB on a
# 16 GB runner changes nothing) and no single page is malformed. Two builds of ~15k pages
# each both succeed, so the site is sharded and the two outputs merged.
#
# Both halves include `en`, because the English pages carry the shared navigation and the
# root index; the second build simply overwrites those files with identical output.
#
# Usage: build-site-sharded.sh [--keep]
set -euo pipefail

cd "$(dirname "$0")/../.."
ROOT="$PWD"
HOLD="$ROOT/.content-hold"
A="$ROOT/dist-a"
B="$ROOT/dist-b"

cleanup() {
  if [ -d "$HOLD" ]; then
    for d in "$HOLD"/*; do
      [ -e "$d" ] || continue
      mv "$d" "$ROOT/content/$(basename "$d")"
    done
    rmdir "$HOLD" 2>/dev/null || true
  fi
  [ "${1:-}" = "--keep" ] || rm -rf "$A" "$B"
}
trap 'cleanup' EXIT

locales=()
for d in content/*/; do
  name="$(basename "$d")"
  [ "$name" = "en" ] && continue
  locales+=("$name")
done

# Write the whole translation map while content/ is still complete: the language
# switcher, hreflang alternates and the link localizer read it, and every shard can
# only see its own half once the holds start.
python3 tooling/scripts/write-translation-map.py || {
  echo "could not write .translation-map.json" >&2
  exit 1
}

half=$(( (${#locales[@]} + 1) / 2 ))
first=("${locales[@]:0:$half}")
second=("${locales[@]:$half}")

echo "Shard 1 ($((${#first[@]} + 1)) locales): en ${first[*]}"
echo "Shard 2 ($((${#second[@]} + 1)) locales): en ${second[*]}"

build_shard() {
  local out="$1"; shift
  local keep=("$@")
  mkdir -p "$HOLD"
  for l in "${locales[@]}"; do
    local wanted=0
    for k in "${keep[@]}"; do [ "$l" = "$k" ] && wanted=1; done
    [ "$wanted" = 1 ] || mv "content/$l" "$HOLD/"
  done
  # Build into the configured output directory and move it aside afterwards:
  # a site plugin reads `dist/` during closeBundle, so pointing --outDir
  # elsewhere breaks it with ENOENT scandir 'dist/'.
  rm -rf dist "$out"
  npx astro build
  mv dist "$out"
  for d in "$HOLD"/*; do
    [ -e "$d" ] || continue
    mv "$d" "content/$(basename "$d")"
  done
  rmdir "$HOLD" 2>/dev/null || true
}

build_shard "$A" "${first[@]}"
build_shard "$B" "${second[@]}"

rm -rf dist
mv "$A" dist
# The second shard's English pages are byte-identical copies of the first's, and its
# locale directories do not exist in dist yet, so a straight copy is safe.
cp -a "$B"/. dist/

echo "Merged: $(find dist -name 'index.html' | wc -l) page(s)"

# SKIP_INDEX=1 for builds whose dist/ only feeds the edition exporter: the search index and
# service worker are not read by it, and pagefind alone wants ~6 GB and 15 minutes.
if [ "${SKIP_INDEX:-0}" != "1" ]; then
  node tooling/scripts/pagefind-index.mjs
  node generate-sw.mjs
fi
