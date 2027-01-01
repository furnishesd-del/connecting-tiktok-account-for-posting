#!/bin/bash
# mouth shapes for a video folder: reads audio/vo.mp3 + audio/script.txt, writes audio/lips.json. Fetches Rhubarb Lip Sync (MIT) the first time.
set -e
V=1.14.0; D=${RHUBARB:-$HOME/.cache/rhubarb}; B=$D/Rhubarb-Lip-Sync-$V-Linux/rhubarb
if [ ! -x "$B" ]; then mkdir -p "$D"; curl -fsSL -o "$D/r.zip" https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v$V/Rhubarb-Lip-Sync-$V-Linux.zip
  echo "a9a9074862cff47b2d59b8bf399a678a3b0b74f9452ad6ad94cb292913dd8667  $D/r.zip" | sha256sum -c --quiet; unzip -q -o "$D/r.zip" -d "$D"; rm "$D/r.zip"; fi
ffmpeg -v error -y -i audio/vo.mp3 -ac 1 -ar 16000 audio/lips.wav; sed 's/^[^|]*|//' audio/script.txt > /tmp/lips_$$.txt
"$B" -q -f json -d /tmp/lips_$$.txt -o audio/lips.json audio/lips.wav; rm /tmp/lips_$$.txt audio/lips.wav
