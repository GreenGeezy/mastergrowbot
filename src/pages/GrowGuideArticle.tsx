import { useEffect } from 'react';
import { useParams, useNavigationType, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, ChevronRight, BookOpen } from 'lucide-react';
import GuideContent from '@/components/GuideContent';
import LensOfferLink from '@/components/grow-tech/LensOfferLink';
import GuideAppPreview from '@/components/GuideAppPreview';
import SEOHead from '@/components/SEOHead';
import LandingNav from '@/components/landing/LandingNav';
import NewYearOffer from '@/components/landing/NewYearOffer';
import LandingFooter from '@/components/landing/LandingFooter';
import MobileDownloadBar from '@/components/landing/MobileDownloadBar';
import { AmazonBookButton } from '@/components/landing/AmazonBookButton';
import { AppPlatformButtons } from '@/components/landing/cta';
import {
  AI_GROW_GUIDE_PAPERBACK_URL,
  AMAZON_BOOK_URL,
  CLEAN_EDIBLES_PAPERBACK_URL,
  appStoreUrl as buildAppStoreUrl,
  playStoreUrl as buildPlayStoreUrl,
} from '@/components/landing/ctaLinks';
import { guideSummaries, loadGuide, readGuide } from '@/lib/guideLoader';
import { trackEvent } from '@/lib/analytics';
import IPMPlaybookSection from '@/components/landing/IPMPlaybookSection';
import GrowWeekInvite from '@/components/landing/GrowWeekInvite';
import WebProInvite from '@/components/web-pro/WebProInvite';
import { VpdAppBand, VpdAppCompact, VpdAppSidebar } from '@/components/vpd-app/VpdAppParts';

/** Readers of these guides came for VPD or humidity numbers, so VPD Calculator AI leads and MasterGrowbot AI is second. */
const vpdGuides: Record<string, { title: string; body: string; screen: string; screenAlt: string }> = {
  'cannabis-vpd-guide': { title: 'Skip the math. Get your exact humidity target.', body: 'Type in temperature and humidity. VPD Calculator AI shows leaf VPD, your target zone, and the change that gets you there.', screen: 'dial', screenAlt: 'VPD Calculator AI showing leaf VPD of 1.24 kPa in the flower zone' },
  'best-vpd-calculator-apps-cannabis': { title: 'Our pick for iPhone: VPD Calculator AI', body: 'We make this one, so try it against the others. It gives you the exact humidity to aim for, tracks each tent, and works offline.', screen: 'dial', screenAlt: 'VPD Calculator AI showing leaf VPD of 1.24 kPa in the flower zone' },
  'cannabis-vpd-chart-by-growth-stage': { title: 'This chart, on your iPhone, set to your stage', body: 'VPD Calculator AI shades the whole VPD map for the stage you are in. Tap any temperature and humidity to see where it lands.', screen: 'map', screenAlt: 'VPD chart in VPD Calculator AI shaded by temperature and humidity' },
  'cannabis-vpd-with-co2': { title: 'Running warmer with CO2? Find the humidity to match.', body: 'Enter your new room temperature. VPD Calculator AI gives you the humidity that keeps leaf VPD in your target zone.', screen: 'fix', screenAlt: 'VPD Calculator AI showing the humidity change that brings a room back in zone' },
  'vpd-for-clones-and-seedlings': { title: 'Keep young plants in their gentler zone', body: 'VPD Calculator AI has a seedling target of 0.4 to 0.8 kPa built in, so you know how humid the dome or tent should be.', screen: 'rooms', screenAlt: 'Several tents compared side by side in VPD Calculator AI' },
  'cannabis-humidity-guide': { title: 'What should your humidity be right now?', body: 'The right number depends on your temperature. VPD Calculator AI gives you the exact humidity for your room and growth stage.', screen: 'fix', screenAlt: 'VPD Calculator AI showing the humidity change that brings a room back in zone' },
  'flowering-humidity-chart-cannabis': { title: 'Get the flower humidity for your exact room', body: 'Charts give you a range. VPD Calculator AI turns your temperature into one humidity number to aim for tonight.', screen: 'fix', screenAlt: 'VPD Calculator AI showing the humidity change that brings a room back in zone' },
  'cannabis-environment-monitor-vs-vpd-calculator': { title: 'Already have a thermometer? Start here.', body: 'Type in the readings you already have. VPD Calculator AI tells you what they mean and what to change, with no extra hardware.', screen: 'dial', screenAlt: 'VPD Calculator AI showing leaf VPD of 1.24 kPa in the flower zone' },
};

/** Guides where climate or light is part of the answer. MasterGrowbot AI keeps the main buttons. */
const vpdMentions: Record<string, { title: string; body: string }> = {
  'cannabis-grow-room-monitor-guide': { title: 'Turn monitor readings into one clear fix', body: 'Type in temperature and humidity to get the exact humidity to aim for.' },
  'best-cannabis-grow-room-sensors-mold-heat-stress': { title: 'Know what those readings mean for your plants', body: 'Type them in to see leaf VPD and the change to make.' },
  'cannabis-co2-monitor-guide': { title: 'Raising CO2 and heat? Match your humidity.', body: 'VPD Calculator AI finds the humidity for your new temperature.' },
  'cannabis-air-quality-monitor-guide': { title: 'Check your humidity against your temperature', body: 'See leaf VPD and the exact humidity to aim for.' },
  'cannabis-led-grow-lights': { title: 'LEDs run leaves cooler. Your VPD changes too.', body: 'Set your leaf temperature offset, then check PPFD, DLI and VPD in one app.' },
  'cannabis-light-schedules': { title: 'Changing light hours? Check DLI and humidity.', body: 'PPFD, DLI and VPD in one iPhone app, with a lights-off view.' },
  'cannabis-botrytis-bud-rot': { title: 'Bud rot starts with damp air. Find your safe number.', body: 'Get the exact humidity to aim for at your temperature, day and night.' },
  'powdery-mildew-cannabis-treatment': { title: 'Is your air too damp right now?', body: 'Get the exact humidity to aim for at your temperature.' },
  'cannabis-yield-optimization': { title: 'Is your room in range all week?', body: 'Log each check and see how often you stay in your VPD zone.' },
  'cannabis-flowering-stage-week-by-week': { title: 'Drop humidity at the right pace', body: 'Get the exact humidity for flower at your temperature.' },
  'grow-tech-small-cannabis-grow-tents-tools-under-250': { title: 'Small tents swing fast. Check in seconds.', body: 'Get the exact humidity to aim for, even offline.' },
  'best-grow-room-tools-cannabis-beginners-2026': { title: 'New to VPD? Start with one number.', body: 'Type in two readings and see exactly what to change.' },
  'cannabis-grow-room-automation-beginners-sensors-before-controllers': { title: 'Know your target before you automate', body: 'Find the humidity setpoint for your temperature and stage.' },
};

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function hasAnyKeyword(text: string, keywords: string[]) {
  return keywords.some((keyword) => text.includes(keyword));
}

/** Start downloading a related guide as soon as someone reaches for its link, so it opens without a spinner. */
function preloadOnIntent(slug: string) {
  const preload = () => { void loadGuide(slug); };
  return { onPointerEnter: preload, onFocus: preload };
}

export default function GrowGuideArticle() {
  const { slug } = useParams<{ slug: string }>();
  const navigationType = useNavigationType();
  const guide = readGuide(slug ?? '');

  // A followed link opens the guide at its top. Back, refresh and section links keep the reader's place.
  useEffect(() => {
    if (navigationType === 'PUSH') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug, navigationType]);

  if (!guide) {
    return <Navigate to="/grow-guides" replace />;
  }

  const vpdGuide = vpdGuides[guide.slug];
  const vpdMention = vpdMentions[guide.slug];
  const appStoreUrl = buildAppStoreUrl(guide.slug);
  const playStoreUrl = buildPlayStoreUrl(guide.slug);
  const canonicalUrl = `https://www.mastergrowbot.com/grow-guides/${guide.slug}`;
  const intentText = [
    guide.slug,
    guide.title,
    guide.h1,
    guide.metaTitle,
    guide.metaDescription,
    guide.shortDescription,
  ].join(' ').toLowerCase();
  const isIpmIntent = hasAnyKeyword(intentText, [
    'pest',
    'disease',
    'ipm',
    'spider mite',
    'spider-mite',
    'powdery mildew',
    'powdery-mildew',
    'bud rot',
    'botrytis',
    'sanitation',
    'quarantine',
    'scouting',
  ]);
  const isEdiblesIntent = hasAnyKeyword(intentText, [
    'edible',
    'cannabutter',
    'infusekit',
    'thc mg',
    'thc-mg',
    'coconut oil',
    'coconut-oil',
    'cookbook',
    'decarb',
    'gummies',
    'brownies',
  ]);
  const infusekitAppStoreUrl = `https://apps.apple.com/us/app/infusekit-edibles-made-easy/id6826289362?pt=127859278&ct=guide_${guide.slug}&mt=8&utm_source=website&utm_medium=organic&utm_campaign=${guide.slug}`;
  // Journal/software pages mention photos too; that alone is not hardware intent.
  const isLightingIntent = /100w-led|grow-light|ag1000/.test(guide.slug);
  // The lens kit page shows "Ordering opens soon", so these readers get the app CTA until it can be bought.
  const isLensIntent = false && hasAnyKeyword(intentText, ['camera', 'lens', 'trichome']);
  const appCtaIntro = isIpmIntent
    ? 'Scan Your Plant with MasterGrowbot AI'
    : 'Skip the guesswork';
  const appCtaBody = isIpmIntent
    ? 'Take a photo and get instant AI grow help when pest or disease symptoms show up.'
    : 'Keep your plant photos, notes, and daily tasks in one app.';
  const bookCtaEyebrow = isEdiblesIntent
    ? 'Clean Edibles Cookbook'
    : isIpmIntent
      ? 'IPM Playbook'
      : 'The AI Grow Guide';
  const bookCtaHeading = isEdiblesIntent
    ? 'Cook Cleaner Homemade Edibles with Exact Dosing'
    : isIpmIntent
      ? 'Protect Your Grow with the IPM Playbook'
      : 'Master Every Grow Stage with The AI Grow Guide';
  const bookCtaBody = isEdiblesIntent
    ? 'Get The Clean Cannabis Edibles Cookbook on Amazon for vegan, keto, paleo, and gluten-free recipes with clear mg dosing math.'
    : isIpmIntent
      ? 'Use the IPM Playbook as your weekly pest prevention system.'
      : 'Get The AI Grow Guide paperback on Amazon for step-by-step VPD, feeding, training, and harvest workflows.';
  const bookCtaHref = isEdiblesIntent
    ? CLEAN_EDIBLES_PAPERBACK_URL
    : isIpmIntent
      ? AMAZON_BOOK_URL
      : AI_GROW_GUIDE_PAPERBACK_URL;
  const bookCtaLabel = isEdiblesIntent
    ? 'Get the Edibles Cookbook on Amazon'
    : isIpmIntent
      ? 'View the IPM Playbook on Amazon'
      : 'Get The AI Grow Guide on Amazon';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.h1,
    description: guide.metaDescription,
    image: 'https://www.mastergrowbot.com/lovable-uploads/cdeebe66-3489-4cb2-a2e7-0a4763d845ce.png',
    author: { '@type': 'Organization', name: 'MasterGrowbot AI', url: 'https://www.mastergrowbot.com' },
    publisher: {
      '@type': 'Organization',
      name: 'MasterGrowbot AI',
      logo: { '@type': 'ImageObject', url: 'https://www.mastergrowbot.com/images/app-icon.png' },
    },
    datePublished: guide.publishedDate,
    dateModified: guide.modifiedDate,
    mainEntityOfPage: canonicalUrl,
  };

  const faqSchema = guide.faqs?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  } : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mastergrowbot.com/' },
      { '@type': 'ListItem', position: 2, name: 'Grow Guides', item: 'https://www.mastergrowbot.com/grow-guides' },
      { '@type': 'ListItem', position: 3, name: guide.title },
    ],
  };


  // Show the guide's own related list, in the order it was written, so guides far down the hub list get links too.
  const relatedGuides = (guide.relatedSlugs.length
    ? guide.relatedSlugs.flatMap((slug) => guideSummaries.find((g) => g.slug === slug) ?? [])
    : guideSummaries
  ).filter((g) => g.slug !== guide.slug).slice(0, 6);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <SEOHead
        title={guide.metaTitle}
        description={guide.metaDescription}
        canonicalUrl={canonicalUrl}
        pageType="article"
        publishedDate={guide.publishedDate}
        modifiedDate={guide.modifiedDate}
      />
      <Helmet>
        {vpdGuide && <meta name="apple-itunes-app" content="app-id=6847759501" />}
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      </Helmet>

      {!vpdGuide && !isEdiblesIntent && <NewYearOffer campaign={guide.slug} />}
      <LandingNav focus={vpdGuide ? 'vpd' : undefined} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/70 font-sans mb-8 flex-wrap">
          <Link to="/" className="hover:text-white/70 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <Link to="/grow-guides" className="hover:text-white/70 transition-colors">Grow Guides</Link>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="text-white/75 truncate max-w-[200px] sm:max-w-none">{guide.title}</span>
        </nav>

        <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-12">
          {/* Main Content */}
          <article>
            {/* Article Header */}
            <motion.header
              className="mb-10 space-y-4"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-landing-green font-semibold tracking-wider uppercase text-sm font-sans">
                Cannabis Grow Guide
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white font-sans">
                {guide.h1}
              </h1>
              <p className="text-sm text-white/70 font-sans">
                Published {new Date(guide.publishedDate).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' })}
                {guide.modifiedDate !== guide.publishedDate && (
                  <> · Updated {new Date(guide.modifiedDate).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' })}</>
                )}
              </p>
            </motion.header>

            {guide.slug === 'best-ai-cannabis-growing-apps-2026' && (
              <aside className="mb-8 rounded-2xl border border-landing-green/40 bg-landing-green/10 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-landing-green">Our #1 pick · Made by the publisher of this guide</p>
                <h2 className="mt-2 text-xl font-bold text-white">See what is wrong with your plant, and what to do first.</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">Take one photo with MasterGrowbot AI. You see a health score and the main finding for free, and Pro adds the full care plan, the journal and re-checks that show progress.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href="#app-preview" className="inline-flex min-h-11 items-center rounded-xl bg-landing-green px-5 py-3 text-sm font-bold text-black">See the app & compare plans ↓</a>
                  <a href={appStoreUrl} data-cta-location="article-top:ios" className="inline-flex min-h-11 items-center rounded-xl border border-white/25 px-4 py-3 text-sm font-semibold text-white">iPhone App Store</a>
                  <a href={playStoreUrl} data-cta-location="article-top:android" className="inline-flex min-h-11 items-center rounded-xl border border-white/25 px-4 py-3 text-sm font-semibold text-white">Google Play</a>
                </div>
                <p className="mt-3 text-xs text-white/75">Free download; paid features require a subscription. Eligible new Pro subscribers can receive a three-day trial. Check your store for availability and terms.</p>
              </aside>
            )}

            {/* Table of Contents */}
            <motion.nav
              aria-label="Table of contents"
              className="mb-10 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 space-y-2"
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-white/70 font-sans mb-3">In this guide</p>
              <ol className="space-y-1.5">
                {guide.sections.map((section) => (
                  <li key={section.heading}>
                    <a
                      href={`#${slugify(section.heading)}`}
                      className="text-sm text-white/75 hover:text-landing-green transition-colors duration-150 font-sans flex items-center gap-2 group"
                    >
                      <ChevronRight className="w-3 h-3 text-white/20 group-hover:text-landing-green transition-colors flex-shrink-0" />
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </motion.nav>

            {/* Intro */}
            <motion.div
              className="mb-10"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <GuideContent>{guide.intro}</GuideContent>
            </motion.div>

            {/* Inline CTA (within first 300 words) */}
            {isLightingIntent && <aside className="my-6 rounded-xl border border-emerald-300/30 p-5" aria-label="AG1000 package"><img src="/images/grow-tech/ag1000-details-v2/dimming.webp" alt="AG1000 panel and manual dimmer, product graphic" width={240} height={240} loading="lazy" className="mb-4 w-48 rounded-lg"/><p className="font-semibold">ALPHAGROW AG1000 · 100W · 20–100% dimming</p><p className="mt-2">$199 USD once · US shipping included</p><p className="mt-2 text-sm">US plug. Estimated delivery about two weeks from payment. Tent and ventilation sold separately.</p><Link className="mt-4 inline-flex min-h-12 items-center rounded-full bg-emerald-300 px-6 py-3 font-bold text-emerald-950" to={`/grow-tech/checkout/grow-light?utm_source=grow-guide&utm_medium=internal&utm_campaign=november-ag1000&utm_content=${guide.slug}`}>Get the AG1000 for $199 →</Link><Link className="ml-4 inline-block py-3 text-emerald-200 underline" to="/grow-tech#grow-light">View equipment photos</Link></aside>}
            {guide.slug === 'best-ai-cannabis-growing-apps-2026' ? <GuideAppPreview /> : vpdGuide ? (
              <div className="mb-10"><VpdAppBand campaign={guide.slug} location="article-inline" {...vpdGuide} /></div>
            ) : isLensIntent ? (
              <LensOfferLink location={`${guide.slug}:intro`} />
            ) : isEdiblesIntent ? (
              <div className="mb-10 rounded-2xl border border-[#c8f31d]/30 bg-[#c8f31d]/10 p-6 flex flex-col gap-4">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#c8f31d] font-sans mb-1">InfuseKit: Edibles Made Easy (iOS)</p>
                  <p className="text-sm text-white/80 font-sans">
                    Save your cannabutter and oil batches, filter vegan, keto, and gluten-free recipes, and estimate mg per serving right on iPhone. Free to download, with a 7-day free trial on Yearly Pro.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={infusekitAppStoreUrl}
                    data-product-id="infusekit"
                    data-cta-location="article-inline:infusekit-ios"
                    rel="noopener"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#c8f31d] px-5 py-2.5 text-sm font-bold text-[#14081a] hover:bg-[#d8ff42] transition-colors font-sans"
                  >
                    Download InfuseKit Free (7-Day Trial)
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    to="/edible-dosage-calculator"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:border-[#c8f31d]/50 transition-colors font-sans"
                  >
                    Try Free Dosage Calculator
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mb-10 rounded-2xl border border-landing-green/20 bg-landing-green/5 p-6 flex flex-col gap-4">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-landing-green font-sans mb-1">{appCtaIntro}</p>
                  <p className="text-sm text-white/75 font-sans">
                    {appCtaBody}
                  </p>
                </div>
                <AppPlatformButtons campaign={guide.slug} location="article-inline" className="sm:justify-start" />
              </div>
            )}

            {/* Article Sections */}
            {guide.sections.map((section, i) => (
              <motion.section
                key={section.heading}
                id={slugify(section.heading)}
                className="mb-12 scroll-mt-6"
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="text-xl sm:text-2xl font-bold text-white font-sans mb-4 leading-snug">
                  {section.heading}
                </h2>
                <GuideContent>{[section.body, section.bodyHtml].filter(Boolean).join('\n\n')}</GuideContent>
                {vpdMention && i === Math.min(1, guide.sections.length - 1) && <div className="mt-8"><VpdAppCompact location="article-mid" {...vpdMention} /></div>}
                {isLensIntent && /compar|options/i.test(section.heading) && <LensOfferLink location={`${guide.slug}:comparison`} />}
              </motion.section>
            ))}

            {/* FAQ: visible answers for readers and answer engines */}
            {guide.faqs?.length > 0 && (
              <section id="faq" className="mb-12 scroll-mt-6" aria-labelledby="guide-faq-heading">
                <h2 id="guide-faq-heading" className="text-xl sm:text-2xl font-bold text-white font-sans mb-5 leading-snug">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {guide.faqs.map((faq) => (
                    <details key={faq.question} className="group rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 open:bg-white/[0.05]">
                      <summary className="cursor-pointer list-none text-base font-semibold text-white font-sans flex items-start justify-between gap-4">
                        <h3 className="text-base font-semibold text-white font-sans">{faq.question}</h3>
                        <span aria-hidden="true" className="mt-0.5 text-landing-green transition group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed font-sans">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Closing CTA */}
            {vpdGuide && (
              <div className="mb-8">
                <VpdAppBand
                  campaign={guide.slug}
                  location="article-closing"
                  title="Your next reading takes ten seconds."
                  body="Check the tent, get the fix, and watch your week in zone climb."
                  screen="week"
                  screenAlt="Weekly time in zone recap in VPD Calculator AI"
                />
              </div>
            )}
            <div className="mb-12 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-transparent p-8 text-center space-y-4">

              <h2 className="text-2xl sm:text-3xl font-bold text-landing-green font-sans">
                {isEdiblesIntent
                  ? 'Download InfuseKit: 7-Day Free Trial on Yearly Pro'
                  : vpdGuide
                    ? 'Leaves still look wrong? Scan them.'
                  : guide.slug === 'best-ai-cannabis-growing-apps-2026'
                    ? 'Choose your MasterGrowbot AI plan'
                    : 'Download MasterGrowbot AI: Free 3-Day Trial'}
              </h2>
              <p className="text-white/75 font-sans text-sm sm:text-base max-w-lg mx-auto">
                {isEdiblesIntent
                  ? 'Track homemade cannabutter and infused oil strength, scan your pantry for custom recipes, and cook with confidence on iPhone.'
                  : vpdGuide
                    ? 'MasterGrowbot AI for iPhone and Android checks plant photos for stress, pests and deficiencies, and keeps your grow journal in one place.'
                  : 'Explore MasterGrowbot AI for plant photos, journal notes, and daily tasks. Check your app store for current trial eligibility and subscription terms.'}
              </p>
              {isIpmIntent && (
                <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-landing-green/20 bg-black/40 p-5">
                  <h3 className="text-lg font-bold text-white font-sans">{bookCtaHeading}</h3>
                  <p className="mt-2 text-sm text-white/75 font-sans">
                    {bookCtaBody}
                  </p>
                  <AmazonBookButton location="article-closing" href={bookCtaHref} label={bookCtaLabel} className="mt-4" />
                </div>
              )}
              {isEdiblesIntent ? (
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={infusekitAppStoreUrl}
                    data-product-id="infusekit"
                    data-cta-location="article-closing:infusekit-ios"
                    rel="noopener"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#c8f31d] px-7 py-3 text-base font-bold text-[#14081a] hover:bg-[#d8ff42] transition-colors font-sans"
                  >
                    Download InfuseKit on iOS
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    to="/edible-dosage-calculator"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-[#c8f31d]/50 transition-colors font-sans"
                  >
                    Free Edible Dosage Calculator
                  </Link>
                </div>
              ) : (
                <>
                  <AppPlatformButtons campaign={guide.slug} location={vpdGuide ? 'article-closing-mgb' : 'article-closing'} className="pt-2" />
                  <WebProInvite location={`article-closing:${guide.slug}`} />
                </>
              )}
              {!isIpmIntent && (
              <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-landing-green/20 bg-black/40 p-5">
                <h3 className="text-lg font-bold text-white font-sans">{bookCtaHeading}</h3>
                <p className="mt-2 text-sm text-white/75 font-sans">
                  {bookCtaBody}
                </p>
                <AmazonBookButton location="article-closing" href={bookCtaHref} label={bookCtaLabel} className="mt-4" />
              </div>
              )}
            </div>

            {/* Internal links */}
            <div className="mb-12 text-sm text-white/70 font-sans space-x-4">
              <Link to="/grow-guides" className="hover:text-landing-green transition-colors">
                ← All Grow Guides
              </Link>
              <Link to="/" className="hover:text-landing-green transition-colors">
                MasterGrowbot AI Home
              </Link>
            </div>
            <div className="not-prose mg-article-ipm"><IPMPlaybookSection location={`article-ipm-playbook:${guide.slug}`} /></div>
          </article>

          {/* Sticky Sidebar — desktop only */}
          <aside className="hidden lg:block">
            <div className="sticky top-8 space-y-5">
              {vpdGuide && <VpdAppSidebar campaign={guide.slug} />}
              {isIpmIntent && (
                <div className="rounded-2xl border border-landing-green/20 bg-landing-green/5 p-5 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-landing-green font-sans">
                    {bookCtaEyebrow}
                  </p>
                  <p className="text-sm font-semibold text-white font-sans leading-snug">
                    {bookCtaHeading}
                  </p>
                  <p className="text-xs text-white/70 font-sans leading-relaxed">
                    {bookCtaBody}
                  </p>
                  <AmazonBookButton
                    location="article-sidebar"
                    href={bookCtaHref}
                    label={bookCtaLabel}
                    className="w-full"
                    imageClassName="h-[52px] max-w-full sm:h-[58px]"
                  />
                </div>
              )}

              {isEdiblesIntent ? (
                <div className="rounded-2xl border border-[#c8f31d]/25 bg-[#c8f31d]/10 p-5 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#c8f31d] font-sans">
                    Homemade Edibles App
                  </p>
                  <p className="text-sm font-semibold text-white font-sans leading-snug">
                    Download InfuseKit (iOS)
                  </p>
                  <p className="text-xs text-white/75 font-sans leading-relaxed">
                    Save cannabutter and oil potency, scan pantry ingredients, and start a 7-day free trial on Yearly Pro.
                  </p>
                  <a
                    href={infusekitAppStoreUrl}
                    data-product-id="infusekit"
                    data-cta-location="article-sidebar:infusekit-ios"
                    rel="noopener"
                    className="flex items-center justify-center gap-2 w-full bg-[#c8f31d] text-[#14081a] font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-[#d8ff42] transition-colors font-sans"
                  >
                    Download InfuseKit Free
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/edible-dosage-calculator"
                    className="flex items-center justify-center gap-2 w-full border border-white/15 text-white/80 font-medium text-sm px-4 py-2.5 rounded-xl hover:border-[#c8f31d]/50 hover:text-white transition-colors font-sans"
                  >
                    Free Dosage Calculator
                  </Link>
                  <div className="flex items-center gap-3 rounded-xl bg-white/[0.05] p-2.5">
                    <img src="/images/qr/infusekit-app-download.svg" width={92} height={92} loading="lazy" decoding="async" className="h-[92px] w-[92px] shrink-0 rounded-lg bg-white" alt="QR code that opens InfuseKit on the App Store" />
                    <p className="text-xs leading-relaxed text-white/75 font-sans"><strong className="block text-sm text-white">Reading on a computer?</strong>Scan with your iPhone to get InfuseKit.</p>
                  </div>
                </div>
              ) : vpdGuide ? null : (
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/70 font-sans">
                    AI Plant Diagnosis
                  </p>
                  <p className="text-sm font-semibold text-white font-sans leading-snug">
                    Download MasterGrowbot AI
                  </p>

                  <p className="text-xs text-white/70 font-sans leading-relaxed">
                    Explore photo analysis and a digital plant journal. AI responses are informational and can be mistaken.
                  </p>
                  <a
                    href={appStoreUrl}
                    data-cta-location="article-sidebar:ios"
                    className="flex items-center justify-center gap-2 w-full bg-landing-green text-black font-semibold text-sm px-4 py-2.5 rounded-xl hover:bg-landing-green/90 transition-colors font-sans"
                  >
                    Get instant AI plant diagnosis on iOS
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={playStoreUrl}
                    data-cta-location="article-sidebar:android"
                    className="flex items-center justify-center gap-2 w-full border border-white/10 text-white/70 font-medium text-sm px-4 py-2.5 rounded-xl hover:border-landing-green/40 hover:text-white transition-colors font-sans"
                  >
                    Get instant AI plant diagnosis on Android
                  </a>
                  <div className="flex items-center gap-3 rounded-xl bg-white/[0.05] p-2.5">
                    <img src="/images/qr/mastergrowbot-app-download.svg" width={92} height={92} loading="lazy" decoding="async" className="h-[92px] w-[92px] shrink-0 rounded-lg bg-white" alt="QR code to download MasterGrowbot AI. It opens the App Store on iPhone or Google Play on Android." />
                    <p className="text-xs leading-relaxed text-white/75 font-sans"><strong className="block text-sm text-white">Reading on a computer?</strong>Scan to get the app on your phone.</p>
                  </div>
                </div>
              )}

              {!isIpmIntent && (
              <div className="rounded-2xl border border-landing-green/20 bg-landing-green/5 p-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-landing-green font-sans">
                  {bookCtaEyebrow}
                </p>
                <p className="text-sm font-semibold text-white font-sans leading-snug">
                  {bookCtaHeading}
                </p>
                <p className="text-xs text-white/70 font-sans leading-relaxed">
                  {bookCtaBody}
                </p>
                <AmazonBookButton
                  location="article-sidebar"
                  href={bookCtaHref}
                  label={bookCtaLabel}
                  className="w-full"
                  imageClassName="h-[52px] max-w-full sm:h-[58px]"
                />
              </div>
              )}

              {/* Related guides in sidebar */}
              {relatedGuides.length > 0 && (
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/70 font-sans">
                    Related Guides
                  </p>
                  {relatedGuides.map((related) => (
                    <Link
                      key={related.slug}
                      to={`/grow-guides/${related.slug}`}
                      {...preloadOnIntent(related.slug)}
                      className="group flex items-start gap-2.5 text-sm text-white/75 hover:text-landing-green transition-colors font-sans"
                    >
                      <BookOpen className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-white/65 group-hover:text-landing-green transition-colors" />
                      {related.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Related Guides — full width below article on all screens */}
        {relatedGuides.length > 0 && (
          <section className="mt-4 pt-12 border-t border-white/[0.06]">
            <h2 className="text-xl font-bold text-white font-sans mb-6">Related Grow Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedGuides.map((related, i) => (
                <motion.div
                  key={related.slug}
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                >
                  <Link
                    to={`/grow-guides/${related.slug}`}
                    {...preloadOnIntent(related.slug)}
                    className="group block rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:border-landing-green/30 transition-all duration-300 p-5 space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-landing-green" />
                      <h3 className="text-sm font-semibold text-white group-hover:text-landing-green transition-colors font-sans">
                        {related.title}
                      </h3>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed font-sans">{related.shortDescription}</p>
                    <div className="flex items-center gap-1 text-landing-green text-xs font-medium font-sans">
                      Read guide <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>

      <GrowWeekInvite source="grow_guides" content={guide.slug} />
      <LandingFooter />
      <MobileDownloadBar
        product={vpdGuide ? 'vpd' : isEdiblesIntent ? 'infusekit' : 'mastergrowbot'}
        campaign={guide.slug}
      />
    </div>
  );
}
