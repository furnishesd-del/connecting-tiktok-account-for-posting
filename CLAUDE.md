# Video captions

Write every TikTok caption in this style:

`Country, Town, Year. One plain sentence that sets up the place. One short sentence with the creepy twist. #geography #horror #animation`

- Start with the place and year, as in "USA, Centralia, 1962."
- Two short, calm sentences. No emojis, no questions, no all caps.
- Don't give away the ending.
- Use exactly those three hashtags.
- Keep the facts true to the video.

Example: "USA, Centralia, 1962. In this town, they set the trash on fire. It never went out. #geography #horror #animation"

# Sound

- The alarm (`sounds/alarm.mp3`) plays once, when the globe goes grey. It fades out while the lullaby fades in.
- After that, only the lullaby and the voice. No more alarms, stings or other effects.
- Use a narrator that is naturally deep (around 85 to 90 Hz), not a higher voice pitched down. Pitching down sounded off.
- `shared/audio.py` mixes all of this.

# Story

- Make "you" the person it happens to. The first line gives you a job, a rule or a strange problem ("Your dad hands you a padlock and says, put it on her toe"). Don't open by explaining the place.
- You break the rule or make a choice, and every line causes the next one. If two lines could swap places, rewrite them.
- Use a different twist every time. Don't reuse an ending from an older video.
- Write full, simple sentences joined with "so", "but" and "because". No one-word sentences in a row, and no stock lines like "You think it's over".
- Keep real facts to two or three lines at the end, just before "See for yourself", and check them against sources. If part of it is a legend, say so.
- Don't show a reveal before the voice says it.
- Models to follow: `guanajuato`, `pien` and `eyam` (each `audio/script.txt`).

# Getting more views

Use these for every new video in this series.

- Keep the spinning globe, but make it fast: the country is named by 2 seconds and the story starts by 4.
- Open with "Spin the globe. You wake up in..." instead of "Where will you be born this time?", which other accounts already use.
- Put the rule in the first line of the story, as in "If the candle goes out, run."
- First scare by 15 seconds. Whole video 65 to 80 seconds.
- End on a shot that runs straight back into the spinning globe, so it loops.
- Give every video the same signature: a green-eyed kid in the last shot.
- Mix well-known countries (USA, Mexico, India, Brazil, Philippines) with hidden places.
- Suggest a pinned comment for each video, such as "Where should you be born next?", and pick the next country from the top answer.
- The user wants 5 videos a day, spread out instead of back to back. The user decides the times.
- When a video does well, make the next one with the same kind of story.

# Lip sync

- When a character says a line, sync their mouth to the voice: run `../shared/lips.sh` in the video folder (it downloads Rhubarb Lip Sync if needed), call `Q.loadLips('.', P)` after `st.done()`, and use `mouth: Q.lip()` on whoever is talking.
- Draw talking faces about 60 px higher, so the caption doesn't cover the mouth.

# Building

- `../shared/load.sh` checks that every shot matches a caption. Preview with `../shared/sheet.mjs`, look at every shot, then run `../shared/build.sh <Name>` and `../shared/check.sh <Name> <sheet.png>`.
- Don't edit `shared/build.sh` while it is running: bash reads it as it goes. Run a copy instead.
- Look at the scheduled posts before scheduling again after an interruption, so nothing is posted twice.
