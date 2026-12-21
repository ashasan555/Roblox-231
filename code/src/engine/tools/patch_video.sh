#!/usr/bin/env bash
# Fast selective scene-patch splicer: replaces frame range [START, END] (inclusive, 0-based @ 30fps)
# inside an existing master MP4 with a freshly rendered patch MP4, keeping original audio (or optional new audio).
# Usage:
#   ./patch_video.sh master.mp4 patch.mp4 START_FRAME END_FRAME out.mp4 [new_audio.mp3]
set -euo pipefail

if [ "$#" -lt 5 ]; then
  echo "Usage: $0 <master.mp4> <patch.mp4> <start_frame> <end_frame> <out.mp4> [new_audio.mp3]"
  exit 1
fi

MASTER="$1"
PATCH="$2"
F0="$3"
F1="$4"
OUT="$5"
NEW_AUDIO="${6:-}"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/patch_XXXX")"
trap 'rm -rf "$TMP"' EXIT

TOTAL=$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames -of csv=p=0 "$MASTER")
FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$MASTER")
echo "Master: $MASTER ($TOTAL frames @ $FPS), patching frames $F0..$F1 with $PATCH"

LIST="$TMP/list.txt"
: > "$LIST"

if [ "$F0" -gt 0 ]; then
  ffmpeg -y -i "$MASTER" -vf "trim=start_frame=0:end_frame=$F0,setpts=PTS-STARTPTS" -an -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p "$TMP/part_pre.mp4" </dev/null 2>/dev/null
  echo "file '$TMP/part_pre.mp4'" >> "$LIST"
fi

ffmpeg -y -i "$PATCH" -an -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p "$TMP/part_mid.mp4" </dev/null 2>/dev/null
echo "file '$TMP/part_mid.mp4'" >> "$LIST"

NEXT=$((F1 + 1))
if [ "$NEXT" -lt "$TOTAL" ]; then
  ffmpeg -y -i "$MASTER" -vf "trim=start_frame=$NEXT:end_frame=$TOTAL,setpts=PTS-STARTPTS" -an -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p "$TMP/part_post.mp4" </dev/null 2>/dev/null
  echo "file '$TMP/part_post.mp4'" >> "$LIST"
fi

ffmpeg -y -f concat -safe 0 -i "$LIST" -c copy "$TMP/video_only.mp4" </dev/null 2>/dev/null

if [ -n "$NEW_AUDIO" ]; then
  ffmpeg -y -i "$TMP/video_only.mp4" -i "$NEW_AUDIO" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest "$OUT" </dev/null 2>/dev/null
else
  ffmpeg -y -i "$TMP/video_only.mp4" -i "$MASTER" -map 0:v:0 -map 1:a:0 -c:v copy -c:a copy -shortest "$OUT" </dev/null 2>/dev/null
fi

OUT_FRAMES=$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames -of csv=p=0 "$OUT")
echo "Done: $OUT ($OUT_FRAMES frames)"
