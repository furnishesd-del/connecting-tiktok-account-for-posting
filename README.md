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

## yungay/

"Yungay": the town in Peru buried by a mountain in 1970 (1:25, 1080x1920). Same style, with the lullaby as music.

- `Yungay_final.mp4`: the finished video
- `shots.mjs`, `art.mjs`: shots, captions and timing; the mountain, town, people and avalanche
- `audio.py`: lullaby arrangement, siren and effects, mixed with the voiceover
- `audio/vo.mp3`, `audio/sirenA.mp3`: voiceover and siren wail (ElevenLabs)

Uses the engine and packages in `centralia/`, so run `npm install` there first. Rebuild from `yungay/` with the same steps as Centralia, after also running `ffmpeg -y -i audio/sirenA.mp3 -ac 1 -ar 44100 audio/sirenA.wav`.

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

## shared

Parts every new video uses. Run them from inside a video's folder.

- `story.mjs`: globe opening, captions matched to the voice, shot list, phone ending.
- `render.mjs k n`: renders part k of n.
- `sheet.mjs out.png from to fracs cols`: preview sheet of shots.
- `voice.py`: free deep narration (Kokoro) from `audio/script.txt`. The top of the file says what it needs.
- `kit.mjs`: reusable characters, clothes, lighting, glowing eyes and snakes.
- `load.sh`, `caps.mjs`, `frames.mjs`: check captions and look at single frames.
- `build.sh Name`, `check.sh Name sheet.png`: make the finished video and check it.
- `audio.py name`: voice, the alarm once, then the lullaby. Reads `audio/plan.json`, writes `audio/mix.wav`.

`sounds/alarm.mp3` is the alarm that plays when the globe goes grey.

## potosi

The Bolivian mine with a devil statue. Finished video: `potosi/Potosi_final.mp4`.

## toraja

The Indonesian tradition of keeping the dead at home. Finished video: `toraja/Toraja_final.mp4`.

## nagoro

The Japanese village where dolls replace the people who leave. Finished video: `nagoro/Nagoro_final.mp4`.

## nyos

The night Lake Nyos let out its gas, told through a candle on the floor. Finished video: `nyos/Nyos_final.mp4`.

## guanajuato

Mexico: the cemetery that dug people up when the family stopped paying. Finished video: `guanajuato/Guanajuato_final.mp4`.

## kalachi

Kazakhstan: the village where people fell asleep for days. Finished video: `kalachi/Kalachi_final.mp4`.

## jatinga

India: the village where birds fall from the sky on moonless nights. Finished video: `jatinga/Jatinga_final.mp4`.

## snakeisland

Brazil: the island full of vipers. Finished video: `snakeisland/SnakeIsland_final.mp4`.

## ottawa

USA: the girls who licked glowing paintbrushes. Finished video: `ottawa/Ottawa_final.mp4`.

## pien

Poland: the grave with a padlock on the toe. Finished video: `pien/Pien_final.mp4`.

## derinkuyu

Turkey: the underground city behind a basement wall. Finished video: `derinkuyu/Derinkuyu_final.mp4`.

## longyearbyen

Norway: the town where bodies never rot. Finished video: `longyearbyen/Longyearbyen_final.mp4`.

## eyam

England: the plague village that locked itself in. Finished video: `eyam/Eyam_final.mp4`.
