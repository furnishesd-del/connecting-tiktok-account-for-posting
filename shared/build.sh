#!/bin/bash
# inside a video folder: ../shared/build.sh <Name>  (sound, 12 parts on 4 cores, one file). PARTS="10 11" redoes only those parts
set -e
exec 9>/tmp/build.lock; flock 9   # one video at a time
N=$1; python3 ../shared/audio.py "$N" > /tmp/mix_$N.txt; ffmpeg -v error -y -i audio/mix.wav -af loudnorm=I=-15.5:TP=-1.5:LRA=9 -ar 44100 audio/final.wav
export CRF=${CRF:-21}; echo ${PARTS:-$(seq 0 11)} | tr ' ' '\n' | xargs -P4 -I{} node ../shared/render.mjs {} 12 > /dev/null
rm -f parts.txt; for i in $(seq -w 0 11); do echo "file part$i.mp4" >> parts.txt; done
ffmpeg -v error -y -f concat -safe 0 -i parts.txt -i audio/final.wav -c:v copy -c:a aac -b:a 192k -af apad -frames:v $(node --input-type=module -e "const m=await import(process.cwd()+'/shots.mjs');console.log(Math.round(m.DUR*m.FPS))") -shortest -movflags +faststart ${N}_final.mp4
ls -la ${N}_final.mp4
