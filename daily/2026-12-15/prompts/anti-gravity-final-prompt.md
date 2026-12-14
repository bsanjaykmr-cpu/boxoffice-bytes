# Anti Gravity | Box Office Bytes | Eetha cast fees

Produce the **56-second, Tuesday 15 December evening v1 Short** from https://github.com/bsanjaykmr-cpu/boxoffice-bytes/tree/main/daily/2026-12-15. Pull the local project to main and work in `daily/2026-12-15`. Publishing window **18:00–20:00 IST**, suggested **19:00 IST**. The reporting cutoff is **14 December 2026, 21:35 IST**. Use the supplied v1 figures, source dates and qualifiers for this cut.

## Use these exact assets

- [shraddha-fee PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/shraddha-fee.png)
- [randeep-fee PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/randeep-fee.png)
- [cast-correction PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/cast-correction.png)
- [crew-credits PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/crew-credits.png)
- [weekend-context PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/weekend-context.png)
- [cta PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/cta.png)
- [Cinema scene background](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/cinema-plate.jpg)
- [Original cover JPG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/cover.jpg)

[Poster manifest with image type, expected dimensions and SHA-256](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/prompts/poster-manifest.json)

- [Shraddha Kapoor as Vithabai, Maddock Films studio key art](https://www.maddockfilms.com/_app/immutable/assets/ccdb67c1de18.eafRkhPC.jpeg) → `daily/2026-12-15/assets/posters/eetha-shraddha.jpg`
- [Randeep Hooda as Anna Sawant, courtesy @MaddockFilms/X via FilmiBeat](https://images.filmibeat.com/ph-big/2026/10/eetha1793355700_1.jpg) → `daily/2026-12-15/assets/posters/eetha-randeep.jpg`
- [Shraddha Kapoor in a credited Maddock Films Eetha publicity still](https://www.maddockfilms.com/_app/immutable/assets/daf93eb13a04.C_Eh7kJK.jpeg) → `daily/2026-12-15/assets/posters/eetha-alt.jpg`

Fetch each artwork with redirects into the exact path in the local checkout. Check the file signature, dimensions and SHA-256, open it to verify actor and film, then crop around the face while retaining the original artwork. Keep the source art and the art-bearing export local. Investigate mismatches via the credited source page before using a substitute. The editorial correction uses the original cinema plate.

## Picture, audio and export

Follow the [Jailer 2 Short](https://www.youtube.com/shorts/4S1VwzJrs70) for portrait framing and pacing and [Sunday’s brief](https://github.com/bsanjaykmr-cpu/boxoffice-bytes/blob/main/daily/2026-12-13/prompts/anti-gravity-poster-led-prompt.md) for the Box Office Bytes graphics. Start on Shraddha Kapoor full-screen. Keep faces in the upper part of frame. Cut on the audio beats and push subtly from 104% to 109%. Use white rounded text, black inner stroke and yellow outer stroke. Reveal the label first, followed by the hero amount. Keep the amount, type, qualifier and date readable together. Use only the figure listed per shot. Preserve the wording that the director confirmed the casting correction and that the two fee figures are media reports.

Use Remotion Sequence for frame timing and SVG for crisp split text layers, with optional Three.js for the poster plane. Pillow and FFmpeg support the same layout as a fallback. Use an energetic Indian-English read, align subtitles to actual voice and keep original audio effects subtle. Keep critical text clear of the right and bottom controls. Export and inspect a 12-second preview, then a 1080 × 1920, 30 fps H.264/AAC `box-office-bytes-2026-12-15-evening-v1.mp4` plus a separate SRT. Verify stream properties and duration with FFprobe, review every caption, and use a new version number for later revisions.

## Timed narration

| Time | Voice-over |
| --- | --- |
| 0:00–0:08 | Fifteen crore for Shraddha Kapoor in Eetha? That’s the reported fee, and there’s a catch. |
| 0:08–0:16 | The same reports put Randeep Hooda at three point five crore. Both figures are media claims. |
| 0:16–0:26 | Here’s why that list needs a second look. Director Laxman Utekar says Nana Patekar was never cast in Eetha. |
| 0:26–0:36 | Maddock credits Utekar as director and Ajay Atul for music. Their fees remain unconfirmed, along with the rest of the roundup. |
| 0:36–0:48 | Here’s the number we can track. Sacnilk puts Eetha’s second weekend at thirty-two point five crore India net. That’s domestic ticket revenue excluding tax. |
| 0:48–0:56 | Who stood out in Eetha for you? Tell us in the comments, and follow Box Office Bytes. |

[Subtitles](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/captions-en.srt) · [Metadata](https://github.com/bsanjaykmr-cpu/boxoffice-bytes/blob/main/daily/2026-12-15/youtube-metadata.md)

## Reporting references

- [Mint fee roundup · 30 Nov 2026](https://www.livemint.com/entertainment/is-shraddha-kapoor-the-highest-paid-actor-in-eetha-with-a-rs-15-crore-fee-here-s-what-we-know-about-the-cast-s-salaries/amp-11796053830826.html)
- [Mid-Day fee roundup · attributes figures to Times Now](https://www.mid-day.com/entertainment/bollywood-news/article/eetha-from-shraddha-kapoor-to-randeep-hooda-heres-what-the-cast-earned-23662023)
- [Times of India fee roundup · attributes the lead figure to News18](https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/eetha-cast-fees-revealed-heres-how-much-shraddha-kapoor-gets-for-the-classic-film-while-randeep-hooda-earns-rs-3-5-crore/articleshow/136290490.cms)
- [Mid-Day interview with director Laxman Utekar · 11 Dec, 15:49 IST](https://www.mid-day.com/entertainment/bollywood-news/article/laxman-utekar-clarifies-nana-patekar-was-never-part-of-shraddha-kapoor-eetha-23663547)
- [ABP Live · follow-up on the casting correction](https://news.abplive.com/entertainment/celebrities/nana-patekar-was-never-part-of-eetha-filmmaker-on-late-actor-s-casting-in-shraddha-kapoor-film-1879818)
- [BoxOfficeX · single-source crew-pay estimates, excluded](https://boxofficex.in/article/eetha-pre-release-business-budget-rights)
- [Maddock Films · official film credits and lead publicity still](https://www.maddockfilms.com/)
- [Maddock Films · official trailer and credits](https://www.youtube.com/watch?v=nCa4BGy3MJ8)
- [FilmiBeat · Eetha publicity stills credited to Maddock Films](https://www.filmibeat.com/bollywood/movies/eetha/photos.html)
- [Sacnilk · completed weekend trade report · 14 Dec, 16:43 IST](https://www.sacnilk.com/news/eetha-dominates-weekend-box-office-in-india-as-ramayana-outgrosses-new-releases-in-its-sixth-weekend)
- [Rediff · Sunday and weekend cross-check · 14 Dec, 16:02 IST](https://m.rediff.com/amp/movies/report/box-office-eetha-continues-its-winning-run/20261214.htm)
- [Boxoffy · domestic nett and worldwide cross-check · 14 Dec](https://www.boxoffy.com/india-box-office.html)

## Exact scene JSON

```json
{
  "edition": "evening-v1",
  "date": "2026-12-15",
  "scheduledWindowIST": "18:00–20:00",
  "suggestedTimeIST": "19:00",
  "platformScheduleVerified": false,
  "reportingCutoffIST": "2026-12-14T21:35:00+05:30",
  "durationFrames": 1680,
  "format": {
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "video": "H.264",
    "audio": "AAC"
  },
  "reference": "https://www.youtube.com/shorts/4S1VwzJrs70",
  "posterManifestRepoPath": "daily/2026-12-15/prompts/poster-manifest.json",
  "coverRepoPath": "daily/2026-12-15/assets/cover.jpg",
  "coverUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/cover.jpg",
  "supportingBackgroundRepoPath": "daily/2026-12-15/assets/cinema-plate.jpg",
  "supportingBackgroundUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/cinema-plate.jpg",
  "scenes": [
    {
      "id": "shraddha-fee",
      "startFrame": 0,
      "endFrameExclusive": 240,
      "posterId": "shraddha",
      "backgroundRepoPath": "daily/2026-12-15/assets/posters/eetha-shraddha.jpg",
      "graphicRepoPath": "daily/2026-12-15/assets/shraddha-fee.png",
      "graphicUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/shraddha-fee.png",
      "label": "SHRADDHA KAPOOR",
      "heroText": "₹15 CR",
      "metricLabel": "REPORTED CAST FEE",
      "qualifier": "30 NOV 2026 · MEDIA REPORT",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://www.livemint.com/entertainment/is-shraddha-kapoor-the-highest-paid-actor-in-eetha-with-a-rs-15-crore-fee-here-s-what-we-know-about-the-cast-s-salaries/amp-11796053830826.html",
      "motion": "Portrait or supporting plate fills frame. Cut on beat, push 104–109%, label then hero. Hold date and status with the hero.",
      "narration": [
        "Fifteen crore for Shraddha Kapoor in Eetha?",
        "That’s the reported fee, and there’s a catch."
      ]
    },
    {
      "id": "randeep-fee",
      "startFrame": 240,
      "endFrameExclusive": 480,
      "posterId": "randeep",
      "backgroundRepoPath": "daily/2026-12-15/assets/posters/eetha-randeep.jpg",
      "graphicRepoPath": "daily/2026-12-15/assets/randeep-fee.png",
      "graphicUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/randeep-fee.png",
      "label": "RANDEEP HOODA",
      "heroText": "₹3.50 CR",
      "metricLabel": "REPORTED CAST FEE",
      "qualifier": "30 NOV 2026 · MEDIA REPORT",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://www.livemint.com/entertainment/is-shraddha-kapoor-the-highest-paid-actor-in-eetha-with-a-rs-15-crore-fee-here-s-what-we-know-about-the-cast-s-salaries/amp-11796053830826.html",
      "motion": "Portrait or supporting plate fills frame. Cut on beat, push 104–109%, label then hero. Hold date and status with the hero.",
      "narration": [
        "The same reports put Randeep Hooda at three point five crore.",
        "Both figures are media claims."
      ]
    },
    {
      "id": "cast-correction",
      "startFrame": 480,
      "endFrameExclusive": 780,
      "posterId": null,
      "backgroundRepoPath": "daily/2026-12-15/assets/cinema-plate.jpg",
      "graphicRepoPath": "daily/2026-12-15/assets/cast-correction.png",
      "graphicUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/cast-correction.png",
      "label": "CAST CHECK",
      "heroText": "NANA PATEKAR",
      "metricLabel": "DIRECTOR SAYS HE WAS NEVER CAST",
      "qualifier": "MID-DAY INTERVIEW · 11 DEC 2026",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://www.mid-day.com/entertainment/bollywood-news/article/laxman-utekar-clarifies-nana-patekar-was-never-part-of-shraddha-kapoor-eetha-23663547",
      "motion": "Portrait or supporting plate fills frame. Cut on beat, push 104–109%, label then hero. Hold date and status with the hero.",
      "narration": [
        "Here’s why that list needs a second look.",
        "Director Laxman Utekar says Nana Patekar was never cast in Eetha."
      ]
    },
    {
      "id": "crew-credits",
      "startFrame": 780,
      "endFrameExclusive": 1080,
      "posterId": "ensemble",
      "backgroundRepoPath": "daily/2026-12-15/assets/posters/eetha-alt.jpg",
      "graphicRepoPath": "daily/2026-12-15/assets/crew-credits.png",
      "graphicUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/crew-credits.png",
      "label": "BEHIND EETHA",
      "heroText": "UTEKAR  /  AJAY–ATUL",
      "metricLabel": "DIRECTOR  /  MUSIC",
      "qualifier": "FEES UNCONFIRMED · 14 DEC 2026",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://www.maddockfilms.com/",
      "motion": "Portrait or supporting plate fills frame. Cut on beat, push 104–109%, label then hero. Hold date and status with the hero.",
      "narration": [
        "Maddock credits Utekar as director and Ajay Atul for music.",
        "Their fees remain unconfirmed, along with the rest of the roundup."
      ]
    },
    {
      "id": "weekend-context",
      "startFrame": 1080,
      "endFrameExclusive": 1440,
      "posterId": "shraddha",
      "backgroundRepoPath": "daily/2026-12-15/assets/posters/eetha-shraddha.jpg",
      "graphicRepoPath": "daily/2026-12-15/assets/weekend-context.png",
      "graphicUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/weekend-context.png",
      "label": "EETHA",
      "heroText": "₹32.50 CR",
      "metricLabel": "INDIA NET · 11–13 DEC 2026",
      "qualifier": "SACNILK · COMPLETED WEEKEND",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://www.sacnilk.com/news/eetha-dominates-weekend-box-office-in-india-as-ramayana-outgrosses-new-releases-in-its-sixth-weekend",
      "motion": "Portrait or supporting plate fills frame. Cut on beat, push 104–109%, label then hero. Hold date and status with the hero.",
      "narration": [
        "Here’s the number we can track. Sacnilk puts Eetha’s second weekend at thirty-two point five crore India net.",
        "That’s domestic ticket revenue excluding tax."
      ]
    },
    {
      "id": "cta",
      "startFrame": 1440,
      "endFrameExclusive": 1680,
      "posterId": null,
      "backgroundRepoPath": "daily/2026-12-15/assets/cinema-plate.jpg",
      "graphicRepoPath": "daily/2026-12-15/assets/cta.png",
      "graphicUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-15/assets/cta.png",
      "label": "WHICH PERFORMANCE",
      "heroText": "STOOD OUT?",
      "metricLabel": "COMMENT BELOW",
      "qualifier": "BOX OFFICE BYTES",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": null,
      "motion": "Portrait or supporting plate fills frame. Cut on beat, push 104–109%, label then hero. Hold date and status with the hero.",
      "narration": [
        "Who stood out in Eetha for you?",
        "Tell us in the comments, and follow Box Office Bytes."
      ]
    }
  ]
}
```
