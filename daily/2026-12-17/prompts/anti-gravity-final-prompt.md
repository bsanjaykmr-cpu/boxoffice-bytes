# Anti Gravity | Box Office Bytes | Thursday release guide

Render the **50.33-second evening v1** for Thursday 17 December from `daily/2026-12-17` at https://github.com/bsanjaykmr-cpu/boxoffice-bytes/tree/main/daily/2026-12-17. Sync main. Publication window **18:00–20:00 IST**, suggested **19:00 IST**. Reporting cutoff **16 December 2026, 21:25 IST**. Keep the Day 1 advance figure tied to the fixed 17:00 IST snapshot and retain the blocked-seat qualifier.

## Exact committed assets

- [hook PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/hook.png)
- [avengers PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/avengers.png)
- [advance PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/advance.png)
- [dune PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/dune.png)
- [ramayana PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/ramayana.png)
- [chor PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/chor.png)
- [megaverse PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/megaverse.png)
- [cta PNG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/cta.png)
- [Cinema background JPG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/cinema-plate.jpg)
- [Original cover JPG](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/cover.jpg)

[Poster manifest](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/prompts/poster-manifest.json)

- [Marvel Studios official publicity still of Robert Downey Jr. as Victor von Doom](https://lumiere-a.akamaihd.net/v1/images/g_disneymovies_avengers_doomsday_12_917b0588.jpeg?region=0,0,1300,730) → `daily/2026-12-17/assets/posters/doom.jpg`
- [Warner Bros. India official Dune trailer key image, Timothée Chalamet as Paul](https://i.ytimg.com/vi/okkQl4_nkRs/maxresdefault.jpg) → `daily/2026-12-17/assets/posters/dune-alt.jpg`
- [World of Ramayana vanvaas artwork via Times of India](https://static.toiimg.com/photo/134513633.cms) → `daily/2026-12-17/assets/posters/ramayana.jpg`
- [Netflix India official trailer cover showing Yami Gautam Dhar](https://i.ytimg.com/vi/GdQmEBFxuJg/maxresdefault.jpg) → `daily/2026-12-17/assets/posters/chor.jpg`
- [Netflix India announcement cover featuring Chiranjeevi](https://i.ytimg.com/vi/fuJgLsOiUPw/maxresdefault.jpg) → `daily/2026-12-17/assets/posters/megaverse.jpg`

Download the above images only into their exact checkout paths locally. Validate the signature, dimensions, SHA-256 and actor or film identity against the credited page. Treat a changed image or CDN substitution as a new provenance check. Use the stated portrait crops and keep unlicensed poster copies and poster-bearing exports local.

## Motion and render

Use the [Jailer 2 Short](https://www.youtube.com/shorts/4S1VwzJrs70) and [Sunday’s poster-led brief](https://github.com/bsanjaykmr-cpu/boxoffice-bytes/blob/main/daily/2026-12-13/prompts/anti-gravity-poster-led-prompt.md) for timing and layout. Open on Doctor Doom at full bleed. Swap portraits on each title change, keep the face in the upper half and push subtly from 104% to 109%. Use stacked white rounded type with a black inner stroke and warm-yellow outer stroke. Reveal the label and date or figure separately. The presale card has one amount with market, metric, show date and provisional status. Keep type and captions clear of Shorts controls.

Build with Remotion Sequence and SVG with optional Three.js, or use Pillow and FFmpeg. Import the [Vagmin Telugu-English audio master](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/audio/releases-vagmin-v1.mp3) and [timed English captions](https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/captions-en.srt). Render a 12-second preview. Inspect the film and actor identities, mobile text and speech synchronisation. Export `box-office-bytes-2026-12-17-evening-v1.mp4` at 1080 × 1920, 30 fps, H.264/AAC. Burn in English subtitles and keep the sidecar. Verify with FFprobe and a full decode. Version subsequent edits.

## Timed narration

| Time | Voice-over |
| --- | --- |
| 0:00.00–0:06.03 | ఈ వీకెండ్ థియేటర్‌లో ఏ మూవీ చూడాలి? ఇంట్లో ఏది స్ట్రీమ్ చేయాలి? ఇదిగో రిలీజ్ గైడ్. |
| 0:06.03–0:12.17 | అవెంజర్స్ డూమ్స్‌డే ఇండియా షోలు గురువారం పదిహేడు నుంచి. హైదరాబాద్‌లో తెలుగు షోలు కూడా లిస్టయ్యాయి. |
| 0:12.17–0:22.40 | సాక్నిల్క్ బుధవారం సాయంత్రం ఐదు గంటల స్నాప్‌షాట్‌లో, ఫస్ట్ డే ఇండియా అడ్వాన్స్ గ్రాస్ దాదాపు నూట అయిదు కోట్లు. బ్లాక్ సీట్లు తీసేసిన అంచనా ఇది. |
| 0:22.40–0:29.50 | డ్యూన్ పార్ట్ త్రీ శుక్రవారం పద్దెనిమిదిన ఇండియా థియేటర్లలో. ఐమ్యాక్స్ షో కోసం మీ సిటీ లిస్టింగ్ చూడండి. |
| 0:29.50–0:37.47 | ఓటీటీలో గురువారం, రామాయణ పార్ట్ వన్ ఎక్స్‌టెండెడ్ కట్ జియోహాట్‌స్టార్‌లో తెలుగు పే పర్ వ్యూ రెంటల్‌గా వస్తోంది. |
| 0:37.47–0:41.03 | అదే రోజు నెట్‌ఫ్లిక్స్‌లో చోర్ నికల్ కే భాగ తూ. |
| 0:41.03–0:45.90 | శుక్రవారం చిరంజీవి మెగావర్స్ టాక్ షో కూడా నెట్‌ఫ్లిక్స్‌లోనే. |
| 0:45.90–0:50.33 | మీ పిక్ ఏది? కామెంట్ చేయండి. బాక్స్ ఆఫీస్ బైట్స్ ఫాలో అవ్వండి. |

[YouTube title, description, tags, cover and pin](https://github.com/bsanjaykmr-cpu/boxoffice-bytes/blob/main/daily/2026-12-17/youtube-metadata.md)

## Reporting references

- [BookMyShow · 17 December Avengers listings in Hyderabad](https://in.bookmyshow.com/movies/hyderabad/avengers-doomsday/buytickets/ET00439706/20261217)
- [BookMyShow · Hyderabad Telugu shows on 17 December](https://in.bookmyshow.com/movies/hyderabad/avengers-doomsday-ms-infinity-vision-2dtelugu/buytickets/ET00526371/20261217)
- [Disney Movies · Marvel publicity gallery and U.S. date](https://movies.disney.com/avengers-doomsday)
- [Sacnilk · 17 December show-date row at 5 PM IST on 16 December](https://www.sacnilk.com/livetracker/Avengers_Doomsday_2026_Advance-Booking-Live)
- [Sacnilk · rolling dashboard, 7 PM cross-check](https://www.sacnilk.com/big-release/Avengers_Doomsday_2026)
- [NDTV Profit · 19:34 IST report on 16 December](https://www.ndtvprofit.com/entertainment/cinema-hollywood-movie-avengers-doomsday-opening-day-1-box-office-collection-estimate-india-advance-booking-pre-release-ticket-sales-thursday-earnings-12473489)
- [Warner Bros. India · Dune India cinema and IMAX date](https://www.youtube.com/watch?v=okkQl4_nkRs)
- [BookMyShow · Dune Hyderabad theatrical listing](https://in.bookmyshow.com/movies/hyderabad/dune-part-three/ET00491771)
- [JioStar and Prime Focus Studios · 17 December extended-edition TVoD](https://www.jiostar.com/news/jiohotstar-and-prime-focus-studios-come-together-to-bring-indias-generational-cinematic-phenomenon-namit-malhotras-ramayana-to-every-indian-home-on-17th-december/)
- [World of Ramayana vanvaas artwork via Times of India](https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/ramayana-new-posters-ranbir-kapoor-sai-pallavi-and-ravie-dubeys-vanvaas-looks-unveiled-yash-impresses-as-ravana-netizens-say-first-day-400-crore-confirm/articleshow/134513633.cms)
- [Netflix · Chor Nikal Ke Bhaga 2 release announcement](https://about.netflix.com/en/news/a-priceless-crown-a-cruise-and-a-crew-you-cant-trust-netflix-unveils-the-trailer-for-chor-nikal-ke-bhaga-2)
- [Netflix India · official Chor trailer and cover still](https://www.youtube.com/watch?v=GdQmEBFxuJg)
- [Netflix · Chiranjeevi’s Megaverse press announcement](https://about.netflix.com/en/news/trailer-out-now-netflix-brings-the-world-closer-to-telugu-cinema-with-chiranjeevis-megaverse-premiering-december-18)
- [Netflix India · official Megaverse announcement cover still](https://www.youtube.com/watch?v=fuJgLsOiUPw)
- [Sacnilk · India OTT week of 14–20 December](https://www.sacnilk.com/news/new-ott-releases-this-week-december-14-to-20-2026-ramayana-chor-nikal-ke-bhaga-2-aakasamlo-oka-tara-and-more)

## Exact scene JSON

```json
{
  "edition": "evening-v1",
  "publishDate": "2026-12-17",
  "publishWindowIST": "18:00–20:00",
  "suggestedTimeIST": "19:00",
  "platformScheduleVerified": false,
  "reportingCutoffIST": "2026-12-16T21:25:00+05:30",
  "advanceSnapshotIST": "2026-12-16T17:00:00+05:30",
  "styleReference": "https://www.youtube.com/shorts/4S1VwzJrs70",
  "format": {
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "video": "H.264",
    "audio": "AAC"
  },
  "durationFrames": 1510,
  "narrationRepoPath": "daily/2026-12-17/assets/audio/releases-vagmin-v1.mp3",
  "narrationUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/audio/releases-vagmin-v1.mp3",
  "posterManifestRepoPath": "daily/2026-12-17/prompts/poster-manifest.json",
  "captionRepoPath": "daily/2026-12-17/captions-en.srt",
  "coverUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/cover.jpg",
  "supportingBackgroundUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/cinema-plate.jpg",
  "scenes": [
    {
      "id": "hook",
      "startFrame": 0,
      "endFrameExclusive": 181,
      "posterId": "doom",
      "backgroundRepoPath": "daily/2026-12-17/assets/posters/doom.jpg",
      "overlayRepoPath": "daily/2026-12-17/assets/hook.png",
      "overlayUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/hook.png",
      "label": "YOUR WEEKEND",
      "heroText": "THEATRE + OTT",
      "metric": "17–18 DEC 2026 · INDIA",
      "qualifier": "RELEASE GUIDE",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": null,
      "narrationTelugu": "ఈ వీకెండ్ థియేటర్‌లో ఏ మూవీ చూడాలి? ఇంట్లో ఏది స్ట్రీమ్ చేయాలి? ఇదిగో రిలీజ్ గైడ్.",
      "motion": "Full bleed cut on voice beat, 104–109% push, separate label and hero reveals."
    },
    {
      "id": "avengers",
      "startFrame": 181,
      "endFrameExclusive": 365,
      "posterId": "doom",
      "backgroundRepoPath": "daily/2026-12-17/assets/posters/doom.jpg",
      "overlayRepoPath": "daily/2026-12-17/assets/avengers.png",
      "overlayUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/avengers.png",
      "label": "AVENGERS",
      "heroText": "DOOMSDAY",
      "metric": "THU 17 DEC · INDIA CINEMAS",
      "qualifier": "TELUGU SHOWS LISTED IN HYDERABAD",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://in.bookmyshow.com/movies/hyderabad/avengers-doomsday/buytickets/ET00439706/20261217",
      "narrationTelugu": "అవెంజర్స్ డూమ్స్‌డే ఇండియా షోలు గురువారం పదిహేడు నుంచి. హైదరాబాద్‌లో తెలుగు షోలు కూడా లిస్టయ్యాయి.",
      "motion": "Full bleed cut on voice beat, 104–109% push, separate label and hero reveals."
    },
    {
      "id": "advance",
      "startFrame": 365,
      "endFrameExclusive": 672,
      "posterId": "doom",
      "backgroundRepoPath": "daily/2026-12-17/assets/posters/doom.jpg",
      "overlayRepoPath": "daily/2026-12-17/assets/advance.png",
      "overlayUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/advance.png",
      "label": "DOOMSDAY DAY ONE",
      "heroText": "₹104.71 CR",
      "metric": "INDIA ADVANCE GROSS · 17 DEC SHOWS",
      "qualifier": "PROVISIONAL · BLOCKED SEATS EXCLUDED",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://www.sacnilk.com/livetracker/Avengers_Doomsday_2026_Advance-Booking-Live",
      "narrationTelugu": "సాక్నిల్క్ బుధవారం సాయంత్రం ఐదు గంటల స్నాప్‌షాట్‌లో, ఫస్ట్ డే ఇండియా అడ్వాన్స్ గ్రాస్ దాదాపు నూట అయిదు కోట్లు. బ్లాక్ సీట్లు తీసేసిన అంచనా ఇది.",
      "motion": "Full bleed cut on voice beat, 104–109% push, separate label and hero reveals."
    },
    {
      "id": "dune",
      "startFrame": 672,
      "endFrameExclusive": 885,
      "posterId": "dune",
      "backgroundRepoPath": "daily/2026-12-17/assets/posters/dune-alt.jpg",
      "overlayRepoPath": "daily/2026-12-17/assets/dune.png",
      "overlayUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/dune.png",
      "label": "DUNE",
      "heroText": "PART THREE",
      "metric": "FRI 18 DEC · INDIA CINEMAS",
      "qualifier": "IMAX FORMATS AT SELECT VENUES",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://www.youtube.com/watch?v=okkQl4_nkRs",
      "narrationTelugu": "డ్యూన్ పార్ట్ త్రీ శుక్రవారం పద్దెనిమిదిన ఇండియా థియేటర్లలో. ఐమ్యాక్స్ షో కోసం మీ సిటీ లిస్టింగ్ చూడండి.",
      "motion": "Full bleed cut on voice beat, 104–109% push, separate label and hero reveals."
    },
    {
      "id": "ramayana",
      "startFrame": 885,
      "endFrameExclusive": 1124,
      "posterId": "rama",
      "backgroundRepoPath": "daily/2026-12-17/assets/posters/ramayana.jpg",
      "overlayRepoPath": "daily/2026-12-17/assets/ramayana.png",
      "overlayUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/ramayana.png",
      "label": "RAMAYANA",
      "heroText": "EXTENDED CUT",
      "metric": "THU 17 DEC · JIOHOTSTAR",
      "qualifier": "TELUGU · PAID RENTAL",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://www.jiostar.com/news/jiohotstar-and-prime-focus-studios-come-together-to-bring-indias-generational-cinematic-phenomenon-namit-malhotras-ramayana-to-every-indian-home-on-17th-december/",
      "narrationTelugu": "ఓటీటీలో గురువారం, రామాయణ పార్ట్ వన్ ఎక్స్‌టెండెడ్ కట్ జియోహాట్‌స్టార్‌లో తెలుగు పే పర్ వ్యూ రెంటల్‌గా వస్తోంది.",
      "motion": "Full bleed cut on voice beat, 104–109% push, separate label and hero reveals."
    },
    {
      "id": "chor",
      "startFrame": 1124,
      "endFrameExclusive": 1231,
      "posterId": "chor",
      "backgroundRepoPath": "daily/2026-12-17/assets/posters/chor.jpg",
      "overlayRepoPath": "daily/2026-12-17/assets/chor.png",
      "overlayUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/chor.png",
      "label": "CHOR NIKAL KE",
      "heroText": "BHAGA 2",
      "metric": "THU 17 DEC · NETFLIX",
      "qualifier": "HINDI HEIST THRILLER",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://about.netflix.com/en/news/a-priceless-crown-a-cruise-and-a-crew-you-cant-trust-netflix-unveils-the-trailer-for-chor-nikal-ke-bhaga-2",
      "narrationTelugu": "అదే రోజు నెట్‌ఫ్లిక్స్‌లో చోర్ నికల్ కే భాగ తూ.",
      "motion": "Full bleed cut on voice beat, 104–109% push, separate label and hero reveals."
    },
    {
      "id": "megaverse",
      "startFrame": 1231,
      "endFrameExclusive": 1377,
      "posterId": "mega",
      "backgroundRepoPath": "daily/2026-12-17/assets/posters/megaverse.jpg",
      "overlayRepoPath": "daily/2026-12-17/assets/megaverse.png",
      "overlayUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/megaverse.png",
      "label": "CHIRANJEEVI’S",
      "heroText": "MEGAVERSE",
      "metric": "FRI 18 DEC · NETFLIX",
      "qualifier": "TELUGU TALK SHOW",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": "https://about.netflix.com/en/news/trailer-out-now-netflix-brings-the-world-closer-to-telugu-cinema-with-chiranjeevis-megaverse-premiering-december-18",
      "narrationTelugu": "శుక్రవారం చిరంజీవి మెగావర్స్ టాక్ షో కూడా నెట్‌ఫ్లిక్స్‌లోనే.",
      "motion": "Full bleed cut on voice beat, 104–109% push, separate label and hero reveals."
    },
    {
      "id": "cta",
      "startFrame": 1377,
      "endFrameExclusive": 1510,
      "posterId": null,
      "backgroundRepoPath": "daily/2026-12-17/assets/cinema-plate.jpg",
      "overlayRepoPath": "daily/2026-12-17/assets/cta.png",
      "overlayUrl": "https://raw.githubusercontent.com/bsanjaykmr-cpu/boxoffice-bytes/main/daily/2026-12-17/assets/cta.png",
      "label": "YOUR PICK?",
      "heroText": "TELL US BELOW",
      "metric": "THEATRE OR STREAMING",
      "qualifier": "BOX OFFICE BYTES",
      "labelIn": 1,
      "amountIn": 8,
      "sourceUrl": null,
      "narrationTelugu": "మీ పిక్ ఏది? కామెంట్ చేయండి. బాక్స్ ఆఫీస్ బైట్స్ ఫాలో అవ్వండి.",
      "motion": "Full bleed cut on voice beat, 104–109% push, separate label and hero reveals."
    }
  ]
}
```
