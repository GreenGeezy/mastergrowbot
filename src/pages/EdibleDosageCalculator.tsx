import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Check, Droplets, Leaf, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import LandingNav from '@/components/landing/LandingNav';
import LandingFooter from '@/components/landing/LandingFooter';
import MobileDownloadBar from '@/components/landing/MobileDownloadBar';
import EdiblesCookbookShowcase from '@/components/landing/EdiblesCookbookShowcase';
import { trackEvent } from '@/lib/analytics';
import '@/components/landing/premium.css';
import '@/components/landing/edible-finder.css';

// Runs 100% in the visitor's browser with zero network calls. Zero em dashes in visible copy.

const PAGE_URL = 'https://www.mastergrowbot.com/edible-dosage-calculator';
const SITE = 'https://www.mastergrowbot.com';
const INFUSEKIT_APP_STORE = 'https://apps.apple.com/us/app/infusekit-edibles-made-easy/id6826289362';
const appStoreUrl = (content: string) =>
  `${INFUSEKIT_APP_STORE}?pt=127859278&ct=web_dosage_calc_${content}&mt=8&utm_source=website&utm_medium=organic&utm_campaign=edible-dosage-calculator&utm_content=${content}`;

type Mode = 'flower' | 'infusion';
type EfficiencyPreset = 'conservative' | 'standard' | 'precision';

const EFFICIENCY_RATES: Record<EfficiencyPreset, { label: string; factor: number; note: string }> = {
  conservative: { label: 'Conservative (60%)', factor: 0.6, note: 'Typical first-time stove-top butter or oil infusion.' },
  standard: { label: 'Standard home kitchen (70%)', factor: 0.7, note: 'Careful oven decarb plus steady low-heat infusion.' },
  precision: { label: 'Precision infuser (80%)', factor: 0.8, note: 'Tightly temperature-controlled decarb and oil infusion.' },
};

const faqs: [string, string][] = [
  [
    'How do I calculate THC mg per piece in homemade edibles?',
    'Multiply grams of flower by 1,000 to convert to milligrams, multiply by the THC percentage as a decimal, multiply by your estimated decarb and infusion efficiency (often 0.60 to 0.75 in a home kitchen), and divide by the number of equal portions. For example, 7 grams of 15% THC flower at 70% kitchen efficiency yields roughly 735 mg in the whole batch, or about 46 mg per square if cut into 16 pieces.',
  ],
  [
    'How many milligrams of THC are in one tablespoon of cannabutter?',
    'Divide the estimated total THC milligrams in your finished butter batch by the total tablespoons of butter you strained out (1 cup equals 16 tablespoons, 1/2 cup equals 8 tablespoons). Knowing your milligrams per tablespoon lets you drop the same jar into brownies, cookies, or savory recipes without redoing the math.',
  ],
  [
    'Why do homemade edibles often turn out weaker or stronger than raw flower numbers?',
    'Raw THCA loses weight during decarboxylation and not every cannabinoid transfers into butter or oil. Plant moisture, oven hot spots, straining losses, and uneven mixing all change the final strength. Treat every calculator number as a kitchen planning estimate rather than a laboratory measurement.',
  ],
  [
    'What is the difference between using cured flower and sugar-leaf trim for edibles?',
    'Dense cured flower typically tests higher in THC (often 15% to 25% for homegrown strains), while frosty sugar-leaf trim usually falls closer to 5% to 12%. Using a conservative percentage for trim helps prevent overestimating or underestimating a batch.',
  ],
  [
    'How does InfuseKit help beyond a web calculator?',
    'InfuseKit saves your finished cannabutter and cannabis oil batches right on your iPhone, links those saved batches straight into vegan, keto, gluten-free, and classic recipes, includes built-in preparation timers, and lets you scan pantry ingredients for custom recipe ideas with a 7-day free trial on Yearly Pro.',
  ],
];

function fmt(n: number) {
  if (!Number.isFinite(n) || n <= 0) return '0';
  return n >= 100 ? Math.round(n).toString() : (Math.round(n * 10) / 10).toString();
}

function tierLabel(mg: number): { name: string; detail: string } {
  if (mg <= 0) return { name: 'Enter your numbers', detail: 'Adjust the fields on the left to estimate batch and per-piece strength.' };
  if (mg < 2.5) return { name: 'Micro range (under 2.5 mg)', detail: 'Very light per-piece estimate. Often preferred by beginners or for daytime culinary portions.' };
  if (mg <= 5) return { name: 'Mild range (2.5 to 5 mg)', detail: 'Common starting single-serving range for adults where cannabis is legal.' };
  if (mg <= 10) return { name: 'Standard range (5 to 10 mg)', detail: 'Matches the standard 5 mg to 10 mg single-serving benchmark in regulated adult markets.' };
  if (mg <= 25) return { name: 'Strong range (10 to 25 mg)', detail: 'Noticeably stronger than a standard 10 mg piece. Consider cutting smaller equal portions or diluting with plain butter or oil.' };
  return { name: 'Very strong range (25+ mg)', detail: 'High per-piece estimate. Cutting into more pieces or splitting infused fat 50/50 with uninfused butter or oil lowers strength per piece.' };
}

export default function EdibleDosageCalculator() {
  const [mode, setMode] = useState<Mode>('flower');
  const [grams, setGrams] = useState('7');
  const [thcPct, setThcPct] = useState('18');
  const [cbdPct, setCbdPct] = useState('0');
  const [efficiency, setEfficiency] = useState<EfficiencyPreset>('standard');
  const [batchTbsp, setBatchTbsp] = useState('16');
  const [recipeTbsp, setRecipeTbsp] = useState('8');
  const [servings, setServings] = useState('16');
  const [knownThcPerTbsp, setKnownThcPerTbsp] = useState('40');
  const [knownCbdPerTbsp, setKnownCbdPerTbsp] = useState('0');

  const calc = useMemo(() => {
    const numServings = Math.max(1, parseFloat(servings) || 1);
    const usedTbsp = Math.max(0, parseFloat(recipeTbsp) || 0);

    if (mode === 'flower') {
      const g = Math.max(0, parseFloat(grams) || 0);
      const thc = Math.max(0, Math.min(100, parseFloat(thcPct) || 0));
      const cbd = Math.max(0, Math.min(100, parseFloat(cbdPct) || 0));
      const totalTbsp = Math.max(0.25, parseFloat(batchTbsp) || 1);
      const factor = EFFICIENCY_RATES[efficiency].factor;

      const wholeBatchThc = g * 1000 * (thc / 100) * factor;
      const wholeBatchCbd = g * 1000 * (cbd / 100) * factor;
      const perTbspThc = wholeBatchThc / totalTbsp;
      const perTbspCbd = wholeBatchCbd / totalTbsp;
      const recipeTotalThc = perTbspThc * usedTbsp;
      const recipeTotalCbd = perTbspCbd * usedTbsp;
      return {
        wholeBatchThc,
        wholeBatchCbd,
        perTbspThc,
        perTbspCbd,
        recipeTotalThc,
        recipeTotalCbd,
        perServingThc: recipeTotalThc / numServings,
        perServingCbd: recipeTotalCbd / numServings,
        numServings,
      };
    }

    const perTbspThc = Math.max(0, parseFloat(knownThcPerTbsp) || 0);
    const perTbspCbd = Math.max(0, parseFloat(knownCbdPerTbsp) || 0);
    const recipeTotalThc = perTbspThc * usedTbsp;
    const recipeTotalCbd = perTbspCbd * usedTbsp;
    return {
      wholeBatchThc: recipeTotalThc,
      wholeBatchCbd: recipeTotalCbd,
      perTbspThc,
      perTbspCbd,
      recipeTotalThc,
      recipeTotalCbd,
      perServingThc: recipeTotalThc / numServings,
      perServingCbd: recipeTotalCbd / numServings,
      numServings,
    };
  }, [mode, grams, thcPct, cbdPct, efficiency, batchTbsp, recipeTbsp, servings, knownThcPerTbsp, knownCbdPerTbsp]);

  const tier = tierLabel(calc.perServingThc);

  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Cannabis Edible Dosage Calculator',
    url: PAGE_URL,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Any (web browser)',
    description: 'Free browser cannabis edible dosage calculator for cannabutter, cannabis coconut oil, olive oil, and baked batches. Estimate THC and CBD mg per tablespoon and per piece.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'MasterGrowbot AI', url: SITE },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Edibles App', item: `${SITE}/edibles` },
      { '@type': 'ListItem', position: 3, name: 'Edible Dosage Calculator', item: PAGE_URL },
    ],
  };

  return (
    <div className="premium-site ef-page min-h-screen text-white">
      <SEOHead
        title="Edible Dosage Calculator: THC & CBD | MasterGrowbot AI"
        description="Free cannabis edible dosage calculator for cannabutter, oil, brownies and gummies. Estimate mg per tablespoon and per piece, then try InfuseKit free."
        canonicalUrl={PAGE_URL}
        ogImage={`${SITE}/images/infusekit/infusekit-edibles-og.jpg`}
      />
      <Helmet>
        <meta name="apple-itunes-app" content="app-id=6826289362" />
        <script type="application/ld+json">{JSON.stringify(toolSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <LandingNav focus="infusekit" />

      <main>
        <section className="ef-hero">
          <div className="ef-hero-glow" aria-hidden="true" />
          <div className="ef-wrap">
            <nav aria-label="Breadcrumb" className="ef-crumbs">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/edibles">Edibles</Link>
              <span aria-hidden="true">/</span>
              <span>Edible Dosage Calculator</span>
            </nav>
            <p className="ef-kicker">
              <span className="ef-free">Free tool</span> Instant cannabutter, oil and per-piece THC &amp; CBD math
            </p>
            <h1>Cannabis Edible Dosage Calculator</h1>
            <p className="ef-lede">
              Estimate THC and CBD milligrams for your whole infused butter or oil batch, each tablespoon, and every equal brownie, cookie, or snack before you bake.
            </p>
            <ul className="ef-hero-proof">
              <li><Check aria-hidden="true" />Works for flower, sugar trim, butter and oil</li>
              <li><Check aria-hidden="true" />Runs privately in your browser</li>
              <li><Check aria-hidden="true" />No account or sign-up</li>
            </ul>
          </div>
        </section>

        <section className="ef-wrap ef-tool" aria-label="Edible dosage calculator">
          <div className="ef-filters">
            <div className="ef-filter-group">
              <h2 className="ef-filter-title"><span>1</span>What are you starting with?</h2>
              <div className="ef-seg" role="group" aria-label="Calculator input mode">
                <button
                  type="button"
                  aria-pressed={mode === 'flower'}
                  onClick={() => { setMode('flower'); trackEvent('dosage_calc_mode', { mode: 'flower' }); }}
                  className={`ef-chip ef-chip-seg ${mode === 'flower' ? 'is-on' : ''}`}
                >
                  Flower or trim
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'infusion'}
                  onClick={() => { setMode('infusion'); trackEvent('dosage_calc_mode', { mode: 'infusion' }); }}
                  className={`ef-chip ef-chip-seg ${mode === 'infusion' ? 'is-on' : ''}`}
                >
                  Finished butter / oil
                </button>
              </div>
            </div>

            {mode === 'flower' ? (
              <>
                <div className="ef-filter-group">
                  <h2 className="ef-filter-title"><span>2</span>Flower or trim details</h2>
                  <div className="ef-est-inputs" style={{ gridTemplateColumns: '1fr', gap: '0.75rem' }}>
                    <label>
                      Amount of flower or trim (grams)
                      <input type="number" inputMode="decimal" min="0" step="0.5" value={grams} onChange={(e) => setGrams(e.target.value)} />
                    </label>
                    <label>
                      Estimated THC (%)
                      <input type="number" inputMode="decimal" min="0" max="100" step="0.5" value={thcPct} onChange={(e) => setThcPct(e.target.value)} />
                    </label>
                    <label>
                      Estimated CBD (%) <span>(optional)</span>
                      <input type="number" inputMode="decimal" min="0" max="100" step="0.5" value={cbdPct} onChange={(e) => setCbdPct(e.target.value)} />
                    </label>
                  </div>
                </div>

                <div className="ef-filter-group">
                  <h2 className="ef-filter-title"><span>3</span>Kitchen infusion efficiency</h2>
                  <div className="ef-chips">
                    {(['conservative', 'standard', 'precision'] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        aria-pressed={efficiency === k}
                        onClick={() => setEfficiency(k)}
                        className={`ef-chip ef-chip-diet ${efficiency === k ? 'is-on' : ''}`}
                      >
                        {efficiency === k && <Check aria-hidden="true" />}
                        {EFFICIENCY_RATES[k].label}
                      </button>
                    ))}
                  </div>
                  <p className="ef-fine" style={{ marginTop: '0.5rem' }}>{EFFICIENCY_RATES[efficiency].note}</p>
                </div>

                <div className="ef-filter-group">
                  <h2 className="ef-filter-title"><span>4</span>Butter / oil volume &amp; portions</h2>
                  <div className="ef-est-inputs" style={{ gridTemplateColumns: '1fr', gap: '0.75rem' }}>
                    <label>
                      Total infused butter or oil made (tbsp; 1 cup = 16 tbsp)
                      <input type="number" inputMode="decimal" min="0.5" step="0.5" value={batchTbsp} onChange={(e) => setBatchTbsp(e.target.value)} />
                    </label>
                    <label>
                      Tablespoons used in this recipe
                      <input type="number" inputMode="decimal" min="0" step="0.5" value={recipeTbsp} onChange={(e) => setRecipeTbsp(e.target.value)} />
                    </label>
                    <label>
                      Equal servings / pieces in the recipe
                      <input type="number" inputMode="numeric" min="1" step="1" value={servings} onChange={(e) => setServings(e.target.value)} />
                    </label>
                  </div>
                </div>
              </>
            ) : (
              <div className="ef-filter-group">
                <h2 className="ef-filter-title"><span>2</span>Infusion strength &amp; portions</h2>
                <div className="ef-est-inputs" style={{ gridTemplateColumns: '1fr', gap: '0.75rem' }}>
                  <label>
                    THC per tablespoon of your butter or oil (mg)
                    <input type="number" inputMode="decimal" min="0" step="1" value={knownThcPerTbsp} onChange={(e) => setKnownThcPerTbsp(e.target.value)} />
                  </label>
                  <label>
                    CBD per tablespoon (mg) <span>(optional)</span>
                    <input type="number" inputMode="decimal" min="0" step="1" value={knownCbdPerTbsp} onChange={(e) => setKnownCbdPerTbsp(e.target.value)} />
                  </label>
                  <label>
                    Tablespoons used in this recipe
                    <input type="number" inputMode="decimal" min="0" step="0.5" value={recipeTbsp} onChange={(e) => setRecipeTbsp(e.target.value)} />
                  </label>
                  <label>
                    Equal servings / pieces in the recipe
                    <input type="number" inputMode="numeric" min="1" step="1" value={servings} onChange={(e) => setServings(e.target.value)} />
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="ef-results">
            <section className="ef-estimator" aria-live="polite" style={{ marginTop: 0 }}>
              <div className="ef-est-head">
                <span className="ef-est-icon"><Calculator aria-hidden="true" /></span>
                <div>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0 }}>Your Estimated Edible Strength</h2>
                  <p style={{ margin: '0.25rem 0 0', opacity: 0.78 }}>
                    Calculated from your inputs for {calc.numServings} equal {calc.numServings === 1 ? 'serving' : 'servings'}.
                  </p>
                </div>
              </div>

              <div className="ef-est-results" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))' }}>
                <div className="ef-est-strong">
                  <span>Each equal piece ({calc.numServings} total)</span>
                  <b>≈ {fmt(calc.perServingThc)} mg THC</b>
                  {calc.perServingCbd > 0 && <small>≈ {fmt(calc.perServingCbd)} mg CBD</small>}
                </div>
                <div>
                  <span>Per tablespoon of butter / oil</span>
                  <b>≈ {fmt(calc.perTbspThc)} mg THC</b>
                  {calc.perTbspCbd > 0 && <small>≈ {fmt(calc.perTbspCbd)} mg CBD</small>}
                </div>
                <div>
                  <span>Total in this recipe</span>
                  <b>≈ {fmt(calc.recipeTotalThc)} mg THC</b>
                  {calc.recipeTotalCbd > 0 && <small>≈ {fmt(calc.recipeTotalCbd)} mg CBD</small>}
                </div>
                {mode === 'flower' && (
                  <div>
                    <span>Whole infused jar</span>
                    <b>≈ {fmt(calc.wholeBatchThc)} mg THC</b>
                    {calc.wholeBatchCbd > 0 && <small>≈ {fmt(calc.wholeBatchCbd)} mg CBD</small>}
                  </div>
                )}
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm font-semibold text-landing-green">{tier.name}</p>
                <p className="mt-1 text-sm text-white/75">{tier.detail}</p>
              </div>

              <p className="ef-fine" style={{ marginTop: '0.9rem' }}>
                For adults 21+ where cannabis is legal. Home estimates assume thorough mixing and equal portions and are not lab test results or medical advice. Always label infused butter, oils and edibles clearly and keep them out of reach of children and pets.
              </p>

              <div className="ef-est-cta" style={{ marginTop: '1.1rem' }}>
                <p>
                  <b>Want to save this batch and turn your pantry into custom recipes?</b> InfuseKit stores your butter and oil batches, guides every step with timers, and pairs them with vegan, keto, gluten-free and classic recipes. Start a <b>7-day free trial</b> on Yearly Pro.
                </p>
                <a
                  href={appStoreUrl('results')}
                  data-product-id="infusekit"
                  data-cta-location="edible-dosage-calculator:results"
                  rel="noopener"
                  className="ef-btn-lime"
                >
                  Start 7-day free trial in InfuseKit <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </section>

            <div className="ef-inline-cta" style={{ marginTop: '1.25rem' }}>
              <img src="/images/infusekit/infusekit-icon.webp" alt="InfuseKit app icon" width={56} height={56} />
              <div>
                <p className="ef-inline-title">Need a recipe that fits your diet right now?</p>
                <p>Filter 12 vegan, keto, paleo, gluten-free and allergy-friendly recipes with built-in per-piece strength estimates in our free browser finder.</p>
              </div>
              <Link to="/edible-recipe-finder" className="ef-btn-ghost">
                Open Edible Recipe Finder <ArrowRight aria-hidden="true" />
              </Link>
            </div>

            <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-xl font-bold text-white">Typical Flower vs. Trim Starting Numbers</h2>
              <p className="mt-2 text-sm text-white/70">
                If you grew your own harvest with MasterGrowbot AI and do not have a lab report, start with conservative numbers so your first batch never hits harder than expected.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse border border-white/15 text-left text-sm">
                  <thead>
                    <tr className="bg-white/5 text-landing-green">
                      <th className="border border-white/15 px-3 py-2">Material</th>
                      <th className="border border-white/15 px-3 py-2">Typical THC Estimate</th>
                      <th className="border border-white/15 px-3 py-2">Suggested Kitchen Efficiency</th>
                      <th className="border border-white/15 px-3 py-2">Best Culinary Use</th>
                    </tr>
                  </thead>
                  <tbody className="text-white/75">
                    <tr>
                      <td className="border border-white/15 px-3 py-2 font-medium text-white">Cured homegrown flower</td>
                      <td className="border border-white/15 px-3 py-2">15% to 22%</td>
                      <td className="border border-white/15 px-3 py-2">70% (Standard)</td>
                      <td className="border border-white/15 px-3 py-2">Small measured batches, brownies, dark chocolate bark</td>
                    </tr>
                    <tr>
                      <td className="border border-white/15 px-3 py-2 font-medium text-white">Airy popcorn buds (larf)</td>
                      <td className="border border-white/15 px-3 py-2">12% to 16%</td>
                      <td className="border border-white/15 px-3 py-2">70% (Standard)</td>
                      <td className="border border-white/15 px-3 py-2">Everyday coconut oil or cannabutter jars</td>
                    </tr>
                    <tr>
                      <td className="border border-white/15 px-3 py-2 font-medium text-white">Frosty sugar-leaf trim</td>
                      <td className="border border-white/15 px-3 py-2">6% to 10%</td>
                      <td className="border border-white/15 px-3 py-2">60% (Conservative)</td>
                      <td className="border border-white/15 px-3 py-2">Larger butter/olive oil batches for savory dishes and cookies</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-white/70">
                Just finished drying and curing? Read our complete{' '}
                <Link to="/grow-guides/what-to-do-after-cannabis-harvest-edibles-guide" className="text-landing-green underline">
                  post-harvest trim-to-edibles guide
                </Link>{' '}
                or browse all{' '}
                <Link to="/grow-guides" className="text-landing-green underline">
                  MasterGrowbot AI grow guides
                </Link>.
              </p>
            </section>
          </div>
        </section>

        <section className="ef-wrap ef-section" aria-labelledby="dc-tips-title">
          <p className="ef-kicker">Consistent batches</p>
          <h2 id="dc-tips-title" className="ef-h2">Three habits that make home dosing reliable</h2>
          <div className="grid gap-4 md:grid-cols-3 mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <Scale className="h-5 w-5 text-landing-green mb-3" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">Weigh and scoop evenly</h3>
              <p className="mt-2 text-sm text-white/70">Use a kitchen scale or 1-tablespoon cookie scoop so every cookie, bite, or brownie square carries the same share of infused fat.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <Droplets className="h-5 w-5 text-landing-green mb-3" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">Cut strong butter with plain fat</h3>
              <p className="mt-2 text-sm text-white/70">If your math shows 25+ mg per piece, swap half the infused butter or oil for regular uninfused butter or coconut oil to cut strength cleanly in half.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <ShieldCheck className="h-5 w-5 text-landing-green mb-3" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">Label every jar right away</h3>
              <p className="mt-2 text-sm text-white/70">Write the date, strain, fat type, and estimated mg per tablespoon on every container and store safely away from children and pets.</p>
            </div>
          </div>
        </section>

        <section className="ef-wrap ef-section" aria-labelledby="dc-faq-title">
          <p className="ef-kicker">Quick answers</p>
          <h2 id="dc-faq-title" className="ef-h2">Edible dosage math, answered</h2>
          <div className="ef-faq">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="ef-final">
          <div className="ef-wrap ef-final-inner">
            <img src="/images/infusekit/infusekit-icon.webp" alt="InfuseKit app icon" width={72} height={72} />
            <p className="ef-kicker"><Sparkles aria-hidden="true" />From the makers of MasterGrowbot AI</p>
            <h2 className="ef-h2">Save every batch and recipe <span>right on your iPhone.</span></h2>
            <p className="ef-sub">
              InfuseKit: Edibles Made Easy combines cannabutter and oil guides, pantry-to-recipe ideas, dietary filters, and saved THC &amp; CBD batch math in one private app. Free to download, with a 7-day free trial of Pro on the yearly plan.
            </p>
            <div className="ef-final-actions">
              <a
                href={appStoreUrl('final')}
                data-product-id="infusekit"
                data-cta-location="edible-dosage-calculator:final"
                rel="noopener"
                className="ef-btn-lime ef-btn-lg"
              >
                Download InfuseKit free <ArrowRight aria-hidden="true" />
              </a>
              <Link to="/edibles" className="ef-text-link">See how InfuseKit works</Link>
            </div>
            <p className="ef-fine">
              For adults 21+ where cannabis is legal. Estimates are based on your inputs, not laboratory testing or medical advice. Growing your own? Visit <Link to="/">MasterGrowbot AI</Link> or browse our <Link to="/grow-guides">grow guides</Link>.
            </p>
          </div>
        </section>

        <EdiblesCookbookShowcase />
      </main>

      <LandingFooter />
      <MobileDownloadBar product="infusekit" campaign="edible-dosage-calculator" />
    </div>
  );
}
