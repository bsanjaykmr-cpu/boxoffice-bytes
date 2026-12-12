# Poster-led Short renderer (Remotion)

Reusable Box Office Bytes poster-led Short template, built from the 13 Dec 2026 brief.
Posters and narration stay local (not committed): copy them into `public/posters/<id>.jpg`
and `public/narration/seg1..seg5.mp3` before rendering.

- `src/config.ts` — scene cut list (frames), labels, figures, metric labels, poster focus/zoom
- `src/Recap.tsx` — poster push-in, SVG outlined type (white / dark inner / yellow outer + amber glow),
  title→number pop (number 6 frames later), edge light, particles, wipe, narration + ducked bed, `Cover` still
- `public/bed.m4a` — original generated percussion bed (`scripts/beat.py`), no third-party audio
- `scripts/retime_srt.py` — spreads caption cues across the real narration spans

```
npm i
npx remotion render BoxOfficeBytesPosterRecap out/preview.mp4 --frames=0-359 --codec=h264 --audio-codec=aac
npx remotion render BoxOfficeBytesPosterRecap out/full.mp4 --codec=h264 --audio-codec=aac --crf=18
npx remotion still Cover out/cover.jpg --image-format=jpeg
```
