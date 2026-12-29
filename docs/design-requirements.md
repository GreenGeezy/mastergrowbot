# Permanent design requirements — confirmed November 8, 2026

- Preserve ALL existing reviews, ratings and customer quotes. Do not remove, hide or replace them during design work.
- Homepage hero must retain HeroProductDemo, original yellowing-leaf video, and original phone-camera photograph at /images/premium/walkthrough-capture.webp.
- New homepage grower imagery is a background, not another foreground hero card. Place additional photography farther down the page.
- GrowTech gets a clean cinematic grower/light video and GIF, without caption text over the image. Keep playback controls accessible and disclose generated imagery in gallery information.
- Only implement changes with medium/high confidence of helping comprehension, trust, conversion or profit; do not claim measured gains without data.
- Preserve app-first homepage placement: light and Amazon IPM book only near bottom after final app CTA.
- Lead headlines and supporting copy with the grower's benefit. Put technical specifications in product details. Do not invent yield or performance guarantees.
- Hero starts with grower POV photo capture, then symptoms, then custom report/help. Preserve the complete narrated v7 video; never substitute a yellow-leaf-only starting state.
- Keep hero opening text and controls above the fold at standard mobile/desktop viewports. New background face must remain unobstructed; latest background asset is app-background-v3.
- Mobile motion uses a separately cropped portrait video matching the poster, so switching from poster to playback does not move the face beneath copy.

## 3D and motion (December 29, 2026)

- One 3D cannabis plant is used across the site and always does a job: it grows and is scanned above the homepage download buttons, shows the chosen symptoms in the symptom checker, and matches the current week in the grow calendar. GrowTech has a 3D cutaway of the tent kit. Do not add 3D that is only decoration.
- Code lives in `src/components/three-d/` (plain WebGL, no 3D library). Scenes load only when near the screen, draw only while visible, lower their resolution on slow devices, and fall back to the still images in `public/images/3d/`.
- The kit scene must match the real package: 32W light in the 2×2, 100W light and speed controller in the 4×4. Plants are for scale and the "not included" line stays.
- Outfit is the site typeface because it matches the app. It is self-hosted at `public/fonts/`. Guide body text uses the reader's system font.
- Shared finish (type, header, card light, scroll motion) is in `src/site-polish.css`. Everything respects reduced motion.
