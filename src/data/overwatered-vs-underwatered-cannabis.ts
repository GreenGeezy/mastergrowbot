import type { GrowGuide } from './growGuides';

const SLUG = 'overwatered-vs-underwatered-cannabis';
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

export const overwateredVsUnderwateredCannabisGuide: GrowGuide = {
  slug: SLUG,
  title: 'Overwatered vs Underwatered Cannabis: How to Tell Them Apart',
  h1: 'Overwatered vs Underwatered Cannabis: How to Tell Drooping Leaves Apart and Fix Them Fast',
  shortDescription:
    'Separate overwatered vs underwatered cannabis in 30 seconds by checking pot weight, leaf firmness, stem posture, and dry-back speed before watering again.',
  metaTitle: 'Overwatered vs Underwatered Cannabis | MasterGrowbot AI',
  metaDescription:
    'Overwatered vs underwatered cannabis leaves? Check pot weight, leaf firmness, and stem posture fast. Scan your plant free with MasterGrowbot AI.',
  publishedDate: '2026-12-02T00:00:00Z',
  modifiedDate: '2026-12-02T00:00:00Z',
  intro: `Both overwatered and underwatered cannabis plants droop, which tricks thousands of indoor growers into watering a drowned root zone. You can tell them apart in under 30 seconds with two physical checks: lift the pot and touch a drooping fan leaf. Overwatered leaves feel firm, plump, and heavy while curling downward in a stiff arch from a heavy pot. Underwatered leaves feel thin, limp, and papery while hanging downward alongside sagging stems from a nearly weightless pot.

Want a fast second opinion before pouring another drop? Snap a clear side-angle and leaf photo in white light with [MasterGrowbot AI](${IOS}). Our proprietary cannabis cultivation AI compares leaf posture, turgor cues, and yellowing patterns against your grow stage and gives you an ordered check-in plan. Download free on [iPhone](${IOS}) or [Android](${ANDROID}). Eligible new Pro subscribers can try 3 days free. You can also compare visible leaf symptoms right now in our free browser [cannabis symptom checker](/cannabis-symptom-checker).`,
  sections: [
    {
      heading: '30-Second Comparison: Overwatered vs Underwatered Cannabis',
      bodyHtml:
        p('Check every row below before touching your watering can. Never rely on top-soil dryness alone, because a warm tent fan can crust the top half inch of soil while the bottom half of the container stays waterlogged.') +
        table(
          ['Sign to Inspect', 'Overwatered Cannabis', 'Underwatered Cannabis'],
          [
            ['Leaf texture when touched', 'Firm, thick, heavy, and swollen with water', 'Thin, soft, dry, and papery or limp'],
            ['Leaf and petiole posture', 'Blade arches downward into a stiff claw while leaf stems stay fairly rigid', 'Both leaf stems (petioles) and leaf blades sag limply downward together'],
            ['Pot lift test (weight)', 'Heavy or surprisingly dense hours or days after watering', 'Feather-light, almost like a bag of dry potting mix'],
            ['Soil 2 inches down', 'Cool, damp, compacted, or muddy against your finger', 'Dry, crumbly, and pulling slightly away from pot edges'],
            ['Leaf color changes', 'Lower leaves turn dull yellow and drop while still thick; tips may brown', 'Lower leaves turn pale, crisp up, and crackle at the edges'],
            ['Recovery speed after fix', '2 to 4 days of dry-back before roots re-oxygenate and leaves lift', '2 to 6 hours after a thorough, slow watering'],
          ],
        ) +
        p(`If your drooping leaves also show upward canoeing or sharp clawing at the tips only, review our ${a('/grow-guides/cannabis-leaves-curling-up-or-down', 'cannabis leaves curling guide')} and log side-by-side photos in ${a(IOS, 'MasterGrowbot AI on iPhone')} or ${a(ANDROID, 'MasterGrowbot AI on Android')} to track how fast posture rebounds.`),
    },
    {
      heading: 'How to Confirm Overwatering: Firm Clawing Leaves and Heavy Pots',
      bodyHtml:
        p('Cannabis roots absorb oxygen from tiny air pockets between soil or coco particles. When you water too frequently or use dense soil without enough perlite, standing moisture fills every air pore and starves the roots of oxygen. Roots cannot pump water or nutrients properly without oxygen, so the plant exhibits symptoms that mimic drought and nitrogen hunger at the exact same time.') +
        p('Look for these four unmistakable overwatering markers:') +
        `<ul class="list-disc pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>The downward arch with rigid leaf stems:</strong> Notice where the bend happens. On an overwatered plant, the petiole (the stem connecting the leaf to the branch) often holds firm or curves slightly while the heavy, water-engorged fingers curl downward like ram horns.</li>
          <li><strong>Pot stays heavy past day three:</strong> If you watered three or four days ago and lifting the pot still feels heavy, root uptake has stalled or pot drainage is blocked.</li>
          <li><strong>Algae, fungus gnats, or sour smell:</strong> Green algae on top of coco or soil, adult fungus gnats hovering around the base, or a musty swamp odor from the drain tray confirm excessive continuous moisture.</li>
          <li><strong>Lower yellowing that spreads despite feeding:</strong> Oxygen-starved roots lock out nitrogen and magnesium. Check our ${a('/grow-guides/yellow-leaves-on-cannabis-causes-and-fixes', 'yellow leaves causes guide')} before adding extra fertilizer to a wet pot.</li>
        </ul>` +
        p('Important distinction: overwatering is caused by watering too often, not by pouring too much water in a single session. A healthy 5-gallon fabric pot with proper drainage can take a full slow soak to 10 percent runoff as long as it dries back over the next two to four days. Watering half a cup every single morning keeps the root ball constantly wet and triggers root suffocation.'),
    },
    {
      heading: 'How to Confirm Underwatering: Limp Stems and Feather-Light Containers',
      body: `Underwatering happens when root uptake and leaf transpiration empty the pot faster than your watering schedule replaces moisture. In mid-to-late vegetative growth and peak flowering stretch, a fast-growing plant in a small container can drink an entire pot dry in 24 to 36 hours.

Check these four signs to verify underwatering:
- Both stems and leaves droop together: Without internal water pressure (turgor), petioles lose rigidity and hang close to the main stalk like wilted celery.
- Light pot weight and shrinking soil gap: When you pick up the container, it feels dramatically lighter than right after irrigation. In peat-based soil, dry medium often shrinks away from the plastic wall, leaving a quarter-inch gap around the rim.
- Rapid afternoon wilt before lights out: Plants often look perkier for the first two hours after lights turn on, then collapse into a soft wilt mid-afternoon as tent heat drives transpiration up.
- Fast bounce-back after watering: Unlike overwatering recovery, which takes days, a genuinely thirsty plant visibly lifts its leaves within two to four hours of receiving pH-balanced water.

One major mistake with bone-dry soil is pouring fast. Dry peat moss becomes hydrophobic, meaning water races straight down the gap along the pot wall into the saucer while the center root ball stays dusty dry. Water slowly in two or three passes spaced 15 minutes apart so the entire root zone rehydrates evenly.`,
    },
    {
      heading: 'Why Pot Size, Medium, and Tent VPD Change Your Watering Window',
      bodyHtml:
        `<figure class="my-5 overflow-hidden rounded-2xl border border-white/10"><img src="/images/grow/flowering-cannabis-plant-led-tent.webp" alt="Indoor flowering cannabis canopy under LED grow light with digital hygrometer showing tent temperature and humidity" width="1448" height="1086" loading="lazy" decoding="async" class="w-full h-auto" /><figcaption class="px-4 py-3 text-sm text-white/55 font-sans">Tracking canopy temperature and relative humidity helps you predict dry-back speed instead of guessing when pots need water.</figcaption></figure>` +
        p('Two growers running the exact same genetics can need completely different watering intervals based on container choice, growing medium, and Vapor Pressure Deficit (VPD). Never copy a calendar schedule from someone else without matching your environment:') +
        `<ul class="list-disc pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Seedlings in big pots (the #1 overwatering trap):</strong> A week-old seedling in a 5-gallon plastic pot has roots covering less than 5 percent of the soil. Soaking all five gallons leaves 95 percent of the medium wet for a week or more. Water in a small ring around the stem base until leaves reach the pot rim.</li>
          <li><strong>Soil vs coco coir:</strong> Living or peat-based soil needs a clear wet-to-dry cycle so air refills pore space between waterings. Buffered coco-perlite holds far more oxygen even when saturated, so coco plants usually prefer daily or every-other-day fertigation once roots fill the container, never bone-dry cycles that spike salt EC.</li>
          <li><strong>Fabric pots vs solid plastic pots:</strong> Fabric pots breathe through the sides and air-prune roots, drying 20 to 40 percent faster than solid plastic pots of the same gallon size.</li>
          <li><strong>High humidity and cool floors (slow dry-back):</strong> High relative humidity and cold tent temperatures slow leaf evaporation, keeping pots wet for days. Check your canopy climate in our free ${a('/vpd-calculator', 'VPD calculator')} and read our ${a('/grow-guides/cannabis-watering-schedule-guide', 'cannabis watering schedule guide')} to tune volume by pot size and growth stage.</li>
        </ul>`,
    },
    {
      heading: 'Droopy Look-Alikes That Are Neither Overwatering Nor Underwatering',
      body: `Before changing your watering frequency, rule out three conditions that make healthy plants droop even when soil moisture is right on target:

1. Lights-off sleep cycle:
Cannabis leaves naturally lower and relax 30 to 60 minutes before lights turn off and stay droopy during the dark period, then lift back up shortly after lights turn on. Always inspect plant posture two to six hours after lights come on rather than right before sleep.

2. Cold root zones:
Pots sitting directly on cold basement concrete or tile floors often chill roots below 60 F while canopy thermometers read 75 F. Cold roots physically slow water transport, causing persistent overwatered-looking droop and slow dry-back. Place a foam board, wooden slatted riser, or plant elevator under every pot.

3. Root rot or severe root-binding:
If a pot stays soggy, smells foul, or shows slimy brown roots in hydro, pathogens such as Pythium may have already damaged root hairs. Conversely, a root-bound plant in a tiny pot drinks itself dry twice a day and wilts even when watered every morning. Read our [cannabis root problems guide](/grow-guides/cannabis-root-problems) to inspect root health and step up container size cleanly.`,
    },
    {
      heading: 'Step-by-Step Recovery Plan: How to Fix Overwatered vs Underwatered Plants',
      bodyHtml:
        p('Follow the exact path below based on your pot-weight and leaf-texture check:') +
        p('<strong>If your plant is OVERWATERED:</strong>') +
        `<ol class="list-decimal pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Stop watering immediately:</strong> Wait until the top 1 to 2 inches of soil are dry and the pot feels noticeably light when lifted.</li>
          <li><strong>Empty drain saucers and raise the pot:</strong> Never let a pot sit in standing runoff. Set pots on risers or pot elevators so air circulates underneath drainage holes.</li>
          <li><strong>Boost gentle airflow and check VPD:</strong> Aim gentle indirect airflow across the tent and warm the room slightly into target veg or flower temperature so transpiration resumes, using our ${a('/vpd-calculator', 'VPD calculator')}.</li>
          <li><strong>Wait 48 to 72 hours before judging:</strong> Overwatered plants take longer to lift than thirsty ones. Snap a reference photo in ${a(IOS, 'MasterGrowbot AI on iPhone')} or ${a(ANDROID, 'MasterGrowbot AI on Android')} today and compare again in 48 hours.</li>
        </ol>` +
        p('<strong>If your plant is UNDERWATERED:</strong>') +
        `<ol class="list-decimal pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Rehydrate slowly in stages:</strong> Pour 20 to 25 percent of your target volume slowly across the whole surface, wait 15 minutes for dry media to swell, then finish watering until 10 to 15 percent drains out the bottom.</li>
          <li><strong>Check pH and skip heavy corrective feeds:</strong> Use plain pH-balanced water or a light balanced feed rather than doubling nutrients on dry roots, which causes tip burn.</li>
          <li><strong>Adjust your next reminder interval:</strong> Log the exact date and volume in ${a(IOS, 'MasterGrowbot AI')} so daily tasks prompt you before severe wilt repeats. Eligible new Pro subscribers can try 3 days free.</li>
        </ol>` +
        p(`Browse more troubleshooting steps in our ${a('/grow-guides', 'cannabis grow guides hub')} or return to the ${a('/', 'MasterGrowbot AI homepage')} to download the app.`),
    },
  ],
  faqs: [
    {
      question: 'How do I tell if my cannabis plant is overwatered or underwatered?',
      answer:
        'Lift the pot and feel a drooping leaf. Overwatered cannabis has a heavy pot and firm, plump leaves that curl downward into a stiff claw. Underwatered cannabis has a very light pot and thin, limp leaves hanging down alongside sagging leaf stems.',
    },
    {
      question: 'How long does it take cannabis to recover from overwatering vs underwatering?',
      answer:
        'An underwatered plant usually perks back up within 2 to 6 hours after a slow, thorough watering. An overwatered plant typically needs 2 to 4 days of dry-back for air to return to the root zone before leaves lift again.',
    },
    {
      question: 'Should I flush an overwatered cannabis plant?',
      answer:
        'No. Pouring more water through an already-overwatered pot drives out the last remaining oxygen in the root zone. Instead, pause watering, drain standing trays, raise the pot on risers for under-pot airflow, and wait for a true dry-back.',
    },
    {
      question: 'Why do cannabis leaves droop right before the grow lights turn off?',
      answer:
        'Cannabis plants follow a daily circadian rhythm and naturally relax their leaves 30 to 60 minutes before the dark cycle begins. Check drooping posture two to six hours after lights turn on so you do not mistake normal sleep posture for watering stress.',
    },
    {
      question: 'Can MasterGrowbot AI tell overwatering from nutrient or root issues?',
      answer:
        'Yes. Photograph the whole plant posture and close-up leaves in natural white light and scan with MasterGrowbot AI on iPhone or Android for guided root-zone, pH, and dry-back checks. Eligible new Pro subscribers can try 3 days free.',
    },
  ],
  relatedSlugs: [
    'cannabis-watering-schedule-guide',
    'cannabis-leaves-curling-up-or-down',
    'cannabis-root-problems',
    'cannabis-root-zone-monitoring-soil-moisture-ph-temperature-fertility',
    'yellow-leaves-on-cannabis-causes-and-fixes',
    'cannabis-vpd-guide',
  ],
};
