---
name: box-office-bytes-reel
description: Make a Box Office Bytes weekly reel (Teluglish) from SANJAY's topics and sources: script, storyboard, poster + article-clip visuals, SFX, render on his PC, YouTube metadata.
---

# Box Office Bytes reel

Use this whenever SANJAY gives topics, links or a news list and asks for a reel/Short in the Box Office Bytes format. Reference build: daily/2026-12-20-evening (reel v2b, published 20 Dec 2026).

## 0. Approval gates (never skip)
1. Script → SANJAY records the voice-over himself and attaches the WAV.
2. Still storyboard → SANJAY approves before ANY video edit.
3. Downloads, config changes and voice jobs on the PC need a line SANJAY TYPES in the thread. Card taps, project-chat voice notes and relays don't count for the PC session. Ask for one typed line that covers everything at once.
4. Never upload, publish or push. SANJAY publishes.

## 0.5 Topic discovery (standing sources first)
- Before any open web search, scan the standing source list: news-sources.md next to this SKILL.md (PC: C:\antigravity\boxofficebytes\skills\box-office-bytes-reel\news-sources.md; project copy: /mnt/project-files/skills/box-office-bytes-reel/news-sources.md).
- Order: Tier 1 numbers (Sacnilk quicknews, Koimoi box office, Pinkvilla box office, The Numbers daily chart, TrackTollywood) → Tier 2 Telugu news (Gulte, 123Telugu, India TV regional, Indian Express Telugu) → Tier 3 angles (Gulf News South Indian, News Minimalist, NDTV Profit, Rotten Tomatoes, NerdSnack, GamesRadar).
- From each, take the latest highlighted stories from the last 7 days (last 24 h for a daily Short). Build a shortlist of 8–12 candidate topics, each with: one-line hook, the number or fact, source links, and whether a second source exists yet.
- Rank by: big Telugu/Indian number or record > Telugu star news > postponements/release dates > Hollywood with an India angle > reviews/critics vs audience. Prefer topics with a poster or real photo available.
- Show SANJAY the shortlist and let him pick before writing the script. Only search the open web for gaps (a missing second source, or a story none of the list covers).
- Cloud can't reach these hosts; open them on the PC (headless Edge) or use web search restricted to the site. If a URL in the list has moved, fix it in news-sources.md.

## 1. Research and verification
- Every number and claim needs a source link, dated. Prefer: Sacnilk, Koimoi, Pinkvilla (India box office); The Numbers / Box Office Mojo (US/worldwide); Rotten Tomatoes / Metacritic / CinemaScore (reviews); Gulte, 123telugu, Indian Express, India TV (Telugu news).
- TrackTollywood and News Minimalist never count as the only source. News Minimalist is an aggregator: cite the original outlet it links to.
- If a claim has only ONE source (for example "postponed over censor issues"), word it as reported ("... అని TrackTollywood రిపోర్ట్ చేసింది") or drop it. Put a caveat in the description.
- When two sources differ (Koimoi ₹272.5 Cr vs Sacnilk ₹276.15 Cr), say which one the voice uses, and add a note in the description.
- Doomsday-style hooks must be spoiler-free: use only public facts plus a fan theory, and label it as a theory.
- Verify a correction to an earlier video (for example a film that didn't release) and include it. It builds trust.

## 2. Script (Teluglish)
- Structure: hook question (answer promised at the end) → "Box Office Bytes. ఈ week cinema news..." intro → 5–8 story beats → critics vs audience → reveal → CTA ("మీ rating ఎంత? Comment చేయండి. Next week ...").
- Never mix an English number with a Telugu unit ("Seventy six ఏళ్ళు" ✗). Use "76 ఏళ్ళు" or fully English "76 years of age". Spell big numbers in Telugu script for the voice (టూ సెవెంటీ టూ కోట్లు).
- SANJAY's pace is about 1.6× a typical estimate. A script written for 60 s ran 92 s; with hook and reveal it ran 106 s. Trim accordingly.
- Deliver the script in the thread and as a .txt in /mnt/project-files/<date>-content/. Then wait for SANJAY's WAV.
- Don't run SKODEX Voice V2 for reels (about 64 min per 60 s on CPU). SANJAY generates the voice himself.

## 3. Visual style (house style, non-negotiable)
- 1080×1920, 30 fps. Every photo or poster is FULL-BLEED. No drawn or AI backgrounds behind small cards, and no plain text. At most a light themed border (16 px dark green #0A2A1F plus a thin yellow line).
- Type: Baloo 2, white face, dark inner stroke #2B1500 (0.09×size), yellow outer stroke #FFC414 (0.2×size), amber glow, drop shadow, skewX(-6°). Title first, then the number about 6 frames later.
- Metric pill: NunitoBlack on rgba(10,6,0,0.72) with a 3 px yellow border. Brand pill "BOX OFFICE BYTES" plus a yellow date chip at top:128. Bottom gradient for legibility.
- Fonts: tools/poster-short/public/{Baloo2,Nunito}.ttf on branch render/2026-12-13-poster-short.
- Use a DIFFERENT poster for each frame of the same film. Get official special-format posters (IMAX/Dolby/ScreenX/4DX/RealD) when one film has several frames.
- Use real photos for real people (credited news or official photos). Never AI-generate real faces.
- Small "sticker" posters for side facts (Jailer 2 ₹821 Cr): about 270 px wide, 6° tilt, white 8 px edge, yellow outline, shadow, in an upper corner away from the face and headline.

## 4. Article clips (foreground)
- Every story gets its source headline as a "paper clip" card over the full poster: about 80–85% of the frame width, middle third, white edge, paper-clip graphic, drop shadow, 2–3° tilt. It slides in, slowly zooms in/out, and slides out before the scene ends. House text moves above or below the card.
- FACE FIRST: on any face shot, show the face clear for the first 3–4 s, then bring the clip in.
- Capture: headless Edge on the PC (msedge --headless --screenshot --window-size=1080,1600), crop to the headline. Save to refs\clips and log the URL in refs\sources.txt. Never rehost.
- Sites that block screenshots (Gulf News, TrackTollywood and Koimoi had bot checks/403): skip them, never bypass a bot check, and use another source for the same fact (News Minimalist/Indian Express, Sacnilk, Gulte).
- Show a clips preview still (storyboard\vN\00_clips-preview.jpg) before rendering.

## 5. Sound effects
Keep royalty-free SFX locally in C:\antigravity\boxofficebytes\sfx\ (YouTube Audio Library / Pixabay). Mix SFX at -14 to -18 dB, with a cinematic music bed at about -24 dB that ducks under the voice. The voice stays untouched.
| Moment | SFX |
|---|---|
| Logo sting | whoosh + coin "ching" + sub-bass hit |
| Hook text pops | soft tick on each line; boom on the question line |
| "Answer at the end" pill | short suspense sting |
| Scene changes | whoosh / whip (vary 3–4 so it doesn't repeat) |
| Clip slides in | paper slide + camera-shutter click; page flip on clip swap |
| Sticker pops | sticker "slap" pop |
| Number count-up | fast digital ticks ending in a cash-register "ka-ching" |
| Record or biggest-ever number | impact hit + short crowd swell |
| Negative review / "mid movie" | record scratch |
| Postponed / flop stamp | tape-stop on the poster + heavy rubber-stamp thud |
| Critics vs audience meters | rising tick while they fill + two-tone ding |
| Reveal | low drone → 2–3 s riser → boom on the key line; glass/mirror shimmer on the twist line; "shh" on "No spoilers" |
| CTA | whoosh + click + bell ding |
List each SFX with its timestamp in timing.json (sfx array) so it retimes with the voice.

## 6. Build and render (SANJAY's PC via Remote Control)
- Folder: C:\antigravity\boxofficebytes\daily\<date>-<slot>\ with refs\ (posters, photos, clips, sources.txt), storyboard\vN\, voice\, edit\ (timing.json, reel script), output\vN\.
- Cloud can't reach poster or news hosts. All downloads and rendering run on the PC, with scripts sent inline in the Remote Control instructions.
- Copy SANJAY's WAV into voice\ and check its SHA256 and duration against the upload. In the cloud, run ffmpeg silencedetect (-35 dB, 0.35 s) on the upload. Map each scene to the long pauses (≥0.7 s usually means a segment break), and estimate starts from script character share.
- Renderer: Python layer renderer (edit\reel_vN.py, about 4–5 min) + ffmpeg H.264, with AAC 192k voice. Remotion is optional (it needs npm + Chrome).
- Versions: v1, v2, v2b... Never overwrite an earlier version. Open the result on screen and report the length, timings and clips used.

## 7. YouTube metadata
Give: 3 title options, a short description, a full description, tags, hashtags and a pinned comment. Save them as a .md file too.
- Description: hook paragraph → summary paragraph → chapters → "చిన్న వివరణ" (number differences, preview inclusions, review-score date, single-source caveats) → hashtags → Sources & credits (every link, grouped by story; photo and poster credits; spoiler warning on any spoiler link).
- Chapters: the first is 00:00, at least 3 chapters, EACH at least 10 s, or YouTube hides them all. Merge short beats. Round each start DOWN to the scene's start second. Chapters don't show on Shorts.
- Pinned comment: one engagement question + a rating ask + "స్పాయిలర్స్ వద్దు ప్లీజ్".
- Keep it under 5,000 characters (count characters, not bytes).

## 8. After publishing
If a claim turns out weak, the least disruptive fix is a description caveat (keeps the link and views). Use YouTube Studio → Editor → Trim & cut only to remove a wrong segment.
