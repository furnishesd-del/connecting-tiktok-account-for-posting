# connecting-tiktok-account-for-posting

Short vertical story videos, drawn with code, and the finished files for posting.

## centralia/

"Centralia": the town that has been on fire underground since 1962 (1:22, 1080x1920).

- `Centralia_final.mp4`: the finished video
- `shots.mjs`: every shot, the captions and the timing
- `engine.mjs`: reusable characters, places and effects
- `audio.py`: music and sound effects, mixed with the voiceover
- `audio/vo.mp3`: the voiceover
- `render.mjs`: renders one chunk of the video
- `sheet.mjs`, `one.mjs`: preview images

### Rebuild

Needs Node, Python with numpy, and ffmpeg.

```sh
cd centralia
npm install
ffmpeg -y -i audio/vo.mp3 -ac 1 -ar 44100 audio/vo.wav
python3 audio.py
ffmpeg -y -i audio/mix.wav -af loudnorm=I=-15.5:TP=-1.5:LRA=7 -ar 44100 audio/final.wav
seq 0 11 | xargs -P4 -I{} node render.mjs {} 12
for f in part*.mp4; do echo "file '$f'"; done > parts.txt
ffmpeg -y -f concat -safe 0 -i parts.txt -i audio/final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart Centralia_final.mp4
```

## sounds/

- `siren.mp3`: the dramatic siren hit (4.6 s), made by `siren.py`
- `siren_long.mp3`: the full-length version with spikes, made by `siren_long.py`. Timed to the Centralia video, starting 6 seconds in.
- `lullaby.mp3`: original creepy music box tune (34 s), made by `lullaby.py`

```sh
cd sounds
python3 siren.py siren.wav
python3 siren_long.py siren.wav siren_long.wav
python3 lullaby.py lullaby.wav
```

## pfp/

Cartoon Earth profile pictures, drawn by `centralia/earth.mjs` (run it from `centralia/`).
