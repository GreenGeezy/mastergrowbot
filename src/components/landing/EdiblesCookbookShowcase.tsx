import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  MessageSquareText,
} from 'lucide-react';
import {
  CLEAN_EDIBLES_KINDLE_URL,
  CLEAN_EDIBLES_PAPERBACK_URL,
  amazonReviewUrl,
} from './ctaLinks';
import { AmazonSmileMark, AmazonStars, AmazonTrustCta } from './AmazonTrustCta';
import { CLEAN_EDIBLES_DOWNLOADS } from '@/data/booksCatalog';
import { trackEvent } from '@/lib/analytics';

const PAPERBACK_ASIN = 'B0HVYF97MX';

interface SlideItem {
  src: string;
  label: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  aspect: 'portrait' | 'landscape';
}

const COOKBOOK_SLIDES: SlideItem[] = [
  {
    src: '/images/books/clean-cannabis-edibles-cookbook-cover.webp',
    label: 'Full-Color Cover',
    caption: '84 full-color 7x10 pages built to sit open beside your stove.',
    alt: 'The Clean Cannabis Edibles Cookbook cover by Eli Duffy featuring organic butter, infused olive oil, avocado toast, dark chocolate bark, and a fresh cannabis leaf',
    width: 800,
    height: 1280,
    aspect: 'portrait',
  },
  {
    src: '/images/books/edibles-aplus-01-bases.webp',
    label: '5 Clean Bases & Math',
    caption: '100% seed-oil-free bases paired with conservative 65% dosing tables.',
    alt: 'Five seed-oil-free cannabis infusion bases and 2.5 mg to 10 mg dosing split guide',
    width: 970,
    height: 600,
    aspect: 'landscape',
  },
  {
    src: '/images/books/edibles-aplus-02-recipes.webp',
    label: '50 Organic Recipes',
    caption: 'Sweet and savory dishes spanning Paleo, Keto, Vegan, and Gluten-Free kitchens.',
    alt: 'Four organic cannabis dishes from the cookbook: chimichurri steak drizzle, keto egg bites, vegan brownies, and golden turmeric latte',
    width: 970,
    height: 600,
    aspect: 'landscape',
  },
  {
    src: '/images/books/edibles-aplus-03-infusekit.webp',
    label: 'Paired With InfuseKit',
    caption: 'Scannable App Store QR codes and 5 AI pantry-swap prompts inside.',
    alt: 'The Clean Cannabis Edibles Cookbook paired with the InfuseKit Edibles Made Easy iPhone app pantry scanner',
    width: 970,
    height: 600,
    aspect: 'landscape',
  },
];

const COOKBOOK_BULLETS = [
  'Five 100% seed-oil-free bases: grass-fed ghee, organic coconut oil, pure C8 MCT oil, cold-pressed EVOO, and avocado oil',
  '50 whole-food sweet and savory recipes (28 Paleo, 20+ Keto, 28+ Vegan, 45+ Gluten-Free) with macros and clean swaps',
  'Exact 2.5 mg / 5 mg / 10 mg fat-split math, printable 21+ jar labels, and scannable InfuseKit QR codes inside',
];

export default function EdiblesCookbookShowcase() {
  const [slideIdx, setSlideIdx] = useState(0);
  const active = COOKBOOK_SLIDES[slideIdx];

  const stepSlide = (dir: number) => {
    setSlideIdx((prev) => (prev + dir + COOKBOOK_SLIDES.length) % COOKBOOK_SLIDES.length);
  };

  return (
    <section
      id="cookbook"
      aria-labelledby="edibles-cookbook-heading"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#13081a] via-[#0c110f] to-[#070b09] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_420px_at_18%_20%,rgba(255,210,106,0.08),transparent_68%),radial-gradient(640px_420px_at_85%_85%,rgba(200,243,29,0.09),transparent_70%)]"
      />

      <div className="ik-wrap relative z-10">
        {/* Top editorial transition header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD26A]/35 bg-[#FFD26A]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#FFD26A]">
              <AmazonSmileMark className="h-3.5 w-4 text-[#FFD26A]" />
              <span>Official Companion Book · Now Live on Amazon</span>
            </div>
            <h2
              id="edibles-cookbook-heading"
              className="mt-3.5 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Want a Full-Color Cookbook Beside Your Stove?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
              Built by Eli Duffy as the physical kitchen companion to InfuseKit. Flip through the inside pages below, grab the Free Kindle Launch Edition (Dec 14 to 16), or order the 7x10 Full-Color Paperback on Amazon.
            </p>
          </div>
          <Link
            to="/books"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#c8f31d] transition hover:text-[#ddff6b]"
          >
            <span>See all 4 Eli Duffy books</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Main Luxury Slideshow + Conversion Card */}
        <div className="mt-8 grid grid-cols-1 gap-8 rounded-3xl border border-white/12 bg-gradient-to-br from-[#121916]/95 via-[#0b110f]/95 to-[#0d0812]/95 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.6)] sm:p-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:p-10">
          {/* Left: Interactive 4-Slide Look-Inside Stage */}
          <div className="flex flex-col">
            <div className="relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#080d0b] p-5 sm:min-h-[420px]">
              <div className="absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFD26A] backdrop-blur">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Look Inside · {slideIdx + 1} / {COOKBOOK_SLIDES.length}</span>
              </div>

              <img
                key={active.src}
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                loading="lazy"
                decoding="async"
                className={
                  active.aspect === 'portrait'
                    ? 'max-h-[340px] w-auto rounded-lg object-contain shadow-[0_22px_54px_rgba(0,0,0,0.75)] sm:max-h-[370px]'
                    : 'max-h-[340px] w-full rounded-lg object-contain shadow-[0_18px_46px_rgba(0,0,0,0.65)] sm:max-h-[370px]'
                }
              />

              {/* Prev / Next Controls */}
              <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous cookbook preview slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition hover:border-[#c8f31d]/60 hover:text-[#c8f31d]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="truncate rounded-full border border-white/12 bg-black/80 px-3.5 py-1 text-xs font-semibold text-white/85 backdrop-blur">
                  {active.label}
                </span>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Next cookbook preview slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition hover:border-[#c8f31d]/60 hover:text-[#c8f31d]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <p className="mt-3 text-center text-xs text-white/65">{active.caption}</p>

            {/* Clickable Slide Selector Pills */}
            <div
              className="mt-3.5 flex flex-wrap items-center justify-center gap-2"
              role="tablist"
              aria-label="Cookbook inside preview slides"
            >
              {COOKBOOK_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIdx;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSlideIdx(idx)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                      isActive
                        ? 'border-[#FFD26A]/70 bg-[#FFD26A]/15 text-[#FFD26A]'
                        : 'border-white/12 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {slide.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Amazon Conversion, Proven Author Trust & Compliant Review Card */}
          <div className="flex flex-col justify-center font-sans">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFD26A] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-black">
                Free Kindle Dec 14 to 16
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFA41C]/30 bg-[#FFA41C]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#FFD26A]">
                <AmazonStars score={5} sizeClass="h-3 w-3" />
                <span>5.0★ &amp; 4.5★ Amazon Author</span>
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              The Clean Cannabis Edibles Cookbook
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#c8f31d]">
              50 Healthy Organic Recipes, Easy Butter &amp; Oil Infusions, and Foolproof Dosing Math
            </p>

            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white/80">
              {COOKBOOK_BULLETS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c8f31d]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* High-Trust Amazon Buy CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <AmazonTrustCta
                href={CLEAN_EDIBLES_PAPERBACK_URL}
                label="Full-Color Paperback ($19.99)"
                bookId="clean-edibles-paperback"
                location="edibles-bottom-slideshow"
                variant="gold"
                className="flex-1"
              />
              <AmazonTrustCta
                href={CLEAN_EDIBLES_KINDLE_URL}
                label="Free Kindle (Dec 14 to 16)"
                bookId="clean-edibles-kindle"
                location="edibles-bottom-slideshow"
                variant="outline"
                className="flex-1"
              />
            </div>

            <p className="mt-2.5 text-xs text-white/55">
              Also included free with Kindle Unlimited. Ships directly via Amazon Prime.
            </p>

            {/* Reciprocity Strip: Free Printable Kitchen Downloads */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#c8f31d]">
                Free Companion Printables · Instant Download (Zero Signup)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {CLEAN_EDIBLES_DOWNLOADS.slice(0, 3).map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    download
                    onClick={() =>
                      trackEvent('book_resource_download', {
                        group: 'edibles_bottom_slideshow',
                        file_title: item.title,
                        format: item.format,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white/85 transition hover:border-[#c8f31d]/60 hover:text-[#c8f31d]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.title.replace('Clean Kitchen ', '').replace('Printable 21+ ', '21+ ')} ({item.format})</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Warm, 100% Amazon-Policy-Compliant Honest Review Invitation */}
            <div className="mt-4 rounded-2xl border border-[#FFD26A]/25 bg-[#FFD26A]/[0.06] p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFD26A]">
                    <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Already cooking from the book?</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    Real kitchen feedback helps other health-minded cooks find clean, accurately dosed recipes. Every honest review on Amazon means a lot.
                  </p>
                </div>
                <a
                  href={amazonReviewUrl(PAPERBACK_ASIN)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="edibles-bottom-slideshow:review-clean-edibles"
                  data-analytics-manual="true"
                  onClick={() =>
                    trackEvent('amazon_review_click', {
                      book: 'clean-edibles-cookbook',
                      location: 'edibles-bottom-slideshow',
                    })
                  }
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#FFD26A]/55 bg-[#FFD26A]/15 px-4 py-2 text-xs font-extrabold text-[#FFD26A] transition hover:bg-[#FFD26A] hover:text-black"
                >
                  <span>Write an Honest Review</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
