import type { GrowGuide } from './growGuides';

const SLUG = 'what-to-do-after-cannabis-harvest-edibles-guide';
const IOS = `https://apps.apple.com/us/app/mastergrowbot-ai-grow-cannabis/id6752221060?pt=127859278&ct=guide_post_harvest_edibles&mt=8&utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;
const ANDROID = `https://play.google.com/store/apps/details?id=com.mastergrowbot.app&utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;
const INFUSEKIT_IOS = `https://apps.apple.com/us/app/infusekit-edibles-made-easy/id6826289362?pt=127859278&ct=guide_post_harvest_edibles&mt=8&utm_source=website&utm_medium=organic&utm_campaign=${SLUG}`;

const table = (head: string[], rows: string[][]) =>
  `<div class="overflow-x-auto my-4"><table class="w-full border-collapse border border-white/20 rounded-lg"><thead><tr>${head
    .map((h) => `<th class="border border-white/20 px-3 py-2 text-left text-landing-green text-sm font-semibold">${h}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td class="border border-white/20 px-3 py-2 text-white/70 text-sm">${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
const p = (html: string) => `<p class="text-base text-white/65 leading-relaxed font-sans mb-3">${html}</p>`;
const a = (href: string, text: string) => `<a href="${href}" class="text-landing-green hover:underline">${text}</a>`;

export const whatToDoAfterHarvestEdiblesGuide: GrowGuide = {
  slug: SLUG,
  title: 'What to Do After Cannabis Harvest: Turn Your Trim and Flower Into Healthy Homemade Edibles',
  h1: 'What to Do After Cannabis Harvest: Turn Your Trim and Flower Into Healthy Homemade Edibles',
  shortDescription:
    'Sort cured colas, popcorn buds, and frosty sugar-leaf trim after harvest, pick healthier culinary oils, and plan tasty homemade edibles with clear batch math using MasterGrowbot AI and InfuseKit.',
  metaTitle: 'After Cannabis Harvest: Trim to Edibles | MasterGrowbot AI',
  metaDescription:
    'Finished curing? Turn homegrown trim and flower into tasty, healthy edibles with clear batch math. Grow with MasterGrowbot AI and try InfuseKit free.',
  publishedDate: '2026-11-30T00:00:00Z',
  modifiedDate: '2026-11-30T00:00:00Z',
  intro: `Every home grower hits the same milestone right after trim jail: your main jars are curing nicely, and you are left staring at bowls of frosty sugar leaves, airy lower popcorn buds, and extra flower you do not want to waste. Knowing what to do after cannabis harvest lets you turn every part of a clean home grow into flavorful, healthier homemade edibles instead of letting good trim dry out in the back of a closet.

Great edibles start before you ever step into the kitchen. Clean plants, proper harvest timing, and a steady dry and cure protect flavor and prevent harsh grassy notes. Before chopping your next run, track trichome maturity, environment targets, and cure notes in [MasterGrowbot AI](${IOS}). Our proprietary cannabis cultivation AI helps you diagnose late-flower issues and time harvest cleanly on [iPhone](${IOS}) or [Android](${ANDROID}). Eligible new Pro subscribers can try 3 days free. Once your jars are cured, our companion iPhone app [InfuseKit: Edibles Made Easy](/edibles) picks up where the grow tent ends with step-by-step cannabutter and oil guides, dietary recipes, and clear batch estimates.`,
  sections: [
    {
      heading: 'Step 1: Sort Your Harvest Into Three Clean Kitchen Tiers',
      bodyHtml:
        p('Do not toss everything from the trim bin into one bag. Different parts of the plant carry very different trichome coverage, chlorophyll levels, and flavor. Sorting your harvest right after drying saves hours later and makes kitchen prep far cleaner.') +
        table(
          ['Post-Harvest Material', 'Best Culinary Use', 'Flavor Profile', 'Storage Tip Before Kitchen Prep'],
          [
            ['Dense cured top colas', 'Keep primarily in curing jars, or reserve small measured amounts for predictable baked batches', 'Brightest terpenes, lowest leaf bitterness', 'Glass mason jars at 58 to 62 percent RH in a dark cupboard'],
            ['Airy lower popcorn buds (larf)', 'Ideal for infused coconut oil, olive oil, or classic cannabutter', 'Clean herbal taste with strong trichome density', 'Dry and cure at least 2 weeks before infusing'],
            ['Frosty sugar leaves (close trim)', 'Great for larger culinary oil or butter batches once stems are removed', 'Slightly earthier; pairs well with garlic, herbs, or dark chocolate', 'Freeze dry in an airtight glass jar or labeled freezer bag'],
            ['Large bare fan leaves and thick stems', 'Compost or discard from edible prep', 'Heavy chlorophyll taste with minimal trichomes', 'Keep completely out of your kitchen trim jar'],
          ],
        ) +
        `<figure class="my-5 overflow-hidden rounded-2xl border border-white/10"><img src="/images/grow/cannabis-trichomes-macro.webp" alt="Macro view of mature cannabis trichomes ready for harvest before curing and kitchen infusion" width="1448" height="1086" loading="lazy" decoding="async" class="w-full h-auto" /><figcaption class="px-4 py-3 text-sm text-white/55 font-sans">Inspecting trichome heads before harvest in MasterGrowbot AI helps you chop at peak maturity so cured flower and sugar trim carry clean flavor into the kitchen.</figcaption></figure>` +
        p(`If you have not dried and cured your batch yet, finish that stage properly first. Skipping the cure traps moisture and bitter chlorophyll inside the leaf tissue. Follow our ${a('/grow-guides/how-to-cure-cannabis', 'complete drying and curing guide')} and check harvest ripeness in our ${a('/grow-guides/cannabis-harvest-timing-trichomes', 'cannabis harvest timing guide')} before storing trim for cooking. You can also verify your drying room humidity balance with our free ${a('/vpd-calculator', 'VPD calculator')}.`),
    },
    {
      heading: 'Step 2: Why Most Homemade Edibles Taste Grassy or Hit Unpredictably',
      body: `Home growers who try making edibles for the first time usually run into the same two frustrations: either the brownies taste like lawn clippings, or one square feels mild while the next square feels way too strong. Both issues come from avoidable kitchen habits rather than bad flower.

First, rushing kitchen prep with high heat scorches delicate aromatic compounds and pulls bitter plant pigments out of trim. Keeping temperatures gentle, avoiding vigorous boiling, and straining cleanly without squeezing the mesh bag keeps your infused butter or oil smooth and mild tasting.

Second, guessing quantities without writing anything down makes every batch a mystery. When you eyeball a handful of trim into a stick of butter and slice a pan unevenly, two pieces from the same tray can end up noticeably different. Treating edible prep like baking rather than guesswork solves both problems immediately: weigh your ingredients, mix your batter thoroughly, portion evenly, and keep a simple written record of every batch.`,
    },
    {
      heading: 'Step 3: Pick a Healthier Culinary Base Than Heavy Sugar Alone',
      bodyHtml:
        p('Most growers picture sugary fudge brownies as the only post-harvest option, yet many adults want tasty, healthier everyday recipes that fit vegan, keto, paleo, gluten-free, or dairy-free diets. Choosing the right culinary fat at the start opens up savory dinners, no-bake snacks, and low-sugar treats.') +
        table(
          ['Infused Fat Base', 'Dietary Fit', 'Best Healthy Recipe Pairings', 'Kitchen Storage & Texture'],
          [
            ['Organic coconut oil (unrefined or refined)', 'Vegan, dairy-free, paleo, keto, gluten-free', 'Dark chocolate bark, peanut butter oat bites, coconut chia pudding', 'Solid at cool room temp; melts smoothly for no-bake recipes'],
            ['Extra-virgin olive oil', 'Vegan, dairy-free, Mediterranean, savory', 'Garlic herb bread, salad dressings, roasted vegetables, pesto pasta', 'Liquid at room temp; best used raw or over very low heat'],
            ['Grass-fed unsalted butter (clarified or regular)', 'Vegetarian, keto, classic baking', 'Keto bacon and cheese egg bites, garlic parmesan pasta, gluten-free cookies', 'Rich flavor; refrigerate in a sealed labeled container'],
            ['Avocado oil', 'Vegan, paleo, keto, neutral flavor', 'Savory dressings, grain bowls, dairy-free quick breads', 'Very mild taste that lets herbs and spices shine'],
          ],
        ) +
        p(`Not sure which recipes match your dietary preferences and allergies? Open our free browser ${a('/edible-recipe-finder', 'Cannabis Edible Recipe Finder')} to filter 12 sweet, savory, and no-bake recipes by vegan, keto, paleo, gluten-free, or dairy-free filters and exclude allergens like dairy, eggs, nuts, soy, or gluten.`),
    },
    {
      heading: 'Step 4: Keep Batch Estimates Simple and Transparent',
      bodyHtml:
        p('Clear kitchen math is the difference between a calm, repeatable recipe and an uncomfortable surprise. Even though home calculations are estimates based on your own inputs rather than laboratory testing, doing basic per-batch and per-piece arithmetic before you bake keeps portions consistent.') +
        p('Every reliable home recipe follows three simple habits:') +
        `<ul class="list-disc pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Track the batch once, reuse it across recipes:</strong> Record the exact volume of infused oil or butter you finished with so every tablespoon pulled from that jar uses the same baseline estimate.</li>
          <li><strong>Divide total recipe milligrams by equal portions:</strong> Multiply your estimated milligrams per tablespoon by the tablespoons used in the recipe, then divide by the exact number of equal pieces, slices, or jars.</li>
          <li><strong>Portion with a scoop or kitchen scale:</strong> Using a 1-tablespoon cookie scoop for energy bites or weighing batter evenly into muffin cups keeps servings uniform across the whole tray.</li>
        </ul>` +
        p(`If you do not want to juggle spreadsheets or scribbled sticky notes, ${a('/edibles', 'InfuseKit: Edibles Made Easy')} was built by the same team behind MasterGrowbot AI specifically for this post-harvest workflow. You can follow calm cannabutter and oil preparation guides with built-in timers, enter your own flower or label numbers to see clear THC and CBD estimates for the whole batch and each equal piece, and save every batch locally on your iPhone without creating an account. ${a(INFUSEKIT_IOS, 'Download InfuseKit free on the App Store')}.`),
    },
    {
      heading: 'Step 5: Five Tasty, Healthier Post-Harvest Recipes Growers Love',
      bodyHtml:
        `<figure class="my-5 overflow-hidden rounded-2xl border border-white/10 max-w-md"><img src="/images/edible-recipes/dark-chocolate-bark.webp" alt="Homemade cannabis coconut oil dark chocolate bark topped with raspberries and pumpkin seeds" width="480" height="480" loading="lazy" decoding="async" class="w-full h-auto" /><figcaption class="px-4 py-3 text-sm text-white/55 font-sans">No-bake dark chocolate bark made with infused coconut oil, 70 percent dark chocolate, freeze-dried raspberries, and pumpkin seeds.</figcaption></figure>` +
        p('If you want homemade edibles that taste genuinely great without a sugar crash, start with one of these five clean, evenly portioned favorites from our free recipe library:') +
        `<ol class="list-decimal pl-6 space-y-2 text-base text-white/65 leading-relaxed font-sans mb-4">
          <li><strong>Dark Chocolate Bark (Vegan, Dairy-Free, Gluten-Free, No-Bake):</strong> High-cacao dark chocolate blended with infused coconut oil, freeze-dried raspberries, pumpkin seeds, and flaky sea salt, scored cleanly into 20 even squares.</li>
          <li><strong>No-Bake Peanut Butter Oat Bites (Vegan, Gluten-Free):</strong> Certified gluten-free rolled oats, peanut butter, maple syrup, chia seeds, and infused coconut oil rolled with a 1-tablespoon scoop into 16 chewy bites.</li>
          <li><strong>Coconut Chia Pudding (Keto, Paleo, Vegan, Dairy-Free):</strong> Full-fat coconut milk, chia seeds, monk fruit sweetener, and infused coconut oil portioned cleanly into 4 chilled glass jars topped with fresh berries.</li>
          <li><strong>Keto Bacon and Cheese Egg Bites (Keto, Gluten-Free, Savory):</strong> High-protein baked egg bites using melted cannabutter, cheddar, green onions, and crisp bacon divided evenly across a 12-cup muffin tin.</li>
          <li><strong>Garlic Herb Cannabutter Bread (Savory):</strong> Fresh garlic, parsley, parmesan, and softened cannabutter portioned evenly at 3/4 teaspoon per crisp baguette slice for anyone who prefers savory food over sweets.</li>
        </ol>` +
        p(`You can inspect full ingredient lists, allergen checks, dietary swaps, and a built-in strength estimator for all of these in the free ${a('/edible-recipe-finder', 'Cannabis Edible Recipe Finder')}, or snap a photo of what is already in your pantry inside ${a('/edibles', 'InfuseKit')} to get custom edible recipe ideas tailored to your diet.`),
    },
    {
      heading: 'Step 6: Labeling, Storage, and Responsible Kitchen Safety',
      body: `Homemade edibles look identical to regular snacks, which makes clear labeling non-negotiable for every responsible adult household. Never store infused oils, butter, or finished baked goods in unlabeled containers next to regular family food.

Follow these four post-harvest storage habits every single time:
- Label every jar and container immediately with the date, strain name, infused fat type, and estimated strength per piece or tablespoon.
- Store infused butter, oils, and finished edibles in child-resistant, clearly marked containers kept completely out of reach of children and pets.
- Freeze extra portions you will not finish within a week so butter-based baked goods stay fresh and never spoil on the counter.
- Remember that homemade edible estimates are based on your own numbers, not laboratory testing or medical advice. This guide is strictly for adults 21 and older where cannabis is legal.`,
    },
    {
      heading: 'Connect Your Grow Tent to Your Kitchen With Zero Waste',
      bodyHtml:
        p('When you treat growing and cooking as one continuous craft, every week you spent dialing in humidity, feeding, and curing pays off twice. Use MasterGrowbot AI to grow healthier plants, diagnose leaf issues early, and harvest clean, terpene-rich flower, then use InfuseKit to turn your cured flower and trim into repeatable, dietary-friendly homemade edibles.') +
        p(`Start your next grow cleaner today: download ${a(IOS, 'MasterGrowbot AI on iPhone')} or ${a(ANDROID, 'MasterGrowbot AI on Android')}. Download free with a 3-day trial. Ready to cook with your current harvest? Explore ${a('/edibles', 'InfuseKit on MasterGrowbot.com')}, visit the ${a('https://infusekit.mastergrowbot.com/', 'official InfuseKit website')}, or ${a(INFUSEKIT_IOS, 'get InfuseKit free on iPhone and iPad')}.`) +
        p(`Keep exploring our full ${a('/grow-guides', 'cannabis grow guides hub')} or return to the ${a('/', 'MasterGrowbot AI homepage')}.`),
    },
  ],
  faqs: [
    {
      question: 'What is the best thing to do with cannabis sugar leaves and trim after harvest?',
      answer:
        'Sort out bare fan leaves and thick stems first, then dry and cure frosty sugar leaves and airy lower popcorn buds cleanly. Once dry, sugar-leaf trim works very well for homemade cannabutter or cannabis-infused coconut oil and olive oil used in sweet or savory recipes.',
    },
    {
      question: 'Should I cure cannabis flower and trim before making edibles?',
      answer:
        'Yes. Allowing harvested buds and trim to dry slowly and cure for at least two weeks reduces harsh chlorophyll flavor and excess moisture, giving homemade infused oils and butter a noticeably cleaner taste.',
    },
    {
      question: 'What are the healthiest homemade cannabis edibles to make?',
      answer:
        'Whole-food, lower-sugar options using infused coconut oil, olive oil, or avocado oil are the easiest healthy choices. Popular examples include dark chocolate bark with seeds and berries, no-bake peanut butter oat bites, keto coconut chia pudding, savory garlic herb bread, and high-protein keto egg bites.',
    },
    {
      question: 'How do I estimate the strength of homemade edibles per piece?',
      answer:
        'Multiply the estimated milligrams per tablespoon of your infused butter or oil by the tablespoons used in the recipe, then divide evenly by the exact number of equal pieces. Keep in mind that home math is an estimate based on your own numbers rather than a lab result. InfuseKit helps you calculate and save batch estimates right on your iPhone.',
    },
    {
      question: 'How do MasterGrowbot AI and InfuseKit work together?',
      answer:
        'MasterGrowbot AI helps you grow healthier plants from seedling to harvest with photo diagnostics, grow journals, and daily tasks on iPhone and Android. Once your harvest is cured, InfuseKit picks up in the kitchen on iPhone and iPad with infusion preparation guides, dietary recipes, pantry recipe ideas, and saved batch estimates.',
    },
  ],
  relatedSlugs: [
    'best-apps-for-making-cannabis-edibles-at-home',
    'how-to-cure-cannabis',
    'cannabis-harvest-timing-trichomes',
    'how-to-calculate-thc-mg-in-homemade-edibles',
    'cannabutter-vs-cannabis-coconut-oil-edibles',
    'cannabis-trichome-stages-harvest-guide',
  ],
};
