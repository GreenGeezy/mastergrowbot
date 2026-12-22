import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Calculator, Check, ChefHat, Clock, Leaf, RotateCcw, Sparkles, Users, X } from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import LandingNav from '@/components/landing/LandingNav';
import LandingFooter from '@/components/landing/LandingFooter';
import MobileDownloadBar from '@/components/landing/MobileDownloadBar';
import EdiblesCookbookShowcase from '@/components/landing/EdiblesCookbookShowcase';
import { trackEvent } from '@/lib/analytics';
import { ALLERGENS, DIETS, edibleRecipes, type Allergen, type Diet, type EdibleRecipe, type Infusion } from '@/data/edibleRecipes';
import '@/components/landing/premium.css';
import '@/components/landing/edible-finder.css';

// This tool runs entirely in the visitor's browser. It makes no network or AI calls.

const PAGE_URL = 'https://www.mastergrowbot.com/edible-recipe-finder';
const SITE = 'https://www.mastergrowbot.com';
const INFUSEKIT_APP_STORE = 'https://apps.apple.com/us/app/infusekit-edibles-made-easy/id6826289362';
const appStoreUrl = (content: string) => `${INFUSEKIT_APP_STORE}?pt=127859278&ct=web_edible_finder_${content}&mt=8&utm_source=website&utm_medium=organic&utm_campaign=edible-recipe-finder&utm_content=${content}`;

type InfusionFilter = 'any' | Infusion;
type StyleFilter = 'any' | 'sweet' | 'savory' | 'noBake';

const dietLabel = Object.fromEntries(DIETS.map((d) => [d.key, d.label])) as Record<Diet, string>;
const allergenLabel = Object.fromEntries(ALLERGENS.map((a) => [a.key, a.label])) as Record<Allergen, string>;

const faqs: [string, string][] = [
  ['What are the easiest cannabis edibles to make at home?', 'No-bake recipes are the easiest. Crispy rice treats, dark chocolate bark and peanut butter oat bites need no oven and only a few ingredients. For a first baked edible, one-bowl cannabutter brownies are the most forgiving.'],
  ['How do I make vegan or dairy-free edibles?', 'Use cannabis-infused coconut oil instead of cannabutter, flax eggs (1 tbsp ground flaxseed plus 3 tbsp water) instead of eggs, oat milk instead of dairy milk, and chocolate labeled dairy-free. The vegan brownies, vegan double chocolate cookies, chocolate bark, oat bites and chia pudding in this finder are all vegan.'],
  ['Can I make gluten-free cannabis edibles?', 'Yes. Use a 1:1 gluten-free baking flour that contains xanthan gum, oats labeled gluten-free, and check cereals for barley malt. Chocolate bark, chia pudding, oat bites, egg bites and the gluten-free chocolate chip cookies are gluten-free as written.'],
  ['Are there keto cannabis edible recipes?', 'Coconut chia pudding sweetened with monk fruit and bacon and cheese egg bites are both keto as written. Both use infused fat, so they fit naturally into a high-fat, low-carb diet.'],
  ['How do I estimate the THC in each piece of an edible?', 'Multiply the THC per tablespoon of your infused butter or oil by the tablespoons the recipe uses, then divide by the number of equal pieces. Mix thoroughly and cut evenly so each piece matches. This is an estimate based on your numbers, not a lab result. The InfuseKit app can calculate it from your flower or product label.'],
];

function round(n: number) {
  return n >= 100 ? Math.round(n).toString() : (Math.round(n * 10) / 10).toString();
}

function Chip({ active, onClick, children, tone = 'diet' }: { active: boolean; onClick: () => void; children: ReactNode; tone?: 'diet' | 'avoid' | 'seg' }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`ef-chip ef-chip-${tone} ${active ? 'is-on' : ''}`}>
      {tone === 'avoid' && active ? <X aria-hidden="true" /> : tone === 'diet' && active ? <Check aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

function RecipeModal({ recipe, onClose }: { recipe: EdibleRecipe; onClose: () => void }) {
  const [thcPerTbsp, setThcPerTbsp] = useState('');
  const [cbdPerTbsp, setCbdPerTbsp] = useState('');
  const closeRef = useRef<HTMLButtonElement>(null);
  const tracked = useRef(false);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  const thc = parseFloat(thcPerTbsp);
  const cbd = parseFloat(cbdPerTbsp);
  const hasThc = Number.isFinite(thc) && thc > 0;
  const hasCbd = Number.isFinite(cbd) && cbd > 0;
  useEffect(() => {
    if ((hasThc || hasCbd) && !tracked.current) { tracked.current = true; trackEvent('edible_finder_estimate', { recipe: recipe.slug }); }
  }, [hasThc, hasCbd, recipe.slug]);

  return (
    <div className="ef-modal-backdrop" onClick={onClose}>
      <div className="ef-modal" role="dialog" aria-modal="true" aria-labelledby="ef-modal-title" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="ef-modal-close" onClick={onClose} aria-label="Close recipe"><X aria-hidden="true" /></button>
        <div className="ef-modal-hero">
          <img src={recipe.image} alt={recipe.imageAlt} width={480} height={480} />
          <div>
            <p className="ef-kicker">{recipe.noBake ? 'No-bake' : recipe.style === 'savory' ? 'Savory' : 'Sweet'} edible</p>
            <h2 id="ef-modal-title">{recipe.name}</h2>
            <p className="ef-modal-summary">{recipe.summary}</p>
            <div className="ef-meta">
              <span><Clock aria-hidden="true" />{recipe.timeLabel}</span>
              <span><Users aria-hidden="true" />{recipe.servings} {recipe.servingLabel}</span>
              <span><Leaf aria-hidden="true" />{recipe.infusionLabel}</span>
            </div>
            <div className="ef-badges">
              {recipe.diets.map((d) => <span key={d} className="ef-badge">{dietLabel[d]}</span>)}
            </div>
          </div>
        </div>

        <div className="ef-modal-body">
          <div className="ef-allergen-row">
            <strong>Contains:</strong> {recipe.contains.length ? recipe.contains.map((a) => allergenLabel[a]).join(', ') : 'none of the major allergens listed'}
          </div>
          {recipe.labelCheck && <p className="ef-label-check"><AlertTriangle aria-hidden="true" />{recipe.labelCheck}</p>}

          <div className="ef-columns">
            <section>
              <h3>Ingredients</h3>
              <ul className="ef-ingredients">{recipe.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
            </section>
            <section>
              <h3>Steps</h3>
              <ol className="ef-steps">{recipe.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              {recipe.swaps.length > 0 && (
                <div className="ef-swaps"><h4>Swaps and tips</h4><ul>{recipe.swaps.map((s) => <li key={s}>{s}</li>)}</ul></div>
              )}
            </section>
          </div>

          <section className="ef-estimator" aria-labelledby="ef-est-title">
            <div className="ef-est-head">
              <span className="ef-est-icon"><Calculator aria-hidden="true" /></span>
              <div>
                <h3 id="ef-est-title">Strength estimator</h3>
                <p>Enter the THC or CBD in one tablespoon of your infused {recipe.infusion === 'oil' ? 'oil' : 'butter'}. This recipe uses {recipe.infusionLabel.replace(/ cannabutter| cannabis coconut oil/, '')}.</p>
              </div>
            </div>
            <div className="ef-est-inputs">
              <label>THC, mg per tbsp<input inputMode="decimal" type="number" min="0" step="any" placeholder="e.g. 40" value={thcPerTbsp} onChange={(e) => setThcPerTbsp(e.target.value)} /></label>
              <label>CBD, mg per tbsp <span>(optional)</span><input inputMode="decimal" type="number" min="0" step="any" placeholder="e.g. 0" value={cbdPerTbsp} onChange={(e) => setCbdPerTbsp(e.target.value)} /></label>
            </div>
            <div className="ef-est-results" aria-live="polite">
              <div><span>Whole batch</span><b>{hasThc ? `${round(thc * recipe.infusionTbsp)} mg THC` : 'Add your number'}</b>{hasCbd && <small>{round(cbd * recipe.infusionTbsp)} mg CBD</small>}</div>
              <div className="ef-est-strong"><span>Each of {recipe.servings} {recipe.servingLabel}</span><b>{hasThc ? `≈ ${round((thc * recipe.infusionTbsp) / recipe.servings)} mg THC` : 'Add your number'}</b>{hasCbd && <small>≈ {round((cbd * recipe.infusionTbsp) / recipe.servings)} mg CBD</small>}</div>
            </div>
            <p className="ef-fine">Estimates assume the infusion is mixed evenly and portions are equal. Not a lab result or a consumption recommendation.</p>
            <div className="ef-est-cta">
              <p><b>Don’t know your number?</b> Use our free <Link to="/edible-dosage-calculator" onClick={onClose} style={{ color: '#c8f31d', textDecoration: 'underline' }}>Edible Dosage Calculator</Link> to estimate mg per tbsp from your flower, or let InfuseKit save every batch.</p>
              <a href={appStoreUrl('estimator')} data-product-id="infusekit" data-cta-location="edible-recipe-finder:estimator" rel="noopener" className="ef-btn-lime">Get InfuseKit free <ArrowRight aria-hidden="true" /></a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function EdibleRecipeFinder() {
  const [diets, setDiets] = useState<Diet[]>([]);
  const [avoid, setAvoid] = useState<Allergen[]>([]);
  const [infusion, setInfusion] = useState<InfusionFilter>('any');
  const [style, setStyle] = useState<StyleFilter>('any');
  const [open, setOpen] = useState<EdibleRecipe | null>(null);

  const toggle = <T,>(list: T[], value: T, set: (v: T[]) => void, name: string) => {
    const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
    set(next);
    trackEvent('edible_finder_filter', { filter: name, value: String(value), active: next.includes(value) });
  };

  const results = useMemo(() => edibleRecipes.filter((r) =>
    diets.every((d) => r.diets.includes(d)) &&
    avoid.every((a) => !r.contains.includes(a)) &&
    (infusion === 'any' || r.worksWith.includes(infusion)) &&
    (style === 'any' || (style === 'noBake' ? r.noBake : r.style === style))
  ), [diets, avoid, infusion, style]);

  const filtersOn = diets.length + avoid.length + (infusion !== 'any' ? 1 : 0) + (style !== 'any' ? 1 : 0);
  const reset = () => { setDiets([]); setAvoid([]); setInfusion('any'); setStyle('any'); };
  const openRecipe = (r: EdibleRecipe) => { setOpen(r); trackEvent('edible_finder_open_recipe', { recipe: r.slug }); };

  const toolSchema = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Cannabis Edible Recipe Finder', url: PAGE_URL,
    applicationCategory: 'LifestyleApplication', operatingSystem: 'Any (web browser)',
    description: 'Free tool that finds cannabis edible recipes for vegan, vegetarian, keto, paleo, gluten-free and dairy-free diets and filters out common allergens.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'MasterGrowbot AI', url: SITE },
  };
  const dietSchema: Partial<Record<Diet, string>> = { vegan: 'https://schema.org/VeganDiet', vegetarian: 'https://schema.org/VegetarianDiet', glutenFree: 'https://schema.org/GlutenFreeDiet' };
  const recipeListSchema = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Cannabis edible recipes by diet',
    itemListElement: edibleRecipes.map((r, i) => ({
      '@type': 'ListItem', position: i + 1, url: `${PAGE_URL}#${r.slug}`,
      item: {
        '@type': 'Recipe', name: r.name, description: r.summary, image: `${SITE}${r.image}`,
        recipeYield: `${r.servings} ${r.servingLabel}`, totalTime: `PT${r.minutes}M`,
        recipeCategory: r.style === 'savory' ? 'Savory edible' : 'Dessert edible',
        recipeCuisine: r.cuisine,
        keywords: r.keywords,
        nutrition: { '@type': 'NutritionInformation', calories: r.caloriesPerServing },
        recipeIngredient: r.ingredients,
        recipeInstructions: r.steps.map((text, stepIndex) => ({
          '@type': 'HowToStep',
          name: `Step ${stepIndex + 1}`,
          text,
          url: `${PAGE_URL}#${r.slug}-step-${stepIndex + 1}`,
          image: `${SITE}${r.image}`,
        })),
        suitableForDiet: r.diets.map((d) => dietSchema[d]).filter(Boolean),
        author: { '@type': 'Organization', name: 'MasterGrowbot AI' },
      },
    })),
  };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Edible Recipe Finder', item: PAGE_URL },
  ] };

  return (
    <div className="premium-site ef-page min-h-screen text-white">
      <SEOHead
        title="Cannabis Edible Recipe Finder | MasterGrowbot AI"
        description="Free cannabis edible recipe finder. Filter by vegan, keto, gluten-free or dairy-free and skip your allergens. Then try InfuseKit, the edibles app."
        canonicalUrl={PAGE_URL}
        ogImage={`${SITE}/images/edible-recipes/edible-recipe-finder-og.jpg`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(toolSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(recipeListSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <LandingNav focus="infusekit" />

      <main>
        <section className="ef-hero">
          <div className="ef-hero-glow" aria-hidden="true" />
          <div className="ef-wrap">
            <nav aria-label="Breadcrumb" className="ef-crumbs"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>Edible Recipe Finder</span></nav>
            <p className="ef-kicker"><span className="ef-free">Free tool</span> For vegan, keto, gluten-free and allergy-friendly kitchens</p>
            <h1>Cannabis Edible Recipe Finder</h1>
            <p className="ef-lede">Pick your diet, tap the ingredients you avoid, and get edible recipes that fit. Every recipe has clear steps, easy swaps and a built-in strength estimator.</p>
            <ul className="ef-hero-proof">
              <li><Check aria-hidden="true" />{edibleRecipes.length} sweet and savory recipes</li>
              <li><Check aria-hidden="true" />Runs in your browser, nothing saved</li>
              <li><Check aria-hidden="true" />No sign-up</li>
            </ul>
          </div>
        </section>

        <section className="ef-wrap ef-tool" aria-label="Recipe finder">
          <aside className="ef-filters" aria-label="Filters">
            <div className="ef-filter-group">
              <h2 className="ef-filter-title"><span>1</span>Your diet</h2>
              <div className="ef-chips">{DIETS.map((d) => <Chip key={d.key} active={diets.includes(d.key)} onClick={() => toggle(diets, d.key, setDiets, 'diet')}>{d.label}</Chip>)}</div>
            </div>
            <div className="ef-filter-group">
              <h2 className="ef-filter-title"><span>2</span>Leave out</h2>
              <div className="ef-chips">{ALLERGENS.map((a) => <Chip key={a.key} tone="avoid" active={avoid.includes(a.key)} onClick={() => toggle(avoid, a.key, setAvoid, 'avoid')}>{a.label}</Chip>)}</div>
            </div>
            <div className="ef-filter-group">
              <h2 className="ef-filter-title"><span>3</span>You have</h2>
              <div className="ef-seg" role="group" aria-label="Infusion you have">
                {([['any', 'Either'], ['butter', 'Cannabutter'], ['oil', 'Cannabis oil']] as const).map(([k, l]) => <Chip key={k} tone="seg" active={infusion === k} onClick={() => { setInfusion(k); trackEvent('edible_finder_filter', { filter: 'infusion', value: k }); }}>{l}</Chip>)}
              </div>
            </div>
            <div className="ef-filter-group">
              <h2 className="ef-filter-title"><span>4</span>Craving</h2>
              <div className="ef-seg" role="group" aria-label="Craving">
                {([['any', 'Anything'], ['sweet', 'Sweet'], ['savory', 'Savory'], ['noBake', 'No-bake']] as const).map(([k, l]) => <Chip key={k} tone="seg" active={style === k} onClick={() => { setStyle(k); trackEvent('edible_finder_filter', { filter: 'style', value: k }); }}>{l}</Chip>)}
              </div>
            </div>
            {filtersOn > 0 && <button type="button" className="ef-reset" onClick={reset}><RotateCcw aria-hidden="true" />Clear all filters</button>}
            <a href="#ef-results" className="ef-jump">Show {results.length} {results.length === 1 ? 'recipe' : 'recipes'} <ArrowRight aria-hidden="true" /></a>
          </aside>

          <div className="ef-results" id="ef-results">
            <div className="ef-results-head" aria-live="polite">
              <p><b>{results.length}</b> {results.length === 1 ? 'recipe fits' : 'recipes fit'}{filtersOn > 0 ? ' your filters' : ''}</p>
              {(diets.length > 0 || avoid.length > 0) && (
                <div className="ef-active">
                  {diets.map((d) => <span key={d} className="ef-active-diet">{dietLabel[d]}</span>)}
                  {avoid.map((a) => <span key={a} className="ef-active-avoid">No {allergenLabel[a].toLowerCase()}</span>)}
                </div>
              )}
            </div>

            {results.length > 0 ? (
              <div className="ef-grid">
                {results.map((r) => (
                  <button key={r.slug} type="button" className="ef-card" onClick={() => openRecipe(r)} aria-label={`Open recipe: ${r.name}`}>
                    <span className="ef-card-img"><img src={r.image} alt="" width={480} height={480} loading="lazy" /></span>
                    <span className="ef-card-body">
                      <span className="ef-card-title">{r.name}</span>
                      <span className="ef-card-meta"><span><Clock aria-hidden="true" />{r.timeLabel}</span><span><Users aria-hidden="true" />{r.servings} {r.servingLabel}</span></span>
                      <span className="ef-card-badges">
                        {r.noBake && <span className="ef-badge ef-badge-lime">No-bake</span>}
                        {r.diets.slice(0, 3).map((d) => <span key={d} className="ef-badge">{dietLabel[d]}</span>)}
                      </span>
                      <span className="ef-card-cta">View recipe <ArrowRight aria-hidden="true" /></span>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="ef-empty">
                <ChefHat aria-hidden="true" />
                <h2>No exact match in our recipe set yet</h2>
                <p>Try removing a filter, or let InfuseKit build a custom recipe for your exact diet and allergies from what is already in your pantry.</p>
                <div className="ef-empty-actions">
                  <button type="button" className="ef-btn-ghost" onClick={reset}><RotateCcw aria-hidden="true" />Clear filters</button>
                  <a href={appStoreUrl('no-results')} data-product-id="infusekit" data-cta-location="edible-recipe-finder:no-results" rel="noopener" className="ef-btn-lime">Get a custom recipe in InfuseKit <ArrowRight aria-hidden="true" /></a>
                </div>
              </div>
            )}

            <div className="ef-inline-cta">
              <img src="/images/infusekit/infusekit-icon.webp" alt="" width={56} height={56} />
              <div>
                <p className="ef-inline-title">Want recipes made for your pantry?</p>
                <p>InfuseKit Pro turns a photo of your ingredients into custom edible recipes that respect your diet, with batch estimates saved to your kitchen.</p>
              </div>
              <a href={appStoreUrl('inline')} data-product-id="infusekit" data-cta-location="edible-recipe-finder:inline" rel="noopener" className="ef-btn-lime">Try it free <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="ef-wrap ef-section" aria-labelledby="ef-faq-title">
          <p className="ef-kicker">Quick answers</p>
          <h2 id="ef-faq-title" className="ef-h2">Edibles for every diet, answered</h2>
          <div className="ef-faq">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="ef-wrap ef-section" aria-labelledby="ef-index-title">
          <p className="ef-kicker">Recipe index</p>
          <h2 id="ef-index-title" className="ef-h2">All cannabis edible recipes</h2>
          <p className="ef-sub">Every recipe lists its infusion amount, equal portions, allergens and the diets it fits.</p>
          <div className="ef-index">
            {edibleRecipes.map((r) => (
              <details key={r.slug} id={r.slug} className="ef-index-item">
                <summary>
                  <img src={r.image} alt={r.imageAlt} width={480} height={480} loading="lazy" />
                  <span>
                    <span className="ef-index-name">{r.name}</span>
                    <span className="ef-index-meta">{r.diets.length ? r.diets.map((d) => dietLabel[d]).join(' · ') : 'Contains gelatin'} · {r.servings} {r.servingLabel} · {r.timeLabel}</span>
                  </span>
                </summary>
                <div className="ef-index-body">
                  <p>{r.summary} Uses {r.infusionLabel}. Contains: {r.contains.length ? r.contains.map((a) => allergenLabel[a].toLowerCase()).join(', ') : 'none of the major allergens listed'}.{r.labelCheck ? ` ${r.labelCheck}` : ''}</p>
                  <h3>Ingredients</h3>
                  <ul>{r.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
                  <h3>Steps</h3>
                  <ol>{r.steps.map((s, stepIndex) => <li key={s} id={`${r.slug}-step-${stepIndex + 1}`}>{s}</li>)}</ol>
                  <button type="button" className="ef-btn-ghost" onClick={() => openRecipe(r)}><Calculator aria-hidden="true" />Estimate strength per piece</button>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="ef-final">
          <div className="ef-wrap ef-final-inner">
            <img src="/images/infusekit/infusekit-icon.webp" alt="InfuseKit app icon" width={72} height={72} />
            <p className="ef-kicker"><Sparkles aria-hidden="true" />From the makers of MasterGrowbot AI</p>
            <h2 className="ef-h2">Every recipe, guide and batch estimate <span>in your pocket.</span></h2>
            <p className="ef-sub">InfuseKit is the edibles app for iPhone and iPad: cannabutter and oil guides, recipes for your diet, and THC and CBD estimates for every batch. Free to download, with a 7-day free trial of Pro on the yearly plan.</p>
            <div className="ef-final-actions">
              <a href={appStoreUrl('final')} data-product-id="infusekit" data-cta-location="edible-recipe-finder:final" rel="noopener" className="ef-btn-lime ef-btn-lg">Download InfuseKit free <ArrowRight aria-hidden="true" /></a>
              <Link to="/edible-dosage-calculator" className="ef-text-link">Open Edible Dosage Calculator</Link>
              <Link to="/edibles" className="ef-text-link">See how InfuseKit works</Link>
            </div>
            <p className="ef-fine">For adults 21+ where cannabis is legal. Recipes list common allergens but cannot rule out cross-contact, so read every label. Estimates are not lab results or medical advice. Label edibles clearly and store them away from children and pets. Growing your own? Browse our <Link to="/grow-guides">grow guides</Link>.</p>
          </div>
        </section>

        <EdiblesCookbookShowcase />
      </main>

      <LandingFooter />
      <MobileDownloadBar product="infusekit" campaign="edible-recipe-finder" />
      {open && <RecipeModal recipe={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
