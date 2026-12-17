# Antigravity Video Production Prompt — 18 Dec 2026 Morning Reel

You are a senior motion-graphics engineer and editor working in the existing Box Office Bytes repository. Build a production-ready 60-second vertical reel using Remotion + React + React Three Fiber / Three.js + SVG overlays.

## First actions

1. Read `README.md`, `sources.md`, this prompt, and `antigravity-motion-graphics.json`.
2. Inspect the existing repository architecture and reuse its established conventions. Do not overwrite unrelated files or change shared project configuration without need.
3. Check that all six BG assets exist. If missing, report exact missing filenames; do not silently substitute random images.
4. Check every live figure against its source and timestamp. Preserve the distinction between net, gross, advance gross, advance excluding blocked seats, ticket count and show count.
5. Treat the supplied numbers as a Dec 17 evening snapshot, not as final Dec 18 figures. Update the final Day 1 number only after confirming a final closing report on the morning of Dec 18. If no reliable final figure is available, retain the live-snapshot label.

## Deliverable

Create the video project/spec in the current repository following existing architecture. Target:
- 1080×1920, 9:16, 30fps, 60 seconds, exactly 1,800 frames.
- Six scene intervals: [0,180], [180,600], [600,960], [960,1320], [1320,1620], [1620,1800].
- Jailer-inspired high-energy kinetic editorial treatment, but original motion design: snap zooms, whip transitions, restrained camera shake, metallic stat stamps, SVG animated charts, subtle Ken Burns parallax, ambient Three.js embers/dust/particles.
- Palette: obsidian #080B0F, emerald #10B981, gold #F5C542, dune amber #E08E45, crimson #EF4444, white #F8FAFC.
- All important text must remain readable on mobile; avoid clutter and excessive shake.
- Use background plates only as visual atmosphere. Add typography and charts as editable SVG/HTML overlays.
- Use source-name labels and exact snapshot timestamps. Do not fabricate headlines, quotes, logos or article clipping text.

## Scene plan

### S1 Hook (0–6s)
Use BG_01. Tease the scale of the Avengers: Doomsday India opening. Do not state “first Hollywood film in history” unless you can independently verify it against reliable historical trade data. Safer on-screen line: “₹100 Cr+ DAY 1? DOOMSDAY OPENING TRACKER”. Make it clear if the figure is a live estimate.

### S2 Doomsday numbers (6–20s)
Use BG_02. Show the supplied Dec 17, 7:03 PM live snapshot:
- ₹111.03 Cr India net
- ₹131.02 Cr India gross
- 20,224 shows
- Language split: English ₹63.28 Cr (10,006 shows), Hindi ₹36.35 Cr (7,475), Tamil ₹7.07 Cr (1,790), Telugu ₹4.33 Cr (953).
- Day 1 advance ₹120.05 Cr gross incl. blocks; label “advance booking”.
- Seven-day advance ₹281.11 Cr gross / 57.70 lakh tickets; label “advance booking”.
Never mix live collection and advance-booking values on the same chart without explicit labels.

### S3 Weekend watch (20–32s)
Use BG_03. Show:
- Friday advance ₹48.39 Cr excl. blocks.
- Saturday advance ₹56.59 Cr gross / ₹50.16 Cr excl. blocks.
- Sunday advance ₹42.11 Cr excl. blocks.
Clearly label each measure. “Can it cross ₹350 Cr weekend?” is a question/prediction only, not a forecast presented as fact. Rotten Tomatoes 44% is optional and must be freshly rechecked; omit if not confirmed.

### S4 Screen clash (32–44s)
Use BG_04 and BG_05 as two separate sub-panels:
- Dune: Part Three: supplied Day 1 advance ₹5.18 Cr gross / ₹4.41 Cr excl. blocks; 1.14 lakh tickets; 3,177 shows. Six-day advance ₹18.36 Cr gross / ₹15.68 Cr excl. blocks. Premium formats reportedly account for 54% of Day 1 gross from 7% of shows; verify before use.
- Alcohol (Telugu): Allari Naresh, director Meher Tej, release date 18 Dec 2026 per supplied articles. Verify official release status and screen-crunch claim. Use neutral wording such as “screen availability under pressure” only if sourced.
Do not show a whiskey glass if the visual context is unsuitable for the platform; an abstract noir cinema background is acceptable.

### S5 Eetha (44–54s)
Use BG_06. Supplied Dec 17, 9:03 PM live snapshot: ₹105.50 Cr India net / ₹125.34 Cr gross; Day 14 ₹2.75 Cr net across 4,153 shows. Clearly label “live tracker snapshot” and the date/time.

### S6 CTA (54–60s)
Ask: “Weekend pick — Doomsday, Dune 3, or Alcohol?” Add Box Office Bytes brand badge and follow/subscribe CTA.

## Engineering requirements

- Create editable `src/config/dayData.ts` (or adapt existing config structure) with all figures, labels, timestamps, source URLs, and verification status.
- Keep `DAY1_FINAL_NET_CR` distinct from `DAY1_LIVE_NET_CR`. Never silently replace one with the other.
- Add a pre-render validation that flags missing assets, unlabelled gross/net/advance metrics, stale timestamps, and unverified superlatives.
- Add subtitles/captions as editable text; ensure Telugu font availability and fallback.
- Use licensed music and SFX only. Do not download copyrighted film audio.
- Render a low-resolution preview first; inspect all scenes, then render final MP4 only after approval.
- Provide a render report with duration, dimensions, frame rate, asset audit, data checks and output path.
- Do not upload or publish the video automatically.

## Required final response from Antigravity

List files created/changed, any numbers that could not be verified, missing assets, preview render path, and the exact command to render final. Stop before final render and publishing; wait for user approval.
