import type { GrowGuide } from './growGuides';

const SLUG = 'how-to-calculate-thc-mg-in-homemade-edibles';
const INFUSEKIT_IOS = `https://apps.apple.com/us/app/infusekit-edibles-made-easy/id6826289362?pt=127859278&ct=guide_thc_mg_math&mt=8&utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;
const MGB_IOS = `https://apps.apple.com/us/app/mastergrowbot-ai-grow-cannabis/id6752221060?utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;
const MGB_ANDROID = `https://play.google.com/store/apps/details?id=com.mastergrowbot.app&utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;

const table = (head: string[], rows: string[][]) =>
  `<div class="overflow-x-auto my-5"><table class="w-full border-collapse border border-white/20 rounded-lg"><thead><tr>${head
    .map((h) => `<th class="border border-white/20 px-3 py-2.5 text-left text-landing-green text-sm font-semibold">${h}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td class="border border-white/20 px-3 py-2.5 text-white/75 text-sm align-top">${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;

const p = (html: string) => `<p class="text-base text-white/70 leading-relaxed font-sans mb-4">${html}</p>`;
const a = (href: string, text: string) => `<a href="${href}" class="text-landing-green font-medium hover:underline">${text}</a>`;
const ctaBox = (title: string, body: string, primaryHref: string, primaryLabel: string, secondaryHref: string, secondaryLabel: string) =>
  `<div class="my-6 rounded-2xl border border-landing-green/35 bg-gradient-to-br from-landing-green/12 via-[#09140e] to-[#050a07] p-6 font-sans">
    <p class="text-xs font-bold uppercase tracking-widest text-landing-green mb-2">Kitchen Dosing Companion</p>
    <p class="text-xl font-bold text-white mb-2">${title}</p>
    <p class="text-sm text-white/75 leading-relaxed mb-4">${body}</p>
    <div class="flex flex-wrap gap-3">
      <a href="${primaryHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center rounded-full bg-landing-green px-5 py-2.5 text-sm font-extrabold text-black hover:bg-landing-green-glow transition">${primaryLabel}</a>
      <a href="${secondaryHref}" class="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:border-landing-green/50 transition">${secondaryLabel}</a>
    </div>
  </div>`;

export const howToCalculateThcMgInEdiblesGuide: GrowGuide = {
  slug: SLUG,
  title: 'How to Calculate THC mg in Homemade Edibles',
  h1: 'How to Calculate THC mg in Homemade Edibles (Formula & Decarb Math)',
  shortDescription:
    'Calculate THC mg per batch, per tablespoon, and per piece in homemade edibles using real decarb and infusion loss math, our free browser calculator, and InfuseKit.',
  metaTitle: 'How to Calculate THC mg in Edibles | MasterGrowbot AI',
  metaDescription:
    'Calculate THC mg per batch and piece in homemade edibles with real decarb math. Use our free dosage calculator or try InfuseKit with a 7-day Pro trial.',
  publishedDate: '2026-12-14T00:00:00Z',
  modifiedDate: '2026-12-14T00:00:00Z',
  intro: `To calculate THC mg in homemade edibles, multiply your flower grams by 1,000, multiply by the THC percentage as a decimal, multiply by a realistic 0.60 to 0.70 kitchen decarb-and-infusion efficiency factor, and divide by your equal portions (for example, 7 grams of 18% THC flower at 70% kitchen efficiency yields about 882 mg total, or 55.1 mg per square across 16 pieces). You can save those exact batch numbers locally on iPhone with [InfuseKit: Edibles Made Easy](/edibles), which pairs a step-by-step cannabutter and oil guide with batch-to-piece THC and CBD estimates, dietary pantry recipes, a 7-day free trial on Yearly Pro ($49.99/yr), and zero account signup.

Best for: home cooks and growers turning cured flower or sugar-leaf trim into repeatable butter, coconut oil, or olive oil batches without guessing serving strength. Run quick numbers right now in our free browser [Edible Dosage Calculator](/edible-dosage-calculator), filter 12 allergy-friendly recipes in our [Edible Recipe Finder](/edible-recipe-finder), or [download InfuseKit free on the App Store](${INFUSEKIT_IOS}). Growing your own starting flower? Track plant health from seedling to harvest in [MasterGrowbot AI on iPhone](${MGB_IOS}) or [Android](${MGB_ANDROID}). Eligible new Pro subscribers can try 3 days free.

Disclosure: MasterGrowbot AI publishes this guide and develops both MasterGrowbot AI and InfuseKit: Edibles Made Easy. Kitchen formulas reflect standard culinary mass-balance estimates rather than laboratory potency testing.`,
  sections: [
    {
      heading: 'The Core Homemade Edible THC Formula (With Realistic Kitchen Loss)',
      bodyHtml:
        p('Raw cannabis flower does not transfer 100% of its labeled THCA into a finished brownie pan. Two physical steps reduce the final milligram count before you ever cut a slice: decarboxylation weight loss and fat-transfer efficiency.') +
        p('First, unheated flower stores most cannabinoids as THCA rather than active THC. When gentle oven heat removes the carboxyl group, each molecule loses roughly 12.3% of its mass, leaving a theoretical maximum conversion factor of 0.877. Second, some oil stays trapped in the strained plant material or clings to jars and spatulas. In real home kitchens, combined decarb and infusion recovery usually lands between 60% and 80%.') +
        `<div class="my-5 rounded-xl border border-landing-green/30 bg-[#08120c] p-5 font-sans">
          <p class="text-xs font-bold uppercase tracking-wider text-landing-green mb-2">Step-by-Step Batch &amp; Piece Formula</p>
          <p class="text-sm text-white/85 mb-2"><strong>1. Starting Raw Cannabinoids (mg):</strong> Grams of flower &times; 1,000 &times; (THC % &divide; 100)</p>
          <p class="text-sm text-white/85 mb-2"><strong>2. Finished Fat Batch (mg):</strong> Starting mg &times; Kitchen Efficiency Factor (0.60, 0.70, or 0.80)</p>
          <p class="text-sm text-white/85 mb-2"><strong>3. Strength per Tablespoon (mg/tbsp):</strong> Finished Batch mg &divide; Strained Tablespoons (1 cup = 16 tbsp)</p>
          <p class="text-sm text-white/85"><strong>4. Strength per Equal Piece (mg/piece):</strong> (Tablespoons Used in Recipe &times; mg/tbsp) &divide; Number of Equal Servings</p>
        </div>` +
        p('Honest limit: home math is always an estimate based on your inputs, never a substitute for laboratory chromatography. Strain moisture, oven temperature swings, and how tightly you squeeze your cheesecloth all shift real recovery.'),
    },
    {
      heading: 'Which Efficiency Factor Should You Use? (Checked 2026-12-14)',
      bodyHtml:
        p('Choosing the wrong efficiency number is why two people using the exact same flower weight get totally different estimates. Match your factor to your actual kitchen gear before you divide a pan.') +
        table(
          ['Kitchen Method (Checked 2026-12-14)', 'Best For', 'Efficiency Factor', 'Why Recovery Lands Here', 'Honest Limit'],
          [
            [
              '<strong>Conservative Stove-Top (60%)</strong>',
              'First-time cooks using a standard kitchen oven and saucepan',
              '0.60 (60%)',
              'Accounts for typical home oven temperature swings plus oil left behind in strained flower',
              'Can underestimate potency slightly if your oven runs unusually accurate and you press gently',
            ],
            [
              '<strong>Standard Home Kitchen (70%)</strong>',
              'Careful oven thermometer decarb plus steady low-heat butter or coconut oil infusion',
              '0.70 (70%)',
              'Reflects 0.877 THCA-to-THC conversion minus roughly 20% combined thermal and straining loss',
              'Assumes you preheat fully, use an oven thermometer, and stir evenly before portioning',
            ],
            [
              '<strong>Precision Infuser (80%)</strong>',
              'Dedicated countertop decarb and oil-infusion machines with sealed temperature control',
              '0.80 (80%)',
              'Tighter thermal regulation preserves cannabinoids and reduces evaporation or scorch loss',
              'Rarely reaches 87.7% theoretical maximum because wet fat still clings to plant solids',
            ],
          ],
        ) +
        p(`If you want to test how switching between 60%, 70%, and 80% changes your exact tray, plug your numbers into our free ${a('/edible-dosage-calculator', 'Edible Dosage Calculator')} and toggle the three efficiency presets side by side.`),
    },
    {
      heading: 'Worked Examples: Cured Flower vs. Sugar-Leaf Trim',
      bodyHtml:
        p('Many home cooks overshoot serving strength because they use a 20% dispensary flower estimate for airy trim, or because they pour an entire cup of infused oil into a 12-square baking pan. The dated reference table below shows the real milligram math across three common home batches at standard 70% kitchen efficiency.') +
        table(
          ['Starting Material (Checked 2026-12-14)', 'Input Assumptions', 'Total Batch THC', 'Per Tablespoon (16 tbsp Cup)', 'Used in Recipe (8 tbsp / 16 Pieces)', 'Per Equal Piece'],
          [
            [
              '<strong>Homegrown Sugar-Leaf Trim (14 g)</strong>',
              'Estimated 8% THC, 70% efficiency, 1 cup (16 tbsp) coconut oil',
              '784 mg',
              '49.0 mg / tbsp',
              '392 mg across 16 pieces',
              '24.5 mg per piece (Strong)',
            ],
            [
              '<strong>Mid-Potency Cured Flower (7 g)</strong>',
              '15% THC, 70% efficiency, 1 cup (16 tbsp) cannabutter',
              '735 mg',
              '45.9 mg / tbsp',
              '367.5 mg across 16 pieces',
              '23.0 mg per piece (Strong)',
            ],
            [
              '<strong>High-Potency Cured Flower (3.5 g)</strong>',
              '22% THC, 70% efficiency, 1 cup (16 tbsp) olive oil',
              '539 mg',
              '33.7 mg / tbsp',
              '269.5 mg across 16 pieces',
              '16.8 mg per piece (Strong)',
            ],
            [
              '<strong>Mild Microdose Split (3.5 g diluted)</strong>',
              'Same 33.7 mg/tbsp oil, use 2 tbsp infused + 6 tbsp plain oil across 16 pieces',
              '539 mg jar total',
              '33.7 mg / tbsp',
              '67.4 mg across 16 pieces',
              '4.2 mg per piece (Mild)',
            ],
          ],
        ) +
        `<figure class="my-5 overflow-hidden rounded-2xl border border-white/10 max-w-sm"><img src="/images/infusekit/infusekit-03-batch-estimates.webp" alt="InfuseKit iPhone app screen displaying THC and CBD batch and per piece estimates for homemade edibles" width="540" height="1174" loading="lazy" decoding="async" class="w-full h-auto" /><figcaption class="px-4 py-3 text-sm text-white/55 font-sans">InfuseKit calculates whole-batch and per-piece THC and CBD estimates directly from your own inputs and saves the batch locally on iPhone.</figcaption></figure>` +
        p('Look closely at that fourth row. Dilution is the easiest kitchen lever for predictable 2.5 mg to 5 mg servings: infuse a concentrated jar of oil once, measure its mg per tablespoon, and blend just 1 or 2 infused tablespoons with regular butter or olive oil to hit the exact fat total your recipe requires.'),
    },
    {
      heading: 'Calculating Per-Tablespoon Strength When You Strain Less Liquid',
      bodyHtml:
        p(`A classic arithmetic trap happens when you start with 1 cup (16 tablespoons) of melted butter or coconut oil, simmer your flower, and strain out only 12 tablespoons because plant material absorbed the rest (especially with regular salted or unsalted butter, which contains roughly 15% to 20% water that cooks off). Still deciding which fat holds yield and dietary fit better? Compare both bases in ${a('/grow-guides/cannabutter-vs-cannabis-coconut-oil-edibles', 'cannabutter vs cannabis coconut oil')}.`) +
        p('Always measure your <strong>finished strained volume</strong> in tablespoons or milliliters after cooling slightly, never your starting cup. Dividing 735 mg across 12 recovered tablespoons gives 61.3 mg per tablespoon instead of 45.9 mg per tablespoon, which is a 33% jump in actual serving strength if you do not re-measure.') +
        `<ul class="list-disc pl-6 space-y-2 text-base text-white/70 leading-relaxed font-sans mb-4">
          <li><strong>1 cup</strong> = 16 tablespoons = 48 teaspoons = 237 mL</li>
          <li><strong>1/2 cup (1 stick butter)</strong> = 8 tablespoons = 24 teaspoons</li>
          <li><strong>1/4 cup</strong> = 4 tablespoons = 12 teaspoons</li>
          <li><strong>To halve potency without re-infusing:</strong> Swap half the infused fat in a batter for uninfused butter, coconut oil, or olive oil.</li>
        </ul>`,
    },
    {
      heading: 'Tools Compared: Manual Math vs. Free Web Calculator vs. InfuseKit',
      bodyHtml:
        p('You do not need expensive lab equipment to keep home edibles consistent, though different tools suit different cooks. Compare your three cleanest options below.') +
        table(
          ['Tool (Checked 2026-12-14)', 'Best For', 'Platform', 'Saves Infused Batches', 'Dietary Recipe Matching', 'Price & Honest Limits'],
          [
            [
              `<strong>${a(INFUSEKIT_IOS, 'InfuseKit: Edibles Made Easy')}</strong>`,
              'Cooks who want saved butter/oil batches linked straight to dietary recipes and timers',
              'iPhone & iPad (iOS 15+)',
              'Yes: saved locally on device with zero account login',
              'Yes: pantry photo AI plus vegan, keto, gluten-free, and allergy-friendly recipes',
              'Free download + core tools; Pro $49.99/yr (7-day free trial) or $5.99/wk. iOS/iPadOS only.',
            ],
            [
              `<strong>${a('/edible-dosage-calculator', 'MasterGrowbot Free Dosage Calculator')}</strong>`,
              'Quick browser math from raw flower or known mg/tbsp on any phone or laptop',
              'Any browser (iOS, Android, Desktop)',
              'Session-only (no account or cloud save)',
              `Pairs with free ${a('/edible-recipe-finder', 'Edible Recipe Finder')} (12 recipes)`,
              '100% free. Does not store reusable jars across weeks.',
            ],
            [
              '<strong>Paper Notebook + Kitchen Scale</strong>',
              'Experienced cooks who already memorize one staple recipe',
              'Offline kitchen counter',
              'Manual jar labels and written logbook',
              'None built in',
              '$15 scale cost; easy to misplace notes or miscalculate unit conversions.',
            ],
          ],
        ) +
        ctaBox(
          'Stop Guessing Your Homemade Edible Milligrams',
          'Download InfuseKit free on iPhone and iPad to run step-by-step cannabutter and oil timers, save batch-to-piece THC and CBD estimates locally, and turn pantry ingredients into vegan, keto, or gluten-free edibles. Yearly Pro includes a 7-day free trial ($49.99/yr).',
          INFUSEKIT_IOS,
          'Download InfuseKit Free on iOS',
          '/edibles',
          'Explore InfuseKit Features',
        ),
    },
    {
      heading: 'Five Mistakes That Throw Off Edible Potency Estimates',
      bodyHtml:
        `<ol class="list-decimal pl-6 space-y-2.5 text-base text-white/70 leading-relaxed font-sans mb-4">
          <li><strong>Skipping an independent oven thermometer:</strong> Household ovens often swing 25 F to 40 F above or below the dial setting. Overheating degrades THC into CBN, while underheating leaves THCA unconverted.</li>
          <li><strong>Forgetting to include CBD in mixed cultivars:</strong> Balanced 1:1 or Type II cultivars carry meaningful CBD alongside THC. Enter both percentages when calculating batch totals.</li>
          <li><strong>Guessing trim THC at bud strength:</strong> Popcorn buds and frosty sugar trim hold noticeably less cannabinoid concentration than dense top colas. Use a conservative 5% to 12% estimate for trim unless lab-tested.</li>
          <li><strong>Poor emulsification in batters and gummies:</strong> Infused oil floats if it is not thoroughly whisked into warm chocolate, nut butter, or lecithin-stabilized mixtures, creating hot spots on one side of the pan.</li>
          <li><strong>Uneven hand slicing:</strong> Eye-balling brownies produces corner pieces half the size of center pieces. Use a ruler for baked trays or a 1-tablespoon cookie scoop for no-bake oat bites.</li>
        </ol>` +
        `<figure class="my-5 overflow-hidden rounded-2xl border border-white/10"><img src="/images/edible-recipes/best-cannabis-edibles-apps-kitchen.webp" alt="Infused coconut oil jar beside dark chocolate bark, measuring spoon, kitchen scale, and iPhone calculator" width="1408" height="792" loading="lazy" decoding="async" class="w-full h-auto" /><figcaption class="px-4 py-3 text-sm text-white/55 font-sans">Weighing starting flower, measuring strained oil by the tablespoon, and portioning evenly removes guesswork from home batches.</figcaption></figure>` +
        p(`Looking for dietary recipes that portion cleanly right out of the fridge? Browse 12 pre-portioned sweet, no-bake, and savory options in our ${a('/edible-recipe-finder', 'Cannabis Edible Recipe Finder')}, or read our full comparison of ${a('/grow-guides/best-apps-for-making-cannabis-edibles-at-home', 'best apps for making cannabis edibles at home')}.`),
    },
    {
      heading: 'From Clean Home Grow to Labeled Kitchen Storage',
      bodyHtml:
        p('Predictable dosing starts in the grow space. Healthy, well-cured flower harvested at mature cloudy trichomes carries cleaner flavor and more consistent resin than stressed plants chopped early or dried too fast.') +
        p(`If you are planning a new indoor run before your next kitchen batch, review our ${a('/grow-guides/grow-tent-kit-vs-buying-separately', 'grow tent kit vs buying separately cost math')}, verify drying room balance with the free ${a('/vpd-calculator', 'VPD calculator')}, or compare tracking apps in our ${a('/grow-guides/grow-with-jane-alternatives', 'Grow with Jane alternatives guide')}. Once harvest finishes, follow our ${a('/grow-guides/how-to-cure-cannabis', 'drying and curing guide')} and ${a('/grow-guides/what-to-do-after-cannabis-harvest-edibles-guide', 'post-harvest trim-to-edibles guide')} so clean cured jars feed straight into your kitchen batches.`) +
        p('Always label finished jars and baked containers with the strain, date, fat type, and estimated mg per tablespoon or piece, and lock all infused food away from children and pets. This guide is educational kitchen arithmetic for adults 21 and older where cannabis is legal, not medical advice or lab verification.') +
        p(`Ready to organize both your grow tent and your kitchen? Try ${a(MGB_IOS, 'MasterGrowbot AI on iPhone')} or ${a(MGB_ANDROID, 'Android')} (eligible new Pro subscribers can try 3 days free), explore ${a('/edibles', 'InfuseKit on MasterGrowbot.com')}, browse our ${a('/grow-guides', 'full cannabis grow guides hub')}, or return to the ${a('/', 'MasterGrowbot AI homepage')}.`),
    },
  ],
  faqs: [
    {
      question: 'How do you calculate THC mg per piece in homemade edibles?',
      answer:
        'Multiply grams of cannabis by 1,000 to convert to milligrams, multiply by the THC percentage as a decimal, multiply by a realistic kitchen efficiency factor (typically 0.60 to 0.70 for home oven decarb and straining), divide by your strained tablespoons to find mg per tablespoon, then multiply by tablespoons used in the recipe and divide by the number of equal pieces.',
    },
    {
      question: 'Why do you multiply by 0.60 to 0.70 instead of 100% when dosing edibles?',
      answer:
        'Raw flower contains THCA, which loses about 12.3% of its weight as carbon dioxide during decarboxylation (a 0.877 maximum conversion factor). Additional oil stays trapped in strained plant material and cookware, so total home kitchen recovery typically lands around 60% to 70%, or up to 80% in temperature-controlled infuser machines.',
    },
    {
      question: 'How many milligrams of THC are in one tablespoon of cannabutter?',
      answer:
        'Divide the estimated total milligrams in your finished batch by the actual number of tablespoons of butter or oil you strained out at the end. For example, 7 grams of 15% THC flower at 70% efficiency yields about 735 mg total; divided across 16 tablespoons (1 cup), that equals roughly 45.9 mg per tablespoon.',
    },
    {
      question: 'Can an app scan a brownie or bud photo to calculate exact THC mg?',
      answer:
        'No. Neither InfuseKit nor any phone camera can measure cannabinoid potency from a photograph. Only laboratory testing measures exact THC concentration. Reliable kitchen tools like InfuseKit and our free Edible Dosage Calculator compute transparent estimates strictly from the flower or product label numbers and portion counts you enter.',
    },
  ],
  relatedSlugs: [
    'what-to-do-after-cannabis-harvest-edibles-guide',
    'best-apps-for-making-cannabis-edibles-at-home',
    'how-to-cure-cannabis',
    'cannabutter-vs-cannabis-coconut-oil-edibles',
    'cannabis-harvest-timing-trichomes',
  ],
};
