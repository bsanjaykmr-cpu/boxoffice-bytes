# Box Office Bytes: Claude information

Everything Claude knows about how Box Office Bytes is made, in one place, so any tool (Claude, Antigravity, ChatGPT, editors) can follow the same rules. Last updated 21 Dec 2026.

Related files in this repo:
- `skills/box-office-bytes-reel/SKILL.md`: full step-by-step for a weekly reel (approval gates, research, script, visual style, SFX, render, YouTube metadata).
- `skills/box-office-bytes-reel/news-sources.md`: standing list of news sites to scan for topics, with reliability notes.

## Channel
- Teluglish (Telugu + English) box office news: collections, budgets, star fees, ratings, reviews. Telugu first, plus Hindi, Tamil, Malayalam, Kannada and Hollywood with an India angle.
- Formats: daily Shorts (morning + evening) and a weekly reel.

## Approval gates (never skip)
1. Script first. SANJAY records or generates the voice-over and shares the WAV.
2. A still storyboard is approved before ANY video edit.
3. Downloads, config changes and voice jobs on the PC need a line SANJAY types himself.
4. Nobody but SANJAY uploads or publishes.

## Schedule
- Weekly plan: `weekly-plan/`. Daily morning Shorts: `morning-schedule/<date-day>/` (production.md, script.md).
- Morning slot 8–10 AM IST, 30–45 s, planned a week ahead.
- Evening slot 6–8 PM IST, 45–60 s, researched the day before.
- Day themes: Sun recap/awards · Mon weekend collections · Tue star fees · Wed budget vs collection · Thu this week's releases · Fri predictions/opening · Sat ratings & reviews.

## Topic discovery and sources
- Scan the sites in `skills/box-office-bytes-reel/news-sources.md` first (numbers → Telugu news → Hollywood/business angles), make a shortlist of 8–12 topics, and let SANJAY pick.
- Every number or claim needs a dated source link. Two sources where possible.
- Single-source claims (for example TrackTollywood) are worded "X reported…" and get a caveat in the description. News Minimalist is an aggregator: cite the original.
- When Sacnilk and Koimoi differ, say which number the voice uses.
- Never bypass a site's bot check. If a site blocks screenshots, use another site with the same fact.

## Script and voice
- Teluglish. Structure: hook question (answer promised at the end) → intro → 5–8 story beats → critics vs audience → reveal → CTA (rating ask, next week).
- Never mix an English number with a Telugu unit ("Seventy six ఏళ్ళు" ✗). Write "76 ఏళ్ళు" or fully English "76 years of age".
- SANJAY's speaking pace is about 1.6× a typical estimate: a 60 s script ran ~92 s. Trim for it.
- Voice: only SANJAY's own voice (SKODEX "Sanjay Kumar Personal Voice V2", local on his PC, CPU). No ElevenLabs, paid APIs or generic voices. V2 takes about 64 min per 60 s on CPU, so the current flow is: Claude writes the final script → SANJAY makes the WAV → Claude syncs the edit to it.
- Spoiler-heavy films (e.g. Avengers: Doomsday): spoiler-free. Hook question → collections → reveal at the end, labelled as a fan theory.

## Visual style (house style)
- 1080×1920, 30 fps.
- Every photo or poster is FULL SCREEN (full-bleed). No drawn/AI backgrounds behind small cards. Never plain text. At most a light themed border (16 px dark green #0A2A1F + thin yellow line).
- Faces in the upper third. Title first, number about 6 frames later.
- Type: Baloo 2, white face, dark inner stroke #2B1500, yellow outer stroke #FFC414, amber glow, drop shadow, slight skew. Metric pill: Nunito Black on dark translucent fill with a yellow border. Brand pill "BOX OFFICE BYTES" + yellow date chip.
- Article clips: the source headline as a big "paper clip" card (~80–85% of frame width) over the poster, slide in, slow zoom, slide out. On face shots, keep the face clear for 3–4 s before the clip comes in.
- A different poster for each frame of the same film (IMAX/Dolby/4DX variants help). Real photos for real people; never AI-generate real faces.
- Sound: royalty-free SFX at -14 to -18 dB, music bed ~-24 dB ducking under the voice. Voice untouched. SFX map is in the skill.

## Build and render
- Daily inputs in this repo: `daily/<date>/` (prompts/poster-led-scenes.json, script.md, captions-en.srt, youtube-metadata.md).
- PC project folder: `C:\antigravity\boxofficebytes\`
  - `repo\` (this repo)
  - `daily\<date>-<slot>\` with `refs\` (posters, photos, clips, sources.txt), `storyboard\vN\`, `voice\`, `edit\` (timing.json, render script), `output\vN\`
  - `skills\box-office-bytes-reel\` (skill + sources list)
  - `sfx\` (local SFX library)
- Poster and news sites are blocked from cloud sandboxes, so downloads and renders run on the PC.
- Remotion template: branch `render/2026-12-13-poster-short`, `tools/poster-short` (fonts in `public/`). A Python layer renderer + ffmpeg (H.264, AAC 192k) is the current default.
- Versions: v1, v2, v2b, v3… never overwrite an earlier one. Posters stay local, never rehosted.

## YouTube metadata
- Give 3 title options, short description, full description, tags, 3–5 hashtags, pinned comment.
- Description: hook → summary → chapters → short notes (number differences, single-source caveats) → hashtags → sources & credits. Under 5,000 characters.
- Chapters: first at 00:00, at least 3, each at least 10 s or YouTube hides them all. Shorts show no chapters.
- Pinned comment: one question + a rating ask + "స్పాయిలర్స్ వద్దు ప్లీజ్".
- Collections are trade estimates: say so in the description.

## Thumbnails (long-form)
- 1280×720, host on the left (thinking pose, navy blazer), gold/emerald palette.
- Host-face rule: the host's face, glasses and hair stay exactly as in the real photo. Cut the real pixels (background removal) instead of regenerating the face.
- Deliver both: one built thumbnail plus a ready-to-paste detailed image prompt.
- Telugu text: Ramabhadra font renders well.
