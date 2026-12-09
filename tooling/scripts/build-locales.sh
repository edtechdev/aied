#!/usr/bin/env bash
# Build a subset of locales: keep en plus the locales named on the command line.
set -euo pipefail
cd "$(dirname "$0")/../.."
ROOT="$PWD"
HOLD="$ROOT/.content-hold-part"
KEEP="en $*"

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

mkdir -p "$HOLD"
for d in content/*/; do
  name="$(basename "$d")"
  case " $KEEP " in
    *" $name "*) ;;
    *) mv "$ROOT/content/$name" "$HOLD/" ;;
  esac
done

echo "building: $KEEP"
SKIP_INDEX=1 NODE_OPTIONS=--max-old-space-size=4608 npx astro build
echo "build done"
