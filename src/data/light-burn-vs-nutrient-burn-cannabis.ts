import type { GrowGuide } from './growGuides';

const SLUG = 'light-burn-vs-nutrient-burn-cannabis';
const IOS = `https://apps.apple.com/us/app/mastergrowbot-ai-grow-cannabis/id6752221060?pt=127859278&ct=guide_light_vs_nute_burn&mt=8&utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;
const ANDROID = `https://play.google.com/store/apps/details?id=com.mastergrowbot.app&utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;

const table = (head: string[], rows: string[][]) =>
  `<div class="overflow-x-auto my-4"><table class="w-full border-collapse border border-white/20 rounded-lg"><thead><tr>${head
    .map((h) => `<th class="border border-white/20 px-3 py-2 text-left text-landing-green text-sm font-semibold">${h}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td class="border border-white/20 px-3 py-2 text-white/70 text-sm">${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
const p = (html: string) => `<p class="text-base text-white/65 leading-relaxed font-sans mb-3">${html}</p>`;
const a = (href: string, text: string) => `<a href="${href}" class="text-landing-green hover:underline">${text}</a>`;

export const lightBurnVsNutrientBurnCannabisGuide: GrowGuide = {
  slug: SLUG,
  title: 'Light Burn vs Nutrient Burn on Cannabis: How to Tell Them Apart',
  h1: 'Light Burn vs Nutrient Burn on Cannabis: How to Tell Bleached Tops From Burnt Tips Fast',
  shortDescription:
    'Tell light burn vs nutrient burn on cannabis apart in 30 seconds by checking canopy height, leaf vein color, tip browning, and runoff EC before adjusting LEDs or flushing.',
  metaTitle: 'Light Burn vs Nutrient Burn Cannabis | MasterGrowbot AI',
  metaDescription:
    'Light burn vs nutrient burn on cannabis leaves? Check top canopy bleaching, yellow leaf margins, and crispy tips fast. Scan leaves with MasterGrowbot AI.',
  publishedDate: '2026-12-07T00:00:00Z',
  modifiedDate: '2026-12-07T00:00:00Z',
  intro: `Light burn on cannabis starts strictly on the upper leaves and buds closest to the grow light, fading leaf blades to pale yellow or bleached white while lower shaded growth stays dark green. Nutrient burn starts at the very tips of leaves across the entire plant, turning thin serrated tips crispy yellow or rust brown while the rest of the leaf often looks overly dark green. Guessing wrong makes the problem worse: flushing a light-burned plant starves healthy roots, while dimming LEDs on a nutrient-burned plant leaves excess salts scorching the canopy.

Best for: indoor LED and HID growers who spot yellow upper leaves, crispy tips, or tacoing blades and need a fast, accurate diagnosis before changing nutrients or lamp height. Take 1 clear white-light photo of both the top canopy and a lower branch with [MasterGrowbot AI](${IOS}) on [iPhone](${IOS}) or [Android](${ANDROID}). Our proprietary cannabis cultivation AI compares canopy location, tip necrosis, and leaf color patterns so you fix the real bottleneck first. Eligible new Pro subscribers can try 3 days free. You can also check daily light intensity right now in our free [grow light calculator](/grow-light-calculator) or screen leaf symptoms in our [cannabis symptom checker](/cannabis-symptom-checker).`,
  sections: [
    {
      heading: '30-Second Comparison Table: Light Burn vs Nutrient Burn vs Heat Stress',
      bodyHtml:
        p('Always inspect plants under neutral white light instead of blurple or amber grow fixtures so yellow bleaching and dark-green nitrogen toxicity show accurately. Compare location on the plant, leaf color, and tip pattern across all three columns:') +
        table(
          ['Visual Clue', 'Cannabis Light Burn', 'Cannabis Nutrient Burn', 'Canopy Heat Stress'],
          [
            ['Where it appears first', 'Strictly the tallest colas and fan leaves directly under the LED hotspot', 'Evenly across upper, middle, and lower leaves throughout the plant', 'Upper canopy and leaves nearest warm air pockets or reflectors'],
            ['Color of affected tissue', 'Pale lime yellow to papery white bleaching; veins often stay greener longer', 'Deep glossy green leaf blades with bright yellow or brown burnt tips', 'Dry yellow-brown edges with upward curled serrated margins'],
            ['Leaf tip pattern', 'Entire upper blade fades or bleaches; tips may crisp later if ignored', 'Sharp 1 to 5 mm burnt tips first, gradually creeping inward along edges', 'Edges curl upward like a taco or canoe before browning'],
            ['Lower shaded leaves', 'Healthy normal green because lower foliage receives less intensity', 'Shows the same tiny burnt tips as the upper canopy', 'Usually normal green unless the whole tent exceeds 88 F'],
            ['Leaf tug test', 'Affected yellow upper leaves stay firmly attached and resist gentle pulling', 'Burnt tips stay stiff and dry while full leaves remain attached until severe', 'Dry papery leaves curl tightly and feel brittle to the touch'],
            ['First fix to verify', 'Raise or dim the light and measure canopy PPFD and DLI', 'Check runoff EC/PPM and pH, then step down feed strength cleanly', 'Improve exhaust airflow, canopy fan movement, and VPD balance'],
          ],
        ) +
        p(`If your leaf edges are curling strongly upward or clawing downward alongside tip burn, cross-check our ${a('/grow-guides/cannabis-leaves-curling-up-or-down', 'cannabis leaves curling up or down guide')}. For broad yellowing starting on older bottom fan leaves instead of the top colas, inspect our ${a('/grow-guides/yellow-leaves-on-cannabis-causes-and-fixes', 'yellow leaves on cannabis guide')}.`),
    },
    {
      heading: 'Four Diagnostic Checks That Confirm the Cause in Under Two Minutes',
      bodyHtml:
        `<figure class="my-5 overflow-hidden rounded-2xl border border-white/10"><img src="/images/grow/flowering-cannabis-plant-led-tent.webp" alt="Indoor flowering cannabis canopy growing under a full-spectrum LED light inside a grow tent" width="1448" height="1086" loading="lazy" decoding="async" class="w-full h-auto" /><figcaption class="px-4 py-3 text-sm text-white/55 font-sans">Tracking LED hanging height, canopy PPFD, and runoff EC together prevents confusing upper-canopy light bleaching with root-zone nutrient burn.</figcaption></figure>` +
        p('When high-output LEDs and rich liquid fertilizers run in the same small tent, plants can show overlapping stress cues. Run these four quick checks in order before mixing a flush or moving equipment:') +
        `<ul class="list-disc pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>The canopy-height shadow test:</strong> Look straight down from above the fixture. If yellowing sits directly beneath the center diode bars while taller side branches near the tent walls stay lush green, light intensity is driving the stress.</li>
          <li><strong>The leaf-pull resistance check:</strong> Gently tug one yellow upper leaf. Nitrogen-deficient lower leaves pull away easily when spent, whereas light-burned upper leaves stay tough and firmly anchored to the stem.</li>
          <li><strong>The glossy dark-green blade check:</strong> Early nutrient burn almost always rides alongside overly dark, shiny green leaves and downward-hooked tips ("the claw"). Light burn pushes upper leaves paler, not darker.</li>
          <li><strong>The runoff EC and pH check:</strong> Measure input solution and 10 to 20 percent tray runoff. If runoff EC climbs well above your input feed strength (for example, 400 to 600+ ppm higher in coco or soil), accumulated root-zone salts are burning leaf tips. Review exact target ranges in our ${a('/grow-guides/cannabis-ph-guide', 'cannabis pH guide')} and ${a('/grow-guides/cannabis-nutrient-lockout', 'cannabis nutrient lockout guide')}.</li>
        </ul>` +
        p(`Want a quick second opinion before changing your feed schedule? Log a top-canopy photo and a mid-canopy leaf photo in ${a(IOS, 'MasterGrowbot AI on iPhone')} or ${a(ANDROID, 'MasterGrowbot AI on Android')} to compare both patterns side by side. Eligible new Pro subscribers can try 3 days free.`),
    },
    {
      heading: 'How to Fix Cannabis Light Burn Without Stalling Flower Growth',
      bodyHtml:
        p('Modern full-spectrum bar LEDs run cooler to the touch than older lamps, which fools many indoor growers into hanging fixtures far too close during stretch week. Your hand can feel comfortable at the canopy while photon intensity still overwhelms leaf chlorophyll.') +
        `<ol class="list-decimal pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Calculate your real DLI right now:</strong> Photoperiod veg plants, flowering plants, and autoflowers under 18 to 20 hours of light hit their daily light integral ceiling much faster than most schedules assume. Plug your PPFD and light hours into our free ${a('/grow-light-calculator', 'grow light calculator')} to verify safe daily targets.</li>
          <li><strong>Raise the fixture or dim by 15 to 25 percent:</strong> Give stressed tops an extra 4 to 8 inches of headroom, or turn the dimmer down one notch for 5 to 7 days while monitoring new growth.</li>
          <li><strong>Check canopy VPD alongside light intensity:</strong> High light intensity combined with dry air forces leaves to transpire faster than roots can supply water, mimicking burn on upper edges. Verify leaf-temperature targets in our free ${a('/vpd-calculator', 'VPD calculator')}.</li>
          <li><strong>Leave bleached tissue alone unless it turns dead and papery:</strong> Bleached white bud tips and pale upper leaves will not turn green again, so judge recovery by watching whether newer growth stays healthy green over the next 7 to 10 days.</li>
        </ol>` +
        p(`If your tent runs short on vertical height during stretch, gentle early canopy leveling helps keep every cola at an even distance from the LEDs. See practical methods in our ${a('/grow-guides/cannabis-training-techniques', 'cannabis training techniques guide')} and lighting distance basics in our ${a('/grow-guides/cannabis-led-grow-lights', 'best LED grow lights for cannabis guide')}.`),
    },
    {
      heading: 'How to Fix Cannabis Nutrient Burn Cleanly',
      body: `Mild tip burn of 1 to 2 mm on mature plants is a gentle early warning that your feed is right at the plant's upper limit. You do not need an aggressive multi-gallon emergency flush for tiny painted tips, because over-flushing soil can trigger waterlogging and root stress.

Use a measured three-step recovery instead:
1. Check watering cadence and pot dry-back first:
Letting coco or soil swing bone dry concentrates fertilizer salts around fine root hairs, causing sudden tip burn even at moderate feed strengths. Make sure your watering rhythm is steady by checking our [overwatered vs underwatered cannabis guide](/grow-guides/overwatered-vs-underwatered-cannabis).

2. Step down nutrient strength by 20 to 30 percent:
Mix your next two to three feedings at 70 to 80 percent of the previous EC or PPM, verify pH for your medium, and water to 10 to 20 percent clean runoff in coco or inert mixes so excess mineral salts exit the pot.

3. Watch new leaf tips, not old scorched ones:
Already crispy brown leaf tips will never turn green again. Recovery is confirmed when brand-new upper shoots emerge clean green without fresh yellow tips spreading inward over the next week. If runoff EC is extremely elevated and whole leaf margins are browning rapidly, follow our [cannabis nutrient lockout guide](/grow-guides/cannabis-nutrient-lockout) to reset the root zone safely.`,
    },
    {
      heading: 'Can a Plant Have Both Light Burn and Nutrient Burn at the Same Time?',
      bodyHtml:
        p('Yes, and this combination happens often in weeks three through six of flower right after stretch ends. As colas grow closer to the LEDs, intense light accelerates transpiration and pulls more concentrated nutrient solution up into the highest leaves. The result is pale bleached upper fan leaves paired with brown crispy tips across the middle canopy.') +
        p('When both signs appear together, fix light intensity and root-zone concentration in this exact order:') +
        `<ul class="list-disc pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Step 1:</strong> Dim or raise the LED back into your safe DLI range using our ${a('/grow-light-calculator', 'grow light calculator')}.</li>
          <li><strong>Step 2:</strong> Drop feed EC by 20 percent on the very next irrigation and verify pH and runoff numbers.</li>
          <li><strong>Step 3:</strong> Confirm tent temperature and humidity stay balanced using our ${a('/vpd-calculator', 'VPD calculator')} so leaf transpiration slows back to a steady pace.</li>
        </ul>` +
        p(`Ready to stop guessing every time a leaf changes color? Download ${a(IOS, 'MasterGrowbot AI on iPhone')} or ${a(ANDROID, 'MasterGrowbot AI on Android')} to scan leaf photos, log feed EC and LED heights in one grow journal, and catch problems days earlier. Eligible new Pro subscribers can try 3 days free. You can also screen visual symptoms right now in our free ${a('/cannabis-symptom-checker', 'cannabis symptom checker')}, explore all articles in our ${a('/grow-guides', 'cannabis grow guides hub')}, or return to the ${a('/', 'MasterGrowbot AI homepage')}.`),
    },
  ],
  faqs: [
    {
      question: 'How do you tell light burn from nutrient burn on cannabis leaves?',
      answer:
        'Check where the damage sits on the plant. Light burn hits only the upper leaves and colas closest to the grow light, fading blades pale yellow or bleached white while lower shaded foliage stays green. Nutrient burn starts at the very tips of leaves across the whole plant, turning thin tips crispy yellow or brown on otherwise dark-green leaves.',
    },
    {
      question: 'Will light-burned cannabis leaves turn green again?',
      answer:
        'No. Once chlorophyll bleaches pale yellow or white from excess light intensity, that damaged tissue does not regain its green color. Raise or dim the light and judge recovery by confirming that new upper growth stays healthy green without spreading.',
    },
    {
      question: 'Should I flush my cannabis plant for mild nutrient burn?',
      answer:
        'For mild tip burn limited to the first 1 to 2 mm of leaf tips, a full emergency flush is usually unnecessary and can overwater soil roots. Reduce feed strength by 20 to 30 percent, check runoff EC and pH, and confirm new tips stop burning.',
    },
    {
      question: 'Why do LED grow lights cause light burn even when the canopy feels cool?',
      answer:
        'Full-spectrum LEDs emit less radiant infrared heat than HPS bulbs, so the canopy can feel comfortable to your hand even when PPFD and Daily Light Integral (DLI) exceed what the plant can use without supplemental CO2. Measuring PPFD and DLI is far more reliable than the hand-heat test.',
    },
    {
      question: 'Can light burn happen during the vegetative stage too?',
      answer:
        'Yes. Seedlings, rooted clones, and young vegetative plants have much lower DLI tolerances than mid-flower plants. Running a flowering-strength LED too close or too bright during veg causes pale upper growth, upward tacoing edges, and stunted internodes.',
    },
  ],
  relatedSlugs: [
    'cannabis-leaves-curling-up-or-down',
    'yellow-leaves-on-cannabis-causes-and-fixes',
    'cannabis-nutrient-lockout',
    'cannabis-led-grow-lights',
    'cannabis-ph-guide',
  ],
};
