import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowDown, ArrowRight, Check, Minus } from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import LandingNav from '@/components/landing/LandingNav';
import LandingFooter from '@/components/landing/LandingFooter';
import MobileDownloadBar from '@/components/landing/MobileDownloadBar';
import { VPD_APP_STORE_BASE_URL, playStoreUrl } from '@/components/landing/ctaLinks';
import VpdDial, { useGlide } from '@/components/vpd-app/VpdDial';
import { VPD_TRIAL_TERMS, VpdPhone, VpdQr, VpdStoreButton, useIsAndroid } from '@/components/vpd-app/VpdAppParts';
import { VPD_ZONES, leafVpd, solveHumidity, zoneStatus, type VpdStage } from '@/components/vpd-app/vpdMath';
import { trackEvent } from '@/lib/analytics';
import '@/components/landing/premium.css';

const PAGE_URL = 'https://www.mastergrowbot.com/vpd-app';
const OG_IMAGE = 'https://www.mastergrowbot.com/images/vpd-app/vpd-app-og.jpg';
const CAMPAIGN = 'vpd-app';

const features = [
  { screen: 'fix', kicker: 'Exact fix', title: 'Stop guessing which knob to turn.', text: 'Most VPD charts stop at the number. This tells you the move: aim for 63% humidity, or warm the tent to 82°F. Tap to preview the change before you touch your humidifier.', alt: 'VPD Calculator AI showing a 63% target humidity and a button to try it' },
  { screen: 'rooms', kicker: 'Every tent', title: 'See every space side by side.', text: 'Seedlings in one tent, flowers in another. Each space keeps its own readings, so you know which one needs you first.', alt: 'VPD Calculator AI comparing leaf VPD in two rooms' },
  { screen: 'week', kicker: 'Week in zone', title: 'Know if your room is really dialed in.', text: 'One good reading is luck. Your week in zone shows how many readings landed where they should, and which days drifted.', alt: 'VPD Calculator AI week chart with five of seven readings in zone' },
  { screen: 'ai', kicker: 'AI insights', title: 'Find out what moved your VPD.', text: 'Was it the heat or the humidity? AI explains the change in plain words, using only the numbers you entered, and shows the reading behind every claim.', alt: 'VPD Calculator AI sample recap explaining a drop in leaf VPD' },
  { screen: 'map', kicker: 'VPD map', title: 'The VPD chart, made for your stage.', text: 'Every temperature and humidity pair on one map, shaded for your target zone. Tap any square to see what it would do.', alt: 'VPD chart in VPD Calculator AI shaded by temperature and humidity' },
  { screen: 'night', kicker: 'Lights-off view', title: 'Check the tent in the dark.', text: 'Dim green on black for the dark period, so you can log a reading without a bright white screen in your grow space.', alt: 'Lights-off view in VPD Calculator AI with dim green text on black' },
] as const;

const compare: [string, boolean | string, boolean][] = [
  ['Leaf VPD with stage targets', true, true],
  ['Humidity and temperature fix', true, true],
  ['Saves every reading', false, true],
  ['Compares all your tents and rooms', false, true],
  ['Week in zone recap', false, true],
  ['AI explains what changed', false, true],
  ['Works offline in the grow room', false, true],
  ['PPFD, DLI and lux tool', 'Separate page', true],
  ['CSV export of your log', false, true],
];

const faqs = [
  ['What does VPD Calculator AI do?', 'You enter your air temperature and relative humidity. The app shows your leaf VPD, the target zone for your growth stage, and the exact humidity or temperature that brings you back in range. It also saves readings, compares spaces, recaps your week and explains what changed.'],
  ['Is it free?', 'The app is free to download and needs a subscription to use. Eligible new subscribers start with 3 days free, then pay $29.99 per year or $3.99 per week. Prices are U.S. App Store prices and may vary by region.'],
  ['What happens if I cancel during the trial?', 'You are not charged as long as you cancel at least 24 hours before the 3-day trial ends. Cancel in iPhone Settings, under your Apple Account, then Subscriptions.'],
  ['Do I need special hardware?', 'No. Any basic thermometer and hygrometer works. You type in the two readings. If you have an infrared thermometer, you can add leaf temperature for a more precise result.'],
  ['Why pay when there is a free VPD calculator on this site?', 'The free web calculator is great for a one-time check. The app is for running a grow: it remembers every reading, keeps each tent separate, works offline, and shows whether your room stays in zone over the week.'],
  ['Where do my readings go?', 'They stay on your iPhone. There is no account, no ads and no cross-app tracking. AI insights are optional and ask first. They send numbers only, never room names, notes or location.'],
  ['Is there an Android version?', 'VPD Calculator AI is available on iPhone only today. On Android, use the free web VPD calculator, or get MasterGrowbot AI on Google Play.'],
] as const;

const statusCopy = { humid: 'Too humid', in: 'In zone', dry: 'Too dry' } as const;

/** Counts from a dry room down to the reading on the phone screen once, when the page opens. */
function HeroReadout() {
  const [target, setTarget] = useState(1.24);
  const shown = useGlide(target, target === 1.24 ? 2200 : 1);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTarget(1.92);
    const timer = window.setTimeout(() => setTarget(1.24), 500);
    return () => window.clearTimeout(timer);
  }, []);
  const status = zoneStatus(shown, 'flower');
  return (
    <div className={`vpa-chip vpa-chip-a is-${status}`} aria-hidden="true">
      <small>Leaf VPD</small>
      <b>{shown.toFixed(2)}<i>kPa</i></b>
      <span>{statusCopy[status]}</span>
    </div>
  );
}

function LiveDemo() {
  const [stage, setStage] = useState<VpdStage>('veg');
  const [temp, setTemp] = useState(77);
  const [rh, setRh] = useState(44);
  const used = useRef(false);
  const vpd = leafVpd(temp, rh);
  const status = zoneStatus(vpd, stage);
  const fix = solveHumidity(temp, stage);
  const delta = fix ? fix.best - rh : 0;
  const touch = () => {
    if (used.current) return;
    used.current = true;
    trackEvent('vpd_app_demo_used', { product_id: 'vpd-calculator-ai' });
  };
  return (
    <div className="vpa-demo">
      <div className="vpa-demo-controls">
        <div className="vpa-seg" role="group" aria-label="Growth stage">
          {(Object.keys(VPD_ZONES) as VpdStage[]).map((key) => (
            <button key={key} type="button" aria-pressed={stage === key} onClick={() => { touch(); setStage(key); }}>{VPD_ZONES[key].label}</button>
          ))}
        </div>
        <label className="vpa-range">
          <span>Air temperature <b>{temp}°F</b></span>
          <input type="range" min={65} max={92} value={temp} onChange={(e) => { touch(); setTemp(Number(e.target.value)); }} />
        </label>
        <label className="vpa-range">
          <span>Relative humidity <b>{rh}%</b></span>
          <input type="range" min={20} max={95} value={rh} onChange={(e) => { touch(); setRh(Number(e.target.value)); }} />
        </label>
        <div className="vpa-move">
          <small>Your move</small>
          {!fix ? (
            <p>No humidity reaches this zone at {temp}°F. Change the temperature first.</p>
          ) : status === 'in' ? (
            <p><b>Hold steady.</b> Anything from {fix.min} to {fix.max}% keeps you in zone.</p>
          ) : (
            <>
              <p><b>{fix.best}% humidity.</b> {delta > 0 ? 'Raise' : 'Lower'} it about {Math.abs(delta)} points. {fix.min} to {fix.max}% is in zone.</p>
              <button type="button" onClick={() => { touch(); setRh(fix.best); }}>Try {fix.best}%</button>
            </>
          )}
        </div>
      </div>
      <div className="vpa-demo-dial">
        <span className={`vpa-status is-${status}`} role="status">{statusCopy[status]} for {VPD_ZONES[stage].label.toLowerCase()}</span>
        <VpdDial vpd={vpd} stage={stage} />
        <p>Target {VPD_ZONES[stage].lo.toFixed(1)} to {VPD_ZONES[stage].hi.toFixed(1)} kPa. Leaf set 1.8°F below air.</p>
      </div>
    </div>
  );
}

function FeatureStory() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(items.current.indexOf(e.target as HTMLElement)); }),
      { rootMargin: '-48% 0px -48% 0px' },
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="vpa-story">
      <div className="vpa-story-stage" aria-hidden="true">
        <div className="vpa-phone">
          {features.map((f, i) => <img key={f.screen} src={`/images/vpd-app/vpd-${f.screen}.webp`} width={640} height={1385} alt="" loading="lazy" decoding="async" className={i === active ? 'is-on' : undefined} />)}
        </div>
      </div>
      <div className="vpa-story-list">
        {features.map((f, i) => (
          <article key={f.screen} ref={(el) => { items.current[i] = el; }} className={i === active ? 'is-on' : undefined}>
            <p className="vpa-eyebrow">{f.kicker}</p>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <VpdPhone screen={f.screen} alt={f.alt} />
          </article>
        ))}
      </div>
    </div>
  );
}

const Cell = ({ value }: { value: boolean | string }) =>
  typeof value === 'string' ? <span>{value}</span> : value ? <Check aria-label="Yes" /> : <Minus aria-label="No" />;

export default function VpdApp() {
  const android = useIsAndroid();

  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, []);

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'VPD Calculator AI',
    description: 'VPD calculator app for iPhone with leaf VPD, growth stage zones, the exact humidity fix, multi-tent tracking and optional AI insights.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'iOS 15.0+',
    image: OG_IMAGE,
    offers: [
      { '@type': 'Offer', price: '29.99', priceCurrency: 'USD', description: 'Pro yearly, 3-day free trial for eligible new subscribers' },
      { '@type': 'Offer', price: '3.99', priceCurrency: 'USD', description: 'Pro weekly, 3-day free trial for eligible new subscribers' },
    ],
    downloadUrl: VPD_APP_STORE_BASE_URL,
    url: PAGE_URL,
    publisher: { '@type': 'Organization', name: 'MasterGrowbot AI', url: 'https://www.mastergrowbot.com' },
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mastergrowbot.com/' },
      { '@type': 'ListItem', position: 2, name: 'VPD Calculator App', item: PAGE_URL },
    ],
  };

  return (
    <div className="premium-site vpa-page min-h-screen text-white">
      <SEOHead
        title="VPD Calculator App for iPhone | MasterGrowbot AI"
        description="Get the VPD calculator app that shows your leaf VPD and the exact humidity fix. Track every tent on iPhone. Start your 3-day free trial."
        canonicalUrl={PAGE_URL}
        ogImage={OG_IMAGE}
      />
      <Helmet>
        <meta name="apple-itunes-app" content="app-id=6847759501" />
        <script type="application/ld+json">{JSON.stringify(appSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <LandingNav focus="vpd" />

      <main>
        <section className="vpa-hero">
          <picture className="vpa-hero-bg" aria-hidden="true">
            <source media="(max-width: 767px)" srcSet="/images/vpd-app/greenhouse-mobile.webp" />
            <img src="/images/vpd-app/greenhouse.webp" width={1344} height={756} alt="" />
          </picture>
          <div className="vpa-wrap vpa-hero-grid">
            <div className="vpa-hero-copy">
              <p className="vpa-eyebrow"><span className="vpa-new">New</span>VPD Calculator AI for iPhone</p>
              <h1>The VPD calculator app that <em>gives you the fix.</em></h1>
              <p className="vpa-lede">Enter temperature and humidity. In seconds you know your leaf VPD, whether it suits your stage, and the exact humidity to aim for.</p>
              {android ? (
                <div className="vpa-android">
                  <p>VPD Calculator AI is on iPhone today. On Android, you can still:</p>
                  <a className="vpa-store" href={playStoreUrl(CAMPAIGN)} data-cta-location="vpd-app-hero:android"><span className="vpa-store-text"><b>Get MasterGrowbot AI</b><small>Google Play</small></span></a>
                  <Link to="/vpd-calculator" className="vpa-more">Use the free web VPD calculator <ArrowRight aria-hidden="true" /></Link>
                </div>
              ) : (
                <>
                  <div className="vpa-hero-buy">
                    <VpdStoreButton campaign={CAMPAIGN} location="vpd-app-hero" />
                    <a className="vpa-more" href="#try">Try it right here <ArrowDown aria-hidden="true" /></a>
                  </div>
                  <p className="vpa-terms">{VPD_TRIAL_TERMS}</p>
                </>
              )}
              <div className="vpa-hero-scan"><VpdQr size={104}><b>On a computer?</b> Scan with your iPhone camera to open it on the App Store.</VpdQr></div>
            </div>
            <div className="vpa-hero-visual">
              <svg className="vpa-halo" viewBox="0 0 400 400" aria-hidden="true"><path pathLength="100" d="M72 328A182 182 0 1 1 328 328" /><path className="is-zone" pathLength="100" d="M138 29A182 182 0 0 1 262 29" /></svg>
              <VpdPhone screen="dial" eager alt="VPD Calculator AI on iPhone showing leaf VPD of 1.24 kPa, in zone for flower" />
              <HeroReadout />
              <div className="vpa-chip vpa-chip-b" aria-hidden="true"><small>Your move</small><b>44 to 56%</b><span>humidity keeps you in zone</span></div>
            </div>
          </div>
        </section>

        <section id="try" className="vpa-section vpa-light" aria-labelledby="vpa-try-title">
          <div className="vpa-wrap">
            <div className="vpa-head">
              <h2 id="vpa-try-title">Your room is off. <em>Go fix it.</em></h2>
              <p>Move the sliders to match your space, then tap the suggested humidity and watch the needle land in the zone.</p>
            </div>
            <LiveDemo />
            <div className="vpa-demo-cta">
              <p>That was one check. The app remembers every one, for every tent.</p>
              <VpdStoreButton campaign={CAMPAIGN} location="vpd-app-demo" label="Get it on my iPhone" />
            </div>
          </div>
        </section>

        <section className="vpa-section vpa-stakes" aria-labelledby="vpa-stakes-title">
          <div className="vpa-wrap">
            <h2 id="vpa-stakes-title">Same temperature. <em>Very different plants.</em></h2>
            <div className="vpa-stakes-row">
              <article className="is-humid"><b>Too humid</b><p>Plants barely drink. Growth slows, and damp, still air invites mold.</p></article>
              <article className="is-in"><b>In zone</b><p>Water and nutrients keep moving. Your plants get on with growing.</p></article>
              <article className="is-dry"><b>Too dry</b><p>Leaves lose water faster than roots replace it. Edges curl and crisp.</p></article>
            </div>
            <p className="vpa-note">A thermometer alone will not show you the difference. VPD will. <Link to="/grow-guides/cannabis-vpd-guide">Read the VPD guide</Link></p>
          </div>
        </section>

        <section className="vpa-section" aria-labelledby="vpa-story-title">
          <div className="vpa-wrap">
            <h2 id="vpa-story-title" className="vpa-story-title">Built for the minute you spend <em>standing in the tent.</em></h2>
            <FeatureStory />
            <p className="vpa-note">Real app screens, shown with example readings.</p>
          </div>
        </section>

        <section className="vpa-section vpa-light" aria-labelledby="vpa-compare-title">
          <div className="vpa-wrap vpa-compare-grid">
            <div className="vpa-head">
              <h2 id="vpa-compare-title">Our web calculator is free. <em>Here is what the app adds.</em></h2>
              <p>For a quick check, use the <Link to="/vpd-calculator">free VPD calculator</Link>. If you check your room most days, the app earns its place on your home screen.</p>
              <VpdStoreButton campaign={CAMPAIGN} location="vpd-app-compare" />
            </div>
            <table className="vpa-table">
              <thead><tr><th scope="col"><span className="sr-only">Feature</span></th><th scope="col">Web</th><th scope="col">App</th></tr></thead>
              <tbody>{compare.map(([name, web, app]) => <tr key={name}><th scope="row">{name}</th><td><Cell value={web} /></td><td><Cell value={app} /></td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section id="pricing" className="vpa-section" aria-labelledby="vpa-price-title">
          <div className="vpa-wrap vpa-price-grid">
            <div>
              <h2 id="vpa-price-title">Three days to try it. <em>$29.99 for the whole year.</em></h2>
              <ol className="vpa-trial">
                <li><b>Today</b><p>Everything unlocks. Log your first reading and see your fix.</p></li>
                <li><b>Next 3 days</b><p>Check in morning and night. See if your room holds its zone.</p></li>
                <li><b>Then you decide</b><p>Keep it, or cancel at least 24 hours before the trial ends and pay nothing.</p></li>
              </ol>
            </div>
            <div className="vpa-price-card">
              <div className="vpa-price-main">
                <p><b>$29.99</b> per year</p>
                <span>Save 85% vs weekly</span>
              </div>
              <p className="vpa-price-sub">About 58 cents a week. Or choose $3.99 per week. Both start with 3 days free for eligible new subscribers.</p>
              <ul className="vpa-points">
                {['Every tent, room and reading', 'AI insights and week in zone', 'VPD map, PPFD, DLI and lux tools', 'No account, no ads'].map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}
              </ul>
              <VpdStoreButton campaign={CAMPAIGN} location="vpd-app-pricing" />
              <p className="vpa-fine">U.S. App Store prices. Prices vary by region and are shown before you buy. Subscriptions renew automatically unless canceled at least 24 hours before the period ends. Manage or cancel in your Apple Account settings.</p>
            </div>
          </div>
        </section>

        <section className="vpa-section vpa-faq-section" aria-labelledby="vpa-faq-title">
          <div className="vpa-wrap vpa-faq-grid">
            <h2 id="vpa-faq-title">Before you <em>download.</em></h2>
            <div className="vpa-faq">
              {faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>

        <section id="get-app" className="vpa-final" aria-labelledby="vpa-final-title">
          <img className="vpa-final-bg" src="/images/vpd-app/greenhouse.webp" width={1344} height={756} alt="" loading="lazy" />
          <div className="vpa-wrap vpa-final-inner">
            <img src="/images/vpd-app/vpd-icon.webp" alt="VPD Calculator AI app icon" width={96} height={96} loading="lazy" className="vpa-final-icon" />
            <h2 id="vpa-final-title">Your next check could <em>be the right one.</em></h2>
            <div className="vpa-final-row">
              <VpdStoreButton campaign={CAMPAIGN} location="vpd-app-final" />
              <VpdQr size={148} />
            </div>
            <p className="vpa-terms">{VPD_TRIAL_TERMS}</p>
            <p className="vpa-alt">Want photo diagnosis and a full grow journal too? <Link to="/#download">See MasterGrowbot AI</Link> for iPhone and Android.</p>
          </div>
        </section>
      </main>

      <LandingFooter />
      <MobileDownloadBar product="vpd" campaign="vpd-app" />
    </div>
  );
}
