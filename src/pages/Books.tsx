import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Leaf,
  MessageSquareText,
  Printer,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import LandingNav from '@/components/landing/LandingNav';
import LandingFooter from '@/components/landing/LandingFooter';
import MobileDownloadBar from '@/components/landing/MobileDownloadBar';
import {
  AmazonRatingSlot,
  AmazonSmileMark,
  AmazonStars,
  AmazonTrustCta,
} from '@/components/landing/AmazonTrustCta';
import {
  amazonReviewUrl,
  appStoreUrl,
  playStoreUrl,
} from '@/components/landing/ctaLinks';
import {
  CATALOG_BOOKS,
  CLEAN_EDIBLES_DOWNLOADS,
  LEAF_CHECK_DOWNLOADS,
  WORKFLOW_DOWNLOADS,
  type CompanionDownload,
} from '@/data/booksCatalog';
import { PLAYBOOK_FILES_URL } from '@/data/playbook';
import { QUICKSTART_FILES_URL } from '@/data/growTechProducts';
import { trackEvent } from '@/lib/analytics';
import '@/components/landing/premium.css';
import '@/components/landing/premium-release.css';
import '@/components/landing/cinematic.css';

const CANONICAL_URL = 'https://www.mastergrowbot.com/books';
const OG_IMAGE = 'https://www.mastergrowbot.com/images/books/aplus-saucer-reversal.webp';

const AUTHORITY_CREDENTIALS = [
  'Founder of GrowBot (1st Cannabis Grow App on Apple App Store)',
  'Co-Founder & Former CEO of Grownetics',
  'CU Boulder New Venture Challenge Winner',
  'The Cannabist Awards · Best Technology',
  'Founder of MasterGrowbot AI (5.0★ App Store) & InfuseKit',
];

const INDUSTRY_QUOTES = [
  {
    name: 'Sohum J Shah',
    role: 'Cannabis Visionary',
    image: '/images/ai-strategy/sohum-testimonial.jpeg',
    quote:
      "I've been friends with Eli for close to a decade, seeing him lead Grownetics and Visicann to create the 1st ever Machine Learning Algorithms for growing and extracting Cannabis as Founder & CEO. It is fair to say that Eli is the undisputable OG of AI Cannabis.",
  },
  {
    name: 'Dane Matheson',
    role: 'Forbes Business Dev Council',
    image: '/images/ai-strategy/dane-testimonial.jpeg',
    quote:
      'Super proud of our CEO of Grownetics Eli Duffy for speaking at the San Francisco Chamber of Commerce on the future of Canna-business, primarily the convergence of Artificial Intelligence and Cannabis.',
  },
  {
    name: 'Nic Easley',
    role: 'CEO of 3C Consulting',
    image: '/images/ai-strategy/nic-testimonial.jpeg',
    quote: 'Please welcome to the stage Eli Duffy, the Steve Jobs of Cannabis.',
  },
];

const BOOK_FAQS = [
  {
    q: 'Which Eli Duffy book should I start with for my home grow tent?',
    a: 'Start with The AI Grow Guide if you want a day-to-day field manual for checking drooping leaves, yellow spots, light stress, and AI chat answers before you water or feed. Pick up The Master Cannabis IPM Playbook next if you want structured weekly scouting loops for mites, thrips, aphids, and powdery mildew.',
  },
  {
    q: 'Do I need paid AI software or extra sensors to use The AI Grow Guide?',
    a: 'No. Every workflow in the book runs on a regular smartphone camera and a paper notebook. Each prompt includes a manual paper fallback so you can make a grounded decision even with zero apps open.',
  },
  {
    q: 'Are the printable 4x6 Leaf Check cards and CSV grow logs really free?',
    a: 'Yes. Every PDF, CSV spreadsheet, checklist, and prompt file on this page downloads directly with no email wall, no account signup, and no purchase required.',
  },
  {
    q: 'Are all four books available on Amazon?',
    a: 'Yes. The AI Grow Guide, The Clean Cannabis Edibles Cookbook, The Master Cannabis IPM Playbook, and AI High are published on Amazon with Kindle and Kindle Unlimited access, plus Paperback editions (and Hardcover for AI High). Live pricing is shown on each Amazon listing.',
  },
];

function DownloadList({
  items,
  group,
}: {
  items: CompanionDownload[];
  group: string;
}) {
  return (
    <ul className="mt-5 divide-y divide-white/[0.08] border-t border-white/[0.08]">
      {items.map((item) => (
        <li key={item.href} className="py-3.5 first:pt-4 last:pb-0">
          <a
            href={item.href}
            download
            data-cta-location={`books-downloads:${group}`}
            onClick={() =>
              trackEvent('book_resource_download', {
                group,
                file_title: item.title,
                format: item.format,
              })
            }
            className="group flex items-start justify-between gap-3 rounded-xl p-2 -mx-2 transition hover:bg-white/[0.04]"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-white transition group-hover:text-landing-green">
                  {item.title}
                </span>
                <span className="rounded-md border border-landing-green/35 bg-landing-green/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-landing-green">
                  {item.format}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-white/60">{item.detail}</p>
            </div>
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/75 transition group-hover:border-landing-green/50 group-hover:bg-landing-green/15 group-hover:text-landing-green"
            >
              <Download className="h-4 w-4" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Books() {
  const flagship = CATALOG_BOOKS[0];
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [revealDecision, setRevealDecision] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const target =
      window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, []);

  const heroSlides = [
    ...flagship.gallery,
    {
      src: flagship.cover.src,
      fallbackSrc: undefined,
      label: 'Full Cover',
      alt: flagship.cover.alt,
      width: flagship.cover.width,
      height: flagship.cover.height,
      aspect: 'portrait' as const,
    },
  ];
  const activeSlide = heroSlides[activeSlideIdx] ?? heroSlides[0];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${CANONICAL_URL}#webpage`,
        url: CANONICAL_URL,
        name: 'Cannabis Grow Books & Free Field Cards | MasterGrowbot AI',
        description:
          "Explore Eli Duffy's cannabis grow books on Amazon, download free printable leaf-check cards and CSV logs, and try MasterGrowbot AI.",
        inLanguage: 'en-US',
        author: {
          '@type': 'Person',
          name: 'Eli Duffy',
          url: 'https://www.mastergrowbot.com/about',
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: CATALOG_BOOKS.map((book, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Book',
              name: `${book.title}: ${book.subtitle}`,
              author: { '@type': 'Person', name: 'Eli Duffy' },
              bookFormat: ['https://schema.org/Paperback', 'https://schema.org/EBook'],
              inLanguage: 'en-US',
              url: book.primaryUrl,
              image: `https://www.mastergrowbot.com${book.cover.src}`,
              description: book.summary,
              sameAs: [book.primaryUrl, book.kindleUrl],
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mastergrowbot.com/' },
          { '@type': 'ListItem', position: 2, name: 'Books', item: CANONICAL_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: BOOK_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="premium-site cinematic-site min-h-screen overflow-x-hidden bg-[#040806] text-white">
      <SEOHead
        title="Cannabis Grow Books & Free Field Cards | MasterGrowbot AI"
        description="Explore Eli Duffy's cannabis grow books on Amazon, download free printable leaf-check cards and CSV logs, and try MasterGrowbot AI."
        canonicalUrl={CANONICAL_URL}
        ogImage={OG_IMAGE}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <LandingNav />

      <main className="relative">
        {/* Ambient forest glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(29,185,84,0.14),rgba(243,160,26,0.05)_42%,transparent_75%)]"
        />

        {/* LIVE LAUNCH PROMO STRIP */}
        <div className="relative z-10 border-b border-[#FFD26A]/25 bg-gradient-to-r from-[#13261b] via-[#1c2f1f] to-[#13261b] px-4 py-3 text-center font-sans text-xs sm:text-sm">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-white/90">
            <span className="rounded-full bg-[#FFD26A] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-black">
              New Release · Free Kindle Dec 14 to 16
            </span>
            <span>
              <strong className="text-white">The Clean Cannabis Edibles Cookbook</strong> is live on Amazon in Full-Color 7x10 Paperback ($19.99) and FREE on Kindle through Dec 16.
            </span>
            <a
              href="https://www.amazon.com/dp/B0HVVVR13M"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#FFD26A] underline underline-offset-4 hover:text-[#ffe196]"
            >
              Claim Free Kindle Copy
            </a>
            <span className="text-white/35">·</span>
            <a
              href="https://www.amazon.com/dp/B0HVYF97MX"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-landing-green underline underline-offset-4 hover:text-landing-green-glow"
            >
              View Full-Color Paperback
            </a>
          </div>
        </div>

        {/* SECTION 1: FLAGSHIP HERO */}
        <section className="relative z-10 mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            {/* Left copy + Amazon conversion block */}
            <div className="font-sans">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FFCA58]/35 bg-[#FFCA58]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#FFD26A]">
                  <AmazonSmileMark className="h-3.5 w-4 text-[#FFD26A]" />
                  <span>Published on Amazon</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-green/35 bg-landing-green/10 px-3 py-1 text-xs font-semibold text-landing-green">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>3 Books + Free Tent Cards</span>
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                Cannabis Grow Books &amp; Free Tent-Side Field Cards
              </h1>

              <p className="mt-4 text-lg font-semibold leading-snug text-[#FFD26A] sm:text-xl">
                Stop guessing off a tinted leaf photo before you reach for the watering can.
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Start with <strong className="font-semibold text-white">The AI Grow Guide</strong>, Eli Duffy&apos;s
                107-page color field manual for adult home growers. Pair a wide pot shot with a sharp close-up, verify
                the physical checks an AI chat misses, and keep your next move calm and repeatable using a phone camera
                and paper.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-white/85">
                {flagship.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-landing-green"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <AmazonTrustCta
                  href={flagship.primaryUrl}
                  label="View Paperback on Amazon"
                  bookId="ai-grow-guide-paperback"
                  location="books-hero"
                  variant="gold"
                />
                <AmazonTrustCta
                  href={flagship.kindleUrl}
                  label="View Kindle on Amazon"
                  bookId="ai-grow-guide-kindle"
                  location="books-hero"
                  variant="outline"
                />
              </div>

              {/* Verified Author Amazon Ratings Trust Strip (Halo Proof + New Release Review Invite) */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
                <a
                  href="#all-books"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FFA41C]/35 bg-[#FFA41C]/10 px-3 py-1.5 font-semibold text-white transition hover:border-[#FFA41C]/65"
                >
                  <AmazonStars score={5} sizeClass="h-3.5 w-3.5" />
                  <span className="font-bold text-[#FFD26A]">5.0</span>
                  <span className="text-white/75">IPM Playbook on Amazon</span>
                </a>
                <a
                  href="#all-books"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FFA41C]/30 bg-[#FFA41C]/[0.07] px-3 py-1.5 font-semibold text-white transition hover:border-[#FFA41C]/60"
                >
                  <AmazonStars score={4.5} sizeClass="h-3.5 w-3.5" />
                  <span className="font-bold text-[#FFD26A]">4.5</span>
                  <span className="text-white/75">AI High on Amazon</span>
                </a>
                <a
                  href={amazonReviewUrl(flagship.kindleAsin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="books-hero:first-review-ai-grow-guide"
                  data-analytics-manual="true"
                  onClick={() =>
                    trackEvent('amazon_review_click', {
                      book: 'ai-grow-guide',
                      location: 'books-hero-pill',
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-landing-green/35 bg-landing-green/10 px-3 py-1.5 font-semibold text-landing-green transition hover:border-[#FFD26A]/60 hover:text-[#FFD26A]"
                >
                  <span>Already read The AI Grow Guide? Leave a rating</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60">
                <span>Color Paperback, Kindle eBook, and Kindle Unlimited on Amazon.</span>
                <a
                  href="#free-tools"
                  className="inline-flex items-center gap-1.5 font-semibold text-landing-green transition hover:text-landing-green-glow"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Jump to free PDF &amp; CSV cards</span>
                </a>
              </div>
            </div>

            {/* Right visual cover stage */}
            <div className="relative flex flex-col items-center">
              <div className="relative w-full max-w-[440px] rounded-3xl border border-white/12 bg-gradient-to-b from-[#0d1a13] via-[#070f0b] to-[#050806] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:p-8">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span className="font-semibold uppercase tracking-[0.16em] text-landing-green">
                    New Release
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-medium text-white/75">
                    107 Color Pages
                  </span>
                </div>

                <div className="mt-5 flex justify-center">
                  <a
                    href={flagship.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta-location="books-hero-cover:ai-grow-guide"
                    data-analytics-manual="true"
                    onClick={() =>
                      trackEvent('amazon_book_click', {
                        book: 'ai-grow-guide-cover',
                        link_url: flagship.primaryUrl,
                        location: 'books-hero-cover',
                      })
                    }
                    className="group relative block"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -inset-4 rounded-2xl bg-[radial-gradient(circle,rgba(29,185,84,0.22),transparent_70%)] opacity-80 blur-xl transition group-hover:opacity-100"
                    />
                    <img
                      src={flagship.cover.src}
                      alt={flagship.cover.alt}
                      width={flagship.cover.width}
                      height={flagship.cover.height}
                      className="relative max-h-[380px] w-auto rounded-lg border border-white/15 object-contain shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition duration-300 group-hover:-translate-y-1"
                    />
                  </a>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center font-sans">
                  <div>
                    <p className="text-base font-bold text-white">6</p>
                    <p className="text-[11px] text-white/55">Symptom Checks</p>
                  </div>
                  <div className="border-x border-white/10">
                    <p className="text-base font-bold text-white">4</p>
                    <p className="text-[11px] text-white/55">Worked Cases</p>
                  </div>
                  <div>
                    <p className="text-base font-bold text-white">5</p>
                    <p className="text-[11px] text-white/55">Tent Cards</p>
                  </div>
                </div>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <AmazonRatingSlot
                    reviewHref={amazonReviewUrl(flagship.kindleAsin)}
                    bookId={flagship.id}
                    location="books-hero-card"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Prominent Platinum Authority Recognition Banner */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-[#FFD26A]/25 bg-gradient-to-b from-[#0b1711] via-[#070f0b] to-[#050907] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] sm:p-8">
            <div className="flex flex-col items-center text-center font-sans">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD26A]/35 bg-[#FFD26A]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD26A]">
                <span>Recognized Pioneer in AI &amp; Cannabis · Featured In</span>
              </span>
              <div className="mt-5 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08130e] px-3 py-3 sm:px-6 sm:py-4">
                <img
                  src="/images/recognition/recognition-platinum.webp"
                  alt="Eli Duffy and MasterGrowbot AI recognized by Forbes, Business Insider, The Denver Post, and University of Colorado Boulder"
                  width={1600}
                  height={533}
                  className="mx-auto h-auto w-full max-w-3xl object-contain"
                />
              </div>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {AUTHORITY_CREDENTIALS.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-landing-green/30 bg-landing-green/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white/85"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1A: ELI DUFFY FOUNDER AUTHORITY & PEER RECOGNITION */}
        <section
          aria-labelledby="author-authority-heading"
          className="relative z-10 border-t border-white/[0.07] bg-[#050b08] px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-3xl bg-landing-green/12 blur-2xl"
                />
                <div className="relative overflow-hidden rounded-3xl border border-landing-green/25 bg-black/50 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                  <img
                    src="/images/ai-strategy/eli-arcview-investor-forum.png"
                    alt="Eli Duffy delivering a keynote presentation at the ArcView Investor Forum in Las Vegas"
                    width={960}
                    height={640}
                    className="aspect-[3/2] w-full rounded-2xl object-cover object-top"
                  />
                  <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-1 font-sans">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD26A]">
                        Eli Duffy · Author &amp; Founder
                      </p>
                      <p className="text-xs text-white/65">
                        Keynote Speaker · ArcView Investor Forum, Las Vegas
                      </p>
                    </div>
                    <span className="rounded-full border border-[#FFA41C]/40 bg-[#FFA41C]/12 px-2.5 py-1 text-[11px] font-bold text-[#FFD26A]">
                      5.0★ &amp; 4.5★ Author
                    </span>
                  </div>
                </div>
              </div>

              <div className="font-sans">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-landing-green">
                  About the Author · Convergence of AI &amp; Cannabis
                </p>
                <h2
                  id="author-authority-heading"
                  className="mt-2.5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
                >
                  A Decade Building at the Intersection of Cannabis Cultivation and AI
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                  Eli Duffy founded <strong className="text-white">GrowBot</strong>, the first cannabis growing app on
                  the Apple App Store, and later co-founded and served as CEO of{' '}
                  <strong className="text-white">Grownetics</strong>, pioneering early machine learning and sensor
                  systems for commercial cultivation. Along the way, his work earned recognition from Forbes, Business
                  Insider, The Denver Post, the CU Boulder New Venture Challenge, and The Cannabist Best Technology
                  Awards.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  Today, as Founder of <strong className="text-white">MasterGrowbot AI</strong> and{' '}
                  <strong className="text-white">InfuseKit</strong>, Eli puts those ten years of grow-room troubleshooting
                  into clear, no-fluff books and phone-first tools any legal adult home grower can use before dinner.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {INDUSTRY_QUOTES.map((item) => (
                    <figure
                      key={item.name}
                      className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <blockquote className="text-xs leading-relaxed text-white/80">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                      <figcaption className="mt-3 flex items-center gap-2.5 border-t border-white/10 pt-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          width={40}
                          height={40}
                          className="h-9 w-9 shrink-0 rounded-full border border-white/15 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white">{item.name}</p>
                          <p className="truncate text-[11px] text-white/55">{item.role}</p>
                        </div>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1B: EDITORIAL WORKBENCH PHOTO + TRUST PSYCHOLOGY STRIP */}
        <section
          aria-labelledby="bench-standard-heading"
          className="relative z-10 border-t border-white/[0.07] px-4 py-14 sm:px-6 sm:py-16"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1510] via-[#070d0a] to-[#050806] p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/50">
              <img
                src="/images/books/books-tent-bench-editorial.webp"
                alt="Grow-room wooden workbench with brass loupe, open paper notebook, black pen, and a cannabis fan leaf on slate stone"
                width={1408}
                height={792}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="font-sans">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFD26A]">
                Why Growers Keep These Books Beside the Tent
              </p>
              <h2
                id="bench-standard-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                One Avoided Mistake Pays for the Book Many Times Over
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/72 sm:text-base">
                One wrong flush, an unnecessary bottle of cal-mag, or a missed mite colony in week four of flower costs
                weeks of electricity and trim weight. Every guide in this library is written to slow down knee-jerk
                guesses and turn a phone photo plus a two-minute physical check into a clear next move.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <p className="text-xs font-bold text-[#FFD26A]">Proven Track Record</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/65">
                    5.0 stars on the IPM Playbook and 4.5 stars on AI High on Amazon.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <p className="text-xs font-bold text-landing-green">Zero Gadget Tax</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/65">
                    Works with your smartphone camera, a pen, and our free printable cards.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <p className="text-xs font-bold text-white">Try Free First</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/65">
                    Download the 4x6 Leaf Check cards below before you buy a single page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: LOOK INSIDE GALLERY */}
        <section
          id="look-inside"
          aria-labelledby="look-inside-heading"
          className="relative z-10 border-t border-white/[0.07] bg-[#060c09] px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="font-sans">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-landing-green">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Look Inside The AI Grow Guide</span>
                </p>
                <h2
                  id="look-inside-heading"
                  className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
                >
                  Real Pages Built to Stay Open Beside the Tent
                </h2>
              </div>
              <p className="max-w-md text-sm text-white/65">
                Inspect the actual charts, worked cases, real lighting comparisons, and writable field cards before you
                buy on Amazon.
              </p>
            </div>

            {/* Selector pills */}
            <div
              className="mt-7 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Preview spreads from The AI Grow Guide"
            >
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlideIdx}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    idx === activeSlideIdx
                      ? 'border-[#FFD26A]/65 bg-[#FFD26A]/15 text-[#FFD26A]'
                      : 'border-white/12 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>

            <div className="mt-5 overflow-hidden rounded-3xl border border-white/10 bg-[#0b1510] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.55)] sm:p-7">
              <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-white/[0.08] bg-[#08100c] p-3 sm:min-h-[430px] sm:p-6">
                <img
                  key={activeSlide.src}
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  width={activeSlide.width}
                  height={activeSlide.height}
                  className="max-h-[460px] w-auto max-w-full rounded-lg object-contain shadow-[0_18px_45px_rgba(0,0,0,0.6)]"
                />
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-white/75">{activeSlide.alt}.</p>
                <AmazonTrustCta
                  href={flagship.primaryUrl}
                  label="Inspect on Amazon"
                  bookId="ai-grow-guide-look-inside"
                  location="books-look-inside"
                  variant="gold"
                  className="shrink-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE 60-SECOND P04 DECISION CHECK */}
        <section
          aria-labelledby="p04-case-heading"
          className="relative z-10 border-t border-white/[0.07] px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-5xl rounded-3xl border border-landing-green/25 bg-gradient-to-br from-[#0c1a12] via-[#070f0b] to-[#050806] p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-landing-green">
              <Leaf className="h-4 w-4" aria-hidden="true" />
              <span>60-Second Tent Check · From Chapter 1</span>
            </div>

            <h2
              id="p04-case-heading"
              className="mt-3 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Why One Wide Photo Saves You From Making a Bad Call
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/45 p-5 font-sans">
                <p className="text-xs font-bold uppercase tracking-wider text-white/55">
                  Tuesday 7:45 AM · Plant P04 (Week 4 Flower)
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  You open the tent before coffee and snap one close-up of a drooping upper fan leaf under warm light.
                  The chat reply sounds confident: <span className="italic text-white">&ldquo;Classic underwatering. Give a full watering now.&rdquo;</span>
                </p>
                <p className="mt-3 text-sm font-medium text-[#FFD26A]">
                  What should you check in 30 seconds before picking up the watering can?
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-landing-green/25 bg-landing-green/[0.05] p-5 font-sans">
                {!revealDecision ? (
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-landing-green">
                        Test the Second View
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/75">
                        A tight leaf shot hides the pot rim, the saucer underneath, and how heavy the container feels.
                        Tap below to see what reversed the first guess on Plant P04.
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-expanded={revealDecision}
                      onClick={() => {
                        setRevealDecision(true);
                        trackEvent('books_case_reveal', { case_id: 'p04_saucer_reversal' });
                      }}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-landing-green px-5 py-3 text-sm font-extrabold text-black transition hover:bg-landing-green-glow"
                    >
                      <span>Reveal What the Second View Changed</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-landing-green">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Decision Reversed Before Pouring Water</span>
                    </p>
                    <p className="text-sm leading-relaxed text-white/85">
                      Stepping back to include the pot rim showed <strong className="text-white">half an inch of cold standing water in the saucer</strong> and
                      a heavy pot. Watering again would have suffocated the roots. The real move: dump the saucer,
                      skip watering for 24 hours, and re-check pot weight tomorrow morning.
                    </p>
                    <p className="text-xs text-white/60">
                      Inside <strong className="text-white/85">The AI Grow Guide</strong>, you get four worked cases
                      like this, including one where the evidence genuinely stays unsettled until tomorrow&apos;s check.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: FREE UN-GATED COMPANION RESOURCES */}
        <section
          id="free-tools"
          aria-labelledby="free-tools-heading"
          className="relative z-10 border-t border-white/[0.07] bg-[#060c09] px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl font-sans">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-landing-green">
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Free Companion Tools · Zero Signup Required</span>
              </p>
              <h2
                id="free-tools-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Download the Printable Tent Cards &amp; Workflow Templates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                Keep these beside your tent on paper or open them on your phone. Every PDF, CSV log, and prompt file
                downloads in one click with no email gate and no review required.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
              {/* Resource 1: The Leaf Check */}
              <article className="flex flex-col rounded-3xl border border-white/10 bg-[#0b1510] p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="font-sans">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-green/35 bg-landing-green/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-landing-green">
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>5-Minute Tent Tool</span>
                    </span>
                    <h3 className="mt-3 text-2xl font-bold text-white">The Leaf Check</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                      Take one repeatable wide-and-close photo pair, write a 4-line dated note with a pen, and decide
                      your next check without second-guessing yesterday&apos;s photo.
                    </p>
                  </div>
                </div>
                <DownloadList items={LEAF_CHECK_DOWNLOADS} group="leaf_check" />
              </article>

              {/* Resource 2: Five AI Workflows Worth Keeping */}
              <article className="flex flex-col rounded-3xl border border-white/10 bg-[#0b1510] p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="font-sans">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD26A]/35 bg-[#FFD26A]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFD26A]">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Editable Templates &amp; Prompts</span>
                    </span>
                    <h3 className="mt-3 text-2xl font-bold text-white">
                      Five AI Workflows Worth Keeping
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                      Five repeatable jobs that end in a file you can actually use tomorrow: a clean CSV log, neutral
                      photo naming, honest weekly summary, inspection checklist, and plant-sitter handoff.
                    </p>
                  </div>
                </div>
                <DownloadList items={WORKFLOW_DOWNLOADS} group="five_workflows" />
              </article>
            </div>

            {/* Resource 3: Clean Cannabis Edibles Companion Pack */}
            <article className="mt-7 flex flex-col rounded-3xl border border-landing-green/25 bg-gradient-to-br from-[#0d1c14] to-[#08110c] p-6 sm:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="font-sans">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD26A]/35 bg-[#FFD26A]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFD26A]">
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>New · Clean Edibles Kitchen Pack</span>
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-white">
                    The Clean Cannabis Edibles Cookbook Companion Pack
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/70">
                    Free printable 21+ jar safety labels, one-page decarb and 65% dosing fridge card with an InfuseKit App Store QR code, editable batch CSV log, and 5 clean kitchen AI prompts.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="https://www.amazon.com/dp/B0HVYF97MX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FFD26A] px-5 py-2.5 text-sm font-extrabold text-black transition hover:bg-[#ffde8f]"
                  >
                    <span>Paperback ($19.99) &amp; Free Kindle</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={amazonReviewUrl('B0HVYF97MX')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-bold text-white/90 transition hover:border-[#FFD26A]/50 hover:text-[#FFD26A]"
                  >
                    <span>Leave an Honest Amazon Review</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <DownloadList items={CLEAN_EDIBLES_DOWNLOADS} group="clean_edibles" />
            </article>
          </div>
        </section>

        {/* SECTION 5: ALL 3 BOOKS BY ELI DUFFY */}
        <section
          id="all-books"
          aria-labelledby="all-books-heading"
          className="relative z-10 border-t border-white/[0.07] px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="font-sans">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FFD26A]">
                  <AmazonSmileMark className="h-3.5 w-4 text-[#FFD26A]" />
                  <span>Complete Amazon Library</span>
                </div>
                <h2
                  id="all-books-heading"
                  className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
                >
                  All Four Books by Eli Duffy
                </h2>
              </div>
              <p className="max-w-md text-sm text-white/65">
                Pick the guide that matches what is sitting in front of you today. Live pricing, formats, and Kindle
                Unlimited eligibility are shown on Amazon.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
              {CATALOG_BOOKS.map((book, idx) => (
                <article
                  key={book.id}
                  className={`flex flex-col rounded-3xl border p-6 font-sans transition ${
                    idx <= 1
                      ? 'border-[#FFD26A]/40 bg-gradient-to-b from-[#101e16] via-[#09120d] to-[#060a08] shadow-[0_20px_60px_rgba(0,0,0,0.5)]'
                      : 'border-white/10 bg-[#0a120e]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        idx <= 1
                          ? 'bg-[#FFD26A] text-black'
                          : 'border border-landing-green/35 bg-landing-green/10 text-landing-green'
                      }`}
                    >
                      {book.badge}
                    </span>
                    <span className="text-xs text-white/45">Amazon</span>
                  </div>

                  <a
                    href={book.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta-location={`books-grid-cover:${book.id}`}
                    data-analytics-manual="true"
                    onClick={() =>
                      trackEvent('amazon_book_click', {
                        book: `${book.id}-grid-cover`,
                        link_url: book.primaryUrl,
                        location: 'books-grid',
                      })
                    }
                    className="mt-5 flex h-[250px] items-center justify-center rounded-2xl border border-white/[0.08] bg-black/40 p-4"
                  >
                    <img
                      src={book.cover.src}
                      alt={book.cover.alt}
                      width={book.cover.width}
                      height={book.cover.height}
                      className="max-h-[220px] w-auto rounded-md object-contain shadow-[0_14px_34px_rgba(0,0,0,0.7)] transition duration-300 hover:scale-[1.03]"
                    />
                  </a>

                  <h3 className="mt-5 text-xl font-bold text-white">{book.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#FFD26A]/90">{book.subtitle}</p>
                  <div className="mt-3">
                    <AmazonRatingSlot
                      score={book.amazonRating?.score}
                      label={book.amazonRating?.label}
                      reviewHref={amazonReviewUrl(book.paperbackAsin)}
                      bookId={book.id}
                      location="books-grid-rating"
                    />
                    {book.reviewPromptNote && (
                      <p className="mt-2 rounded-xl border border-[#FFD26A]/20 bg-[#FFD26A]/[0.05] px-3 py-2 text-[11px] leading-relaxed text-white/75">
                        {book.reviewPromptNote}{' '}
                        <a
                          href={amazonReviewUrl(book.paperbackAsin)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#FFD26A] underline underline-offset-2 hover:text-[#ffe094]"
                        >
                          Write an honest review on Amazon
                        </a>
                      </p>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{book.summary}</p>

                  <div className="mt-4 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-landing-green">
                      Best for
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">{book.bestFor}</p>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-white/75">
                    {book.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-landing-green"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-col gap-2.5">
                      <AmazonTrustCta
                        href={book.primaryUrl}
                        label={book.id === 'clean-edibles-cookbook' ? 'Full-Color Paperback ($19.99)' : 'Paperback on Amazon'}
                        bookId={`${book.id}-paperback`}
                        location="books-grid"
                        variant={idx <= 1 ? 'gold' : 'emerald'}
                        className="w-full"
                      />
                      <AmazonTrustCta
                        href={book.kindleUrl}
                        label={book.id === 'clean-edibles-cookbook' ? 'Kindle ($0.00 Free Dec 14 to 16)' : 'Kindle on Amazon'}
                        bookId={`${book.id}-kindle`}
                        location="books-grid"
                        variant="outline"
                        className="w-full"
                      />
                    </div>
                    <p className="mt-3 text-center text-[11px] text-white/45">
                      {book.formatsNote}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: MASTERGROWBOT AI APP COMPANION BAND */}
        <section
          aria-labelledby="app-companion-heading"
          className="relative z-10 border-t border-white/[0.07] bg-[#060c09] px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-6xl rounded-3xl border border-landing-green/25 bg-gradient-to-br from-landing-green/[0.09] via-[#09130d] to-[#050806] p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl font-sans">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-landing-green">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pair the Book With the App</span>
              </p>
              <h2
                id="app-companion-heading"
                className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Scan Leaves &amp; Track Grow Notes Inside MasterGrowbot AI
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                Want your plant photos, watering dates, and VPD checks saved in one journal on iPhone or Android? Pair
                the field method from <strong className="text-white">The AI Grow Guide</strong> with the MasterGrowbot
                AI app and our free web calculators.
              </p>
              <p className="mt-2.5 text-xs font-medium text-white/60">
                Eligible new Pro subscribers can try 3 days free.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-landing-green">
                <Link to="/vpd-calculator" className="underline-offset-4 hover:underline">
                  VPD Calculator
                </Link>
                <span className="text-white/25">·</span>
                <Link to="/cannabis-symptom-checker" className="underline-offset-4 hover:underline">
                  Symptom Checker
                </Link>
                <span className="text-white/25">·</span>
                <Link to="/grow-guides" className="underline-offset-4 hover:underline">
                  Grow Guides
                </Link>
                <span className="text-white/25">·</span>
                <Link to="/" className="underline-offset-4 hover:underline">
                  MasterGrowbot AI Home
                </Link>
              </div>
            </div>

            <div className="mt-6 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
              <a
                href={appStoreUrl('books')}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="books-app-band:ios"
                data-analytics-manual="true"
                onClick={() => trackEvent('app_store_click', { location: 'books_page' })}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-landing-green px-6 py-3 text-sm font-extrabold text-black transition hover:bg-landing-green-glow"
              >
                <span>Download on iOS</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={playStoreUrl('books')}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="books-app-band:android"
                data-analytics-manual="true"
                onClick={() => trackEvent('play_store_click', { location: 'books_page' })}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-6 py-3 text-sm font-bold text-white transition hover:border-landing-green/50 hover:bg-white/[0.09]"
              >
                <span>Get on Google Play</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 7: COMPLIANT HONEST-REVIEW INVITATION */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="relative z-10 border-t border-white/[0.07] px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-[#0a130e] p-6 sm:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl font-sans">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FFD26A]">
                  <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>For Readers Who Have Finished a Book</span>
                </p>
                <h2
                  id="reviews-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  Leave an Honest Review on Amazon
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                  Already read one of Eli&apos;s books? An honest review on Amazon helps other home growers decide if
                  the book fits their tent. Nothing is required to download the free cards above, and every honest
                  opinion is welcome.
                </p>
              </div>
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-white/65">
                <ShieldCheck className="h-4 w-4 text-landing-green" aria-hidden="true" />
                <span>Direct Amazon review links</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CATALOG_BOOKS.map((book) => (
                <a
                  key={book.id}
                  href={amazonReviewUrl(book.kindleAsin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location={`books-review:${book.id}`}
                  data-analytics-manual="true"
                  onClick={() =>
                    trackEvent('amazon_review_click', {
                      book: book.id,
                      asin: book.kindleAsin,
                    })
                  }
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/40 px-4 py-3.5 font-sans transition hover:border-[#FFD26A]/55 hover:bg-white/[0.04]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white group-hover:text-[#FFD26A]">
                      {book.title}
                    </p>
                    <p className="mt-0.5 text-xs text-white/55">
                      {book.amazonRating
                        ? `${book.amazonRating.score.toFixed(1)} on Amazon · Add your honest rating`
                        : 'New release · Be one of the first to rate'}
                    </p>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-[#FFD26A]/80 transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: GROWER FAQS */}
        <section
          aria-labelledby="books-faq-heading"
          className="relative z-10 border-t border-white/[0.07] bg-[#060c09] px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-4xl font-sans">
            <h2
              id="books-faq-heading"
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Common Questions About the Books &amp; Free Cards
            </h2>
            <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0a120e]">
              {BOOK_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="p-5 sm:p-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-white"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-landing-green transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-white/72">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Discreet access line for past Whop Playbook / Quickstart buyers */}
            <div className="mt-10 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-4 text-xs text-white/60 sm:flex sm:items-center sm:justify-between sm:gap-4">
              <p>
                Purchased an earlier digital Playbook or Quickstart through Whop? Your files stay active with your
                purchase email.
              </p>
              <div className="mt-3 flex shrink-0 flex-wrap gap-4 sm:mt-0">
                <a
                  href={PLAYBOOK_FILES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-landing-green hover:underline"
                >
                  Open Playbook files
                </a>
                <a
                  href={QUICKSTART_FILES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-landing-green hover:underline"
                >
                  Open Quickstart files
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
      <MobileDownloadBar />
    </div>
  );
}
