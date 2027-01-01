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

- When it fits, loop the story: a parent says a line to you at seven, and at the end you (or your child) say the same line.
- Tell one connected story: a strange rule, a question, a choice, what it leads to, and an ending that calls back to the start. Don't list facts.
- Write full, natural sentences joined with "so", "but" and "because". No one-word sentences in a row, and no stock lines like "You think it's over".
- Keep real facts for the end, just before "see for yourself".
- Don't show a reveal before the voice says it.
- Build it around a person you care about and a choice you regret, not around a strange place. `nyos/audio/script.txt` is the model to follow.
