# Anti Gravity | Box Office Bytes motion edit | 13 December 2026

Create a polished YouTube Short using the reporting and media in the [Sunday GitHub folder](https://github.com/bsanjaykmr-cpu/boxoffice-bytes/tree/main/daily/2026-12-13). Render 1080 × 1920, 30 fps, 1,590 frames, H.264 video and AAC audio. Use the existing Indian-English narration, or read [the script](../script.md) verbatim. Align [English captions](../captions-en.srt) to narration. Keep the [YouTube metadata](../youtube-metadata.md), [research](../content-info.md) and [sources](../references.md) attached to the production.

## Timeline

| Time | Artwork | Motion and data |
| --- | --- | --- |
| 0:00–0:09 | [Ramayana cinema reel and carved bow](../motion-assets/plate-0.jpg) | Start on the headline and reveal ₹1,930 Cr within the first half-second. Use a restrained camera drift. Keep “Worldwide gross estimate” visible. |
| 0:09–0:18 | [Dangal-inspired wrestling arena](../motion-assets/plate-1.jpg) | If Three.js is available, position foreground sand, ropes and background on separate planes for a shallow camera move. Reveal “The benchmark” with an SVG line. Use no comparative bar or gap number. |
| 0:18–0:25.87 | [Cinema ticket window](../motion-assets/plate-2.jpg) | Use SVG accent paths to underline ₹4.83 Cr. Keep “India advance gross” and “12 Dec, 8 AM IST” on the same frame. |
| 0:25.87–0:31 | [Cinema ticket window](../motion-assets/plate-2.jpg) | Change the crop and direction for Maatrubhumi. Reveal ₹0.90 Cr and “India net, 11 Dec, Day 8”. Keep it distinct from the bookings metric in the prior shot. |
| 0:31–0:40 | [Vrushakarma-inspired stone doorway](../motion-assets/plate-3.jpg) | Use low-opacity foreground mist and a short push-in. Keep ₹41.75 Cr, “Cumulative India net”, and Day 8 legible. |
| 0:40–0:53 | [Original gold trophy](../motion-assets/plate-4.jpg) | If Three.js is available, use it for a restrained light sweep or shallow trophy parallax. End with “Can it catch Dangal?” and keep the award organizer legible. |

## Implementation

- **Remotion** is the timeline and layout engine when installed. Use a single 30 fps composition and sequences at frames 0, 270, 540, 776, 930 and 1200. Keep audio locked to the start. Ease the movement and keep headlines steady once they settle.
- **SVG** is for crisp rules, underlines, line reveals, and small accents. Use [motion-accent.svg](../motion-assets/motion-accent.svg) as a starting point and keep text as native type. Use no bar lengths to imply unverified relationships.
- **Three.js** is optional for the Dangal and award shots. Work from the supplied photographic plates and shallow layered planes. Preserve recognizable materials, natural lighting and camera perspective. Keep numerals, captions and film names in the 2D foreground.
- **Pillow and FFmpeg** are the fallback when npm packages are unavailable. Produce separate art plates and text layers, animate each background with zoom and pan, and composite the data overlay and captions. Use FFmpeg to encode and FFprobe to verify the export.
- Keep movement subtle, with grade differences between stories. Use no actor lookalikes, recreated official posters, simulated chart rankings, flashing graphics or unrelated visual effects.
- Hold all critical text inside the Shorts safe area. Preview at phone size and check that captions clear the artwork labels and interface controls. Check the launch frame, the booking-to-net transition, the award label, and the complete narration before export.

## Deliver

Export `box-office-bytes-2026-12-13-motion-short.mp4`, the English SRT, and the [Shorts cover](../assets/thumbnail.jpg). Use the [upload title, description, hashtags, tags and pinned comment](../youtube-metadata.md) exactly as supplied.