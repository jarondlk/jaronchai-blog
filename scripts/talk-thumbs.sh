#!/bin/sh
# Generate 900px-wide JPEG display copies of talk images.
# Originals in assets/talks/<date>/ stay untouched and are used for the full-size view.
# Output: assets/talks/thumbs/<date>/<name>.jpg  (macOS `sips`; skips up-to-date thumbs)
set -eu
cd "$(dirname "$0")/.."
find assets/talks -path assets/talks/thumbs -prune -o -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) -print |
while IFS= read -r src; do
  rel=${src#assets/talks/}
  out="assets/talks/thumbs/${rel%.*}.jpg"
  [ -f "$out" ] && [ "$out" -nt "$src" ] && continue
  mkdir -p "$(dirname "$out")"
  sips -s format jpeg -s formatOptions 78 --resampleWidth 900 "$src" --out "$out" >/dev/null
  echo "thumb: $out"
done
