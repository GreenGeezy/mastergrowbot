import type { GrowGuide } from './growGuides';

const SLUG = 'trichomes-vs-mold-cannabis';
const IOS = `https://apps.apple.com/us/app/mastergrowbot-ai-grow-cannabis/id6752221060?utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;
const ANDROID = `https://play.google.com/store/apps/details?id=com.mastergrowbot.app&utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;

const table = (head: string[], rows: string[][]) =>
  `<div class="overflow-x-auto my-4"><table class="w-full border-collapse border border-white/20 rounded-lg"><thead><tr>${head
    .map((h) => `<th class="border border-white/20 px-3 py-2 text-left text-landing-green text-sm font-semibold">${h}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td class="border border-white/20 px-3 py-2 text-white/70 text-sm">${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
const p = (html: string) => `<p class="text-base text-white/65 leading-relaxed font-sans mb-3">${html}</p>`;
const a = (href: string, text: string) => `<a href="${href}" class="text-landing-green hover:underline">${text}</a>`;

export const trichomesVsMoldCannabisGuide: GrowGuide = {
  slug: SLUG,
  title: 'Trichomes vs Mold on Cannabis: How to Tell Them Apart',
  h1: 'Trichomes vs Mold on Cannabis: How to Tell Resin Glands From Bud Rot and Mildew',
  shortDescription:
    'Separate trichomes vs mold on cannabis buds in 30 seconds by inspecting stalked resin heads under 10x to 60x zoom, tangled fungal threads, powdery spots, and musty odors.',
  metaTitle: 'Trichomes vs Mold on Cannabis | MasterGrowbot AI',
  metaDescription:
    'Trichomes vs mold on cannabis buds? Check gland shape, webbing, color, and odor fast. Scan suspicious buds free with MasterGrowbot AI.',
  publishedDate: '2026-12-06T00:00:00Z',
  modifiedDate: '2026-12-06T00:00:00Z',
  intro: `Healthy cannabis trichomes look like tiny clear, cloudy, or amber mushroom stalks topped with uniform round spheres under 10x to 60x magnification, whereas mold grows as tangled hair-like threads, gray fuzz, or flat dusty patches that spread unevenly across leaves and bracts. MasterGrowbot AI helps home growers screen suspicious white spots, dull gray colas, and late-flower surface changes from 1 clear white-light photo before spores spread across an entire tent.

Best for: indoor and outdoor growers in late flower or drying who see white frost or gray patches and need a quick triage check. Snap a sharp close-up in neutral white light with [MasterGrowbot AI](${IOS}) on [iPhone](${IOS}) or [Android](${ANDROID}). Our proprietary cannabis cultivation AI flags visual warning patterns and pairs them with humidity and airflow checks. Eligible new Pro subscribers can try 3 days free. You can also check leaf and bud discoloration right now in our free browser [cannabis symptom checker](/cannabis-symptom-checker).`,
  sections: [
    {
      heading: '30-Second Visual Table: Trichomes vs Powdery Mildew vs Bud Rot',
      bodyHtml:
        p('Inspect suspicious flowers under neutral white light instead of purple or yellow grow LEDs, which hide gray fuzz and beige necrosis. Compare structure, spread pattern, texture, and smell across all three columns before touching or trimming the bud.') +
        table(
          ['Inspection Clue', 'Healthy Cannabis Trichomes', 'Powdery Mildew (PM)', 'Bud Rot (Botrytis cinerea)'],
          [
            ['Shape at 10x to 60x zoom', 'Uniform upright stalks with shiny round spheres', 'Flat web of branching filaments and dusty chains', 'Tangled gray, white, or brownish cobweb threads'],
            ['Color under white light', 'Crystal clear, milky white, or golden amber', 'Chalky bright white or dull flour-gray dust', 'Dull gray, tan, olive-brown, or dark mushy brown'],
            ['Surface location', 'Concentrated evenly on calyxes and sugar leaves', 'Starts on fan leaves and spreads onto petioles and buds', 'Starts inside dense wet colas near the main stem'],
            ['Texture when gently tapped', 'Slightly sticky and springy; stays attached to plant', 'Smears or wipes into a chalky streak; dry powder puffs off', 'Soft, wet, mushy, or crumbles apart with zero snap'],
            ['Smell when broken open', 'Fresh citrus, pine, diesel, floral, or earthy terpenes', 'Faint damp basement or stale mushroom scent', 'Sharp ammonia, wet hay, vinegar, or rotting compost'],
            ['Immediate action', 'Continue normal ripen and harvest window checks', 'Isolate affected leaves and verify tent humidity and airflow', 'Remove contaminated colas carefully; never smoke or extract'],
          ],
        ) +
        p(`If you see chalky patches mainly on upper fan leaves rather than deep inside colas, check our ${a('/grow-guides/powdery-mildew-cannabis-treatment', 'powdery mildew cannabis treatment guide')}. If buds feel soft near the main stem, go straight to our ${a('/grow-guides/cannabis-botrytis-bud-rot', 'cannabis bud rot guide')} and log close-up photos in ${a(IOS, 'MasterGrowbot AI on iPhone')} or ${a(ANDROID, 'MasterGrowbot AI on Android')}.`),
    },
    {
      heading: 'Four Structural Checks That Separate Resin Glands From Fungal Webs',
      bodyHtml:
        `<figure class="my-5 overflow-hidden rounded-2xl border border-white/10"><img src="/images/grow/cannabis-trichomes-macro.webp" alt="Macro view of healthy capitate-stalked cannabis trichomes with clear and cloudy round resin heads on a flower bract" width="1448" height="1086" loading="lazy" decoding="async" class="w-full h-auto" /><figcaption class="px-4 py-3 text-sm text-white/55 font-sans">Healthy capitate-stalked trichomes stand upright with distinct spherical heads, unlike flat powdery mildew or tangled botrytis hyphae.</figcaption></figure>` +
        p('Macro phone cameras and affordable loupes make structural inspection reliable when you know what geometry to look for:') +
        `<ul class="list-disc pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Individual heads vs crisscrossing fibers:</strong> Capitate-stalked trichomes stand separately like tiny glass pins, even in ultra-frosty cultivars. Mold hyphae criss-cross over bracts and overlap one another like spun cotton or spider silk.</li>
          <li><strong>Light reflection vs matte dullness:</strong> Healthy resin glands refract white light and sparkle sharply at the tip of each head. Mold looks flat, matte, chalky, or fuzzy because fungal filaments scatter light rather than focusing it.</li>
          <li><strong>Symmetrical growth vs random blotches:</strong> Frost develops evenly across sun-exposed bracts and sugar leaf edges. Powdery mildew lands in circular islands on leaf blades first, while botrytis creates localized discolored patches where one sugar leaf suddenly turns yellow or brown and pulls free with zero resistance.</li>
          <li><strong>The gentle shake test over dark paper:</strong> Tap a dry sugar leaf over a sheet of black paper under bright light. Trichomes drop only a few heavy, sticky crystals when handled roughly, whereas dry powdery mildew releases a fine cloud of drifting dust that floats upward before settling.</li>
        </ul>` +
        p(`Before assuming late-flower yellowing on a single sugar leaf is normal fade, compare whole-bud color with our ${a('/grow-guides/cannabis-harvest-timing-trichomes', 'cannabis harvest timing trichome guide')} and rule out root moisture stress with our ${a('/grow-guides/overwatered-vs-underwatered-cannabis', 'overwatered vs underwatered cannabis guide')}.`),
    },
    {
      heading: 'Trichomes vs Mold During Drying, Curing, and Post-Harvest Storage',
      body: `Many growers keep plants clean through week nine of flower and lose buds during the first 10 days of drying or the first month in jars. Cold, stagnant drying closets and jars sealed above 65 percent relative humidity let surviving spores multiply inside dense flowers where outer trichomes still look sparkly.

Check dried or curing buds with these four rules:
1. Crack one dense nug open under bright light:
Healthy cured buds show shiny amber and cloudy glands both outside and around the inner stem, with crisp snap on small stems. Mold inside a cured bud shows gray cobweb filaments clinging to the inner stem, pale brown mushy tissue, or white fuzz packed between tightly compressed calyxes.

2. Watch jar hygrometers during the first 14 days:
If a sealed curing jar climbs above 65 percent RH overnight, open the lid immediately and spread the buds out on clean screen mesh for two to six hours until jar moisture stabilizes near 58 to 62 percent RH.

3. Use the smell and texture check together:
Freshly cured resin smells sweet, gassy, piney, or spicy, even if a cultivar has earthy terpenes. Contaminated jars smell like damp socks, cat urine, ammonia, or cellar dust, and affected buds feel spongy instead of springy.

4. Discard moldy buds instead of turning them into edibles:
Never try to wash, bake, decarboxylate, or extract moldy flower into butter or oil. Heat kills live fungal cells, not heat-stable mycotoxins or allergenic spore fragments. Only use clean, lab-safe, uncontaminated trim and flower when following our [after cannabis harvest edibles guide](/grow-guides/what-to-do-after-cannabis-harvest-edibles-guide).`,
    },
    {
      heading: 'Tool Fit Criteria and Honest Limits: Phone AI vs Loupe vs Lab Testing',
      bodyHtml:
        p('Choosing the right inspection method prevents false confidence when dense colas are at risk. Use the fit criteria below to match each tool to what it actually detects:') +
        table(
          ['Inspection Method', 'Best For', 'Cost / Setup', 'Honest Limits'],
          [
            ['MasterGrowbot AI + phone macro photo', 'Fast triage of surface white spots, leaf blotches, dead sugar leaves, and tent climate context', 'Free download on iOS/Android; Eligible new Pro subscribers can try 3 days free', 'Cannot see inside sealed colas without gently parting bracts; cannot replace lab mycotoxin screening'],
            ['30x to 60x jeweler loupe or clip lens', 'Verifying round trichome heads vs tangled hyphae at close range', '$10 to $35 physical lens; zero software setup', 'Narrow field of view; shaky hands blur edges unless buds are steady'],
            ['USB digital microscope (100x+)', 'High-contrast surface verification on trimmed sample bracts', '$30 to $60 plugged into phone or laptop', 'Requires clipping a small sample or mounting on a stand; slow for inspecting 20 colas'],
            ['Physical bud-crack + RH/airflow audit', 'Catching hidden stem botrytis inside fat top colas and fixing root-cause humidity', '$0 physical check + calibrated hygrometer', 'Slightly opens dense colas; does not detect microscopic spore counts'],
          ],
        ) +
        p(`Best for most home growers: combine a quick phone macro scan in ${a(IOS, 'MasterGrowbot AI on iPhone')} or ${a(ANDROID, 'MasterGrowbot AI on Android')} with a $15 60x loupe and calibrated tent hygrometers. Honest limits matter here: no phone app or camera can inspect the hidden interior of a closed cola unless you gently part the bracts in white light, and visual inspection alone never certifies commercial potency or lab spore safety.`),
    },
    {
      heading: 'Environmental Fixes That Stop Mold Before Harvest Week',
      bodyHtml:
        p('Mold spores exist in almost every indoor and outdoor air stream, so prevention depends on eliminating pockets of stagnant, humid microclimate around thick flowers:') +
        `<ul class="list-disc pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Target late-flower VPD and RH:</strong> Keep flowering relative humidity between 40 and 50 percent during the final three weeks so dew never condenses inside dense colas when lights switch off. Dial in exact leaf-temperature targets with our free ${a('/vpd-calculator', 'VPD calculator')} and read our ${a('/grow-guides/cannabis-humidity-guide', 'cannabis humidity guide')}.</li>
          <li><strong>Track temperature drops at lights-out:</strong> A 15 F drop when LEDs turn off can push canopy humidity above 75 percent inside tight foliage for hours every night. Use an inline exhaust fan plus gentle oscillating fans under and over the canopy, and review our ${a('/grow-guides/cannabis-air-quality-monitor-guide', 'cannabis air quality monitor guide')} to monitor particulates and air exchange.</li>
          <li><strong>Time final waterings and pre-harvest checks cleanly:</strong> Avoid heavy late-night soakings right before chop day, and review our ${a('/grow-guides/cannabis-flushing-guide', 'cannabis flushing guide')} so root-zone moisture stays balanced without spiking tent humidity.</li>
          <li><strong>Inspect dead sugar leaves immediately:</strong> Any isolated dry or yellow sugar leaf sticking out of an otherwise green cola should be gently tugged. If it slips out effortlessly with brown mush at the base, check the surrounding calyxes right away.</li>
        </ul>` +
        p(`Need a step-by-step look at every visual stress cue before harvest? Open our free ${a('/cannabis-symptom-checker', 'cannabis symptom checker')}, browse the full ${a('/grow-guides', 'cannabis grow guides hub')}, or return to the ${a('/', 'MasterGrowbot AI homepage')} to download the app. Eligible new Pro subscribers can try 3 days free.`),
    },
  ],
  faqs: [
    {
      question: 'How can I tell trichomes from white powdery mildew on cannabis buds?',
      answer:
        'Look at the spot under 10x to 60x zoom in neutral white light. Healthy trichomes stand up as separate mushroom-shaped stalks with round shiny spheres at the tips, while powdery mildew looks like flat chalky dust or branching web threads that smear when touched.',
    },
    {
      question: 'What does early bud rot look like compared to normal trichomes?',
      answer:
        'Early bud rot starts inside dense colas as dull gray, tan, or brown fuzzy cobwebs accompanied by a single yellowing or wilting sugar leaf that pulls out easily. Healthy trichomes stay crystal clear, milky, or amber on firm green calyxes without mushy tissue or a musty ammonia odor.',
    },
    {
      question: 'Can you make edibles from moldy cannabis buds?',
      answer:
        'No. Baking, boiling, or decarboxylating moldy cannabis does not remove heat-stable mycotoxins or dead spore fragments. Discard contaminated buds safely and use only clean, mold-free flower or trim for infusions.',
    },
    {
      question: 'Can a phone camera or app detect mold inside a thick cannabis cola?',
      answer:
        'A phone camera and MasterGrowbot AI can help spot surface powdery mildew, suspicious leaf spots, and outer discoloration from clear white-light photos, but no camera can see inside an unopened cola. Gently part thick colas in bright white light and pair photos with a 30x to 60x loupe.',
    },
    {
      question: 'What humidity level prevents mold during late flower and drying?',
      answer:
        'Keep late-flower tent humidity around 40 to 50 percent with steady indirect airflow, and dry harvested branches near 55 to 60 percent RH at 60 to 65 F. During jar curing, keep sealed jars between 58 and 62 percent RH.',
    },
  ],
  relatedSlugs: [
    'cannabis-botrytis-bud-rot',
    'powdery-mildew-cannabis-treatment',
    'cannabis-harvest-timing-trichomes',
    'best-cannabis-trichome-camera-lens-options-harvest-timing',
    'cannabis-air-quality-monitor-guide',
    'what-to-do-after-cannabis-harvest-edibles-guide',
  ],
};
