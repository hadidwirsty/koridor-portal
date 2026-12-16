#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: ./scripts/prepare-hero-video.sh <phase: 01|02|03|04> <path-to-video.mp4> [--reverse]"
  exit 1
fi

PHASE="$1"
VIDEO_PATH="$2"
REVERSE_FLAG="${3:-}"
OUT_DIR="public/hero/videos"
OUT_FILE="${OUT_DIR}/phase-${PHASE}.mp4"

if [ ! -f "$VIDEO_PATH" ]; then
  echo "Error: video file not found: $VIDEO_PATH"
  exit 1
fi

mkdir -p "$OUT_DIR"

VF="scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080"
if [ "$REVERSE_FLAG" = "--reverse" ]; then
  VF="${VF},reverse"
fi

echo "Encoding web-optimized 1080p MP4 for phase ${PHASE} (mode=${REVERSE_FLAG:-normal})..."
ffmpeg -y -v error -i "$VIDEO_PATH" \
  -an \
  -vf "$VF" \
  -c:v libx264 \
  -profile:v high \
  -level 4.1 \
  -preset slow \
  -crf 24 \
  -pix_fmt yuv420p \
  -movflags +faststart \
  "$OUT_FILE"

# Ekstrak frame pertama sebagai poster WebP instan
TMP_POSTER="$(mktemp /tmp/hero-poster-XXXXXX.png)"
trap 'rm -f "$TMP_POSTER"' EXIT
ffmpeg -y -v error -i "$OUT_FILE" -frames:v 1 "$TMP_POSTER"
python3 - "$TMP_POSTER" "${OUT_DIR}/phase-${PHASE}-poster.webp" <<'EOF'
import sys
from PIL import Image
Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2], "WEBP", quality=80, method=5)
EOF

ls -lh "$OUT_FILE" "${OUT_DIR}/phase-${PHASE}-poster.webp"
