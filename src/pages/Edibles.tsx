import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Calculator, Camera, Check, Droplets, Leaf, Play, Star } from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import LandingNav from '@/components/landing/LandingNav';
import LandingFooter from '@/components/landing/LandingFooter';
import MobileDownloadBar from '@/components/landing/MobileDownloadBar';
import EdiblesCookbookShowcase from '@/components/landing/EdiblesCookbookShowcase';
import { trackEvent } from '@/lib/analytics';
import '@/components/landing/premium.css';
import InfuseFan from '@/components/landing/InfuseFan';
import '@/components/landing/edibles.css';

const PAGE_URL = 'https://www.mastergrowbot.com/edibles';
const INFUSEKIT_APP_STORE = 'https://apps.apple.com/us/app/infusekit-edibles-made-easy/id6826289362';
const INFUSEKIT_SITE = 'https://infusekit.mastergrowbot.com/';
const OG_IMAGE = 'https://www.mastergrowbot.com/images/infusekit/infusekit-edibles-og.jpg';
const appStoreUrl = (content: string) => `${INFUSEKIT_APP_STORE}?pt=127859278&ct=web_edibles_${content}&mt=8&utm_source=website&utm_medium=organic&utm_campaign=edibles&utm_content=${content}`;

const screens = [
  ['01-first-edible', 'InfuseKit cannabis edibles app recipe screen with box-mix brownies and simple steps'],
  ['02-butter-and-oil', 'InfuseKit cannabutter and cannabis oil preparation guides'],
  ['03-batch-estimates', 'InfuseKit THC and CBD batch calculator showing estimates per serving and per batch'],
  ['04-pantry-recipes', 'InfuseKit pantry scan turning a photo of ingredients into edible recipe ideas'],
  ['05-your-preferences', 'InfuseKit edible recipe library with vegan, keto and paleo options'],
  ['06-make-again', 'InfuseKit My Kitchen with saved edible recipes ready to make again'],
] as const;

const steps = [
  ['01', 'Grow and cure', 'Dial in your grow with MasterGrowbot AI and cure a harvest you are proud of.'],
  ['02', 'Infuse it', 'Make cannabutter or cannabis oil with a calm, step-by-step guide and built-in timers.'],
  ['03', 'Bake with confidence', 'Enter your numbers and see the estimated THC and CBD for the whole batch and every equal piece.'],
] as const;

const features = [
  { icon: Droplets, title: 'Cannabutter and oil guides', text: 'Clear preparation guides written for home kitchens, linked straight into your recipe.' },
  { icon: Calculator, title: 'THC and CBD batch calculator', text: 'Estimates for the whole batch and each piece, built from your own label or flower numbers. No mental math.' },
  { icon: Camera, title: 'Pantry to recipe', text: 'Snap your pantry or type ingredients. Confirm what you have and get edible recipe ideas.' },
  { icon: Leaf, title: 'Made for how you eat', text: 'Vegan, keto, gluten-free, dairy-free and more. Brownies, cookies, no-bake bites and savory favorites.' },
] as const;

const faqs = [
  ['What is InfuseKit?', 'InfuseKit is an iPhone and iPad app for making homemade cannabis edibles. It brings recipes, cannabutter and oil preparation guides, pantry recipe ideas and THC and CBD batch estimates into one kitchen companion. It is made by the team behind MasterGrowbot AI.'],
  ['Is InfuseKit free?', 'Yes. InfuseKit is free to download, and the recipe library, infusion guides, batch calculator and your first custom recipe are included. InfuseKit Pro is optional: $49.99 per year with a 7-day free trial for eligible new subscribers, or $5.99 per week. Prices are U.S. App Store prices.'],
  ['How does InfuseKit estimate THC and CBD?', 'You enter the information from your product label, or your flower numbers, and the quantities you use. InfuseKit calculates an estimate for the whole batch and for each equal piece. Estimates are not laboratory measurements, and photos are never used to measure potency.'],
  ['Do I need an account?', 'No. InfuseKit never asks you to sign up or sign in, and your saved recipes and batches stay on your device.'],
  ['Is InfuseKit on Android?', 'InfuseKit is available on iPhone and iPad today.'],
] as const;

function track(location: string) {
  trackEvent('infusekit_site_click', { product_id: 'infusekit', cta_location: location, link_url: INFUSEKIT_SITE });
}

function AppStoreButton({ location, label = 'Download InfuseKit free' }: { location: string; label?: string }) {
  return (
    <a className="ik-store-btn" href={appStoreUrl(location)} data-product-id="infusekit" data-cta-location={`edibles:${location}`} rel="noopener">
      <span className="ik-store-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11" /><path d="m6.5 10 5.5 5.5 5.5-5.5" /><path d="M5 20h14" /></svg></span>
      <span className="ik-store-text"><small>{label}</small><b>App Store · iPhone &amp; iPad</b></span>
    </a>
  );
}

function PromoVideo() {
  const milestones = useRef(new Set<number>());
  function progress(video: HTMLVideoElement) {
    if (!Number.isFinite(video.duration) || !video.duration) return;
    for (const milestone of [25, 50, 75, 100]) {
      if (video.currentTime / video.duration >= milestone / 100 && !milestones.current.has(milestone)) {
        milestones.current.add(milestone);
        trackEvent('edibles_video_progress', { product_id: 'infusekit', creative: 'infusekit_promo_30s', milestone });
      }
    }
  }
  return (
    <figure className="ik-video-frame">
      <video
        controls
        playsInline
        preload="none"
        poster="/images/infusekit/infusekit-promo-poster-720.webp"
        width={1080}
        height={1350}
        aria-label="InfuseKit narrated 30 second tour: batch THC and CBD estimates, cannabutter and oil guides, pantry recipe ideas, free on the App Store"
        onPlay={() => trackEvent('edibles_video_play', { product_id: 'infusekit', creative: 'infusekit_promo_30s' })}
        onTimeUpdate={(event) => progress(event.currentTarget)}
        onEnded={(event) => progress(event.currentTarget)}
      >
        <source src="/videos/infusekit/infusekit-promo-30s.mp4" type="video/mp4" />
        <track kind="captions" src="/videos/infusekit/infusekit-promo-30s.vtt" srcLang="en" label="English" />
        Your browser does not support video. See the app screens below.
      </video>
      <figcaption>Sound on: narrated tour with captions. Music: Sascha Ende, ende.app (CC BY 4.0).</figcaption>
    </figure>
  );
}

export default function Edibles() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'InfuseKit: Edibles Made Easy',
    description: 'Homemade cannabis edible recipes, cannabutter and oil guides and THC and CBD batch estimates for iPhone and iPad.',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'iOS 15.0+, iPadOS',
    offers: [
      { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free download' },
      { '@type': 'Offer', price: '5.99', priceCurrency: 'USD', description: 'InfuseKit Pro weekly' },
      { '@type': 'Offer', price: '49.99', priceCurrency: 'USD', description: 'InfuseKit Pro yearly, 7-day free trial for eligible new subscribers' },
    ],
    downloadUrl: INFUSEKIT_APP_STORE,
    url: INFUSEKIT_SITE,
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
      { '@type': 'ListItem', position: 2, name: 'Cannabis Edibles App', item: PAGE_URL },
    ],
  };

  return (
    <div className="premium-site ik-page min-h-screen text-white">
      <SEOHead
        title="Cannabis Edibles App: InfuseKit | MasterGrowbot AI"
        description="Turn your harvest into homemade edibles. InfuseKit gives you recipes, cannabutter guides and THC and CBD batch estimates. Download free on iPhone."
        canonicalUrl={PAGE_URL}
        ogImage={OG_IMAGE}
      />
      <Helmet>
        <meta name="apple-itunes-app" content="app-id=6826289362" />
        <script type="application/ld+json">{JSON.stringify(appSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <LandingNav focus="infusekit" />

      <main>
        <section className="ik-hero">
          <div className="ik-glow" aria-hidden="true" />
          <div className="ik-wrap ik-hero-grid">
            <div>
              <p className="ik-eyebrow"><span className="ik-new">New</span> From the makers of MasterGrowbot AI</p>
              <h1 className="ik-h1">Turn your harvest into <span>homemade cannabis edibles.</span></h1>
              <p className="ik-lede">InfuseKit is the edibles app for growers. Make cannabutter or oil step by step, bake easy recipes, and see a clear THC and CBD estimate for the whole batch and every piece before you bake.</p>
              <div className="ik-ctas">
                <AppStoreButton location="hero" />
                <a className="ik-ghost" href="#watch"><Play aria-hidden="true" className="ik-ghost-play" />Watch the 30-sec tour</a>
              </div>
              <ul className="ik-proof">
                {['Free to download', 'No account needed', '7-day free Pro trial on yearly'].map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}
                <li><Star aria-hidden="true" className="ik-star" />From the team behind 5-star MasterGrowbot AI</li>
              </ul>
              <div className="ik-hero-qr">
                <img src="/images/qr/infusekit-app-download.svg" width={112} height={112} decoding="async" alt="QR code that opens InfuseKit on the App Store" />
                <p><b>On a computer?</b> Scan with your iPhone camera to download InfuseKit free.</p>
              </div>
            </div>
            <InfuseFan alts={{ left: screens[1][1], right: screens[2][1], center: screens[0][1] }} />
          </div>
        </section>

        <div className="ik-strip">
          <div className="ik-wrap ik-strip-row">
            <span>Cannabutter and oil guides</span><i aria-hidden="true">✦</i>
            <span>THC and CBD batch math</span><i aria-hidden="true">✦</i>
            <span>Brownies, cookies and no-bake bites</span><i aria-hidden="true">✦</i>
            <span>Private by design</span>
          </div>
        </div>

        <section id="watch" className="ik-section ik-video-section" aria-labelledby="ik-video-title">
          <div className="ik-wrap ik-video-grid">
            <div>
              <p className="ik-kicker">See it in 30 seconds</p>
              <h2 className="ik-h2" id="ik-video-title">Guesswork, gone. <span>Watch a batch come together.</span></h2>
              <p className="ik-sub">Use your own flower, follow a cannabutter or oil guide step by step, and see an estimated THC and CBD amount for the whole batch and every piece before you bake.</p>
              <ul className="ik-video-points">
                {['Batch and per-piece THC and CBD estimates', 'Step-by-step cannabutter and oil guides', 'Snap your pantry for recipe ideas: lower sugar, vegan, keto', 'No account. Your recipes stay on your device.'].map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}
              </ul>
              <div className="ik-ctas">
                <AppStoreButton location="video" />
              </div>
            </div>
            <PromoVideo />
          </div>
        </section>

        <section id="how" className="ik-section">
          <div className="ik-wrap">
            <p className="ik-kicker">From grow tent to kitchen</p>
            <h2 className="ik-h2">You grew it. <span>Now cook with it.</span></h2>
            <p className="ik-sub">MasterGrowbot AI helps you grow a harvest worth celebrating. InfuseKit picks up where the grow ends, so nothing you worked for goes to waste.</p>
            <ol className="ik-steps">
              {steps.map(([n, title, text]) => (
                <li key={n} className="ik-step">
                  <span className="ik-step-n">{n}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ik-section ik-section-alt">
          <div className="ik-wrap">
            <p className="ik-kicker">Why growers use InfuseKit</p>
            <h2 className="ik-h2">Everything between your jar <span>and a perfect batch.</span></h2>
            <div className="ik-features">
              {features.map(({ icon: Icon, title, text }) => (
                <article key={title} className="ik-feature">
                  <span className="ik-feature-icon"><Icon aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ik-section ik-screens-section" aria-labelledby="ik-screens-title">
          <div className="ik-wrap ik-screens-head">
            <div>
              <p className="ik-kicker">See inside the app</p>
              <h2 className="ik-h2" id="ik-screens-title">Real screens. <span>Real simple.</span></h2>
            </div>
            <AppStoreButton location="screens" label="Get it free on the" />
          </div>
          <div className="ik-screens" role="list">
            {screens.map(([slug, alt]) => (
              <figure key={slug} className="ik-screen" role="listitem">
                <img src={`/images/infusekit/infusekit-${slug}.webp`} alt={alt} width={540} height={1174} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </section>

        <section className="ik-section">
          <div className="ik-wrap ik-price-grid">
            <div>
              <p className="ik-kicker">Pricing</p>
              <h2 className="ik-h2">Start free. <span>Go Pro when you are ready.</span></h2>
              <p className="ik-sub">The recipe library, infusion guides and batch calculator are free. Pro adds more custom recipes built from your pantry and room to save every batch.</p>
            </div>
            <div className="ik-price-card">
              <p className="ik-price-badge">Best value</p>
              <p className="ik-price"><b>$49.99</b> per year</p>
              <p className="ik-price-note">About $0.96 a week, with a 7-day free trial for eligible new subscribers. Or $5.99 per week, no trial.</p>
              <ul>
                {['Free: recipes, guides and the batch calculator', 'Pro: more custom recipes from your pantry', 'Pro: room to save every recipe and batch', 'Restore purchases with your Apple Account'].map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}
              </ul>
              <AppStoreButton location="pricing" label="Start free on the" />
              <p className="ik-fine">U.S. App Store prices. Subscriptions renew automatically unless canceled at least 24 hours before the period ends. Manage or cancel in your App Store account settings.</p>
            </div>
          </div>
        </section>

        <section className="ik-section ik-section-alt">
          <div className="ik-wrap ik-faq-grid">
            <div>
              <p className="ik-kicker">FAQ</p>
              <h2 className="ik-h2">Questions growers ask <span>about InfuseKit.</span></h2>
              <p className="ik-sub">Want to test a batch right now? Try our free <Link to="/edible-dosage-calculator">Edible Dosage Calculator</Link> or <Link to="/edible-recipe-finder">Edible Recipe Finder</Link>, or <a href={INFUSEKIT_SITE} onClick={() => track('faq')}>visit the InfuseKit website</a>. Still growing? <Link to="/grow-guides">Read our grow guides</Link> or <Link to="/grow-tech">shop GrowTech gear</Link>.</p>
            </div>
            <div className="ik-faq">
              {faqs.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="ik-final">
          <div className="ik-wrap ik-final-inner">
            <img src="/images/infusekit/infusekit-icon.webp" alt="InfuseKit app icon" width={80} height={80} className="ik-final-icon" />
            <h2 className="ik-h2">Your harvest deserves <span>better than guesswork.</span></h2>
            <p className="ik-sub">Recipes, infusion guides and clear batch estimates in one calm, private app.</p>
            <AppStoreButton location="final" />
            <div className="ik-hero-qr ik-final-qr">
              <img src="/images/qr/infusekit-app-download.svg" width={112} height={112} loading="lazy" decoding="async" alt="QR code that opens InfuseKit on the App Store" />
              <p><b>On a computer?</b> Scan with your iPhone camera to download InfuseKit free.</p>
            </div>
            <p className="ik-hint">Want to see more first? <a href={INFUSEKIT_SITE} onClick={() => track('final')}>Explore the InfuseKit website</a>.</p>
            <p className="ik-legal">For adults 21+ where cannabis is legal. Estimates are based on your inputs, not lab testing. Not medical advice.</p>
          </div>
        </section>

        <EdiblesCookbookShowcase />
      </main>

      <LandingFooter />
      <MobileDownloadBar product="infusekit" campaign="edibles-landing" />
    </div>
  );
}
