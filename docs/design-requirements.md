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

### Hero motion
- The homepage hero is one photo (`/images/cinematic-v2/app-background-v3.webp`) that `photoScene.ts` turns into a 20 second loop: healthy plants, a calcium and magnesium deficiency spreads, the app scans it, names it, gives the first steps, and the plants recover fuller and greener. The still image paints first. Times live in `heroStory.ts`; the live photo, the fallback video and the app card all follow them.
- The grower is a separate layer who breathes, blinks, leans in, nods and straightens up. Keep the movement small and natural, and never cover the face with the card.
- `-motion.webp` is a mask (red: sway, green: depth, blue: lamp light). `-layers.webp` holds the tent behind the grower, the grower's outline and the sick plants. Both are drawn for this exact photo; replace them whenever it changes. The phone image is a crop of the same photo (`CROPS` in `CinematicScene.tsx`).
- Card wording and the 55 and 95 scores come from the real reports in `RealReports.tsx`. Keep the "Example" label, and do not add recovery times, yield or potency claims.
- Browsers without 3D play `/videos/cinematic-v2/app-background-v3*.webm`, recorded from the same loop. Record them again when the story changes. Never list phone-only `<source media>` files with a React `onError`: skipped sources report errors on computers, which removed the hero video there from November to December 2026.
- The edibles hero numbers (20 mg batch, 16 pieces, 1.25 mg each) match the app screenshot beside them. Change both together.
- Dated promotions must be removed or rewritten when they end. `tests/hero-motion.spec.ts` covers hero motion, headline clipping and the expired Kindle offer.
