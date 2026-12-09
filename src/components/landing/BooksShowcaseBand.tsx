import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { CATALOG_BOOKS } from '@/data/booksCatalog';
import { amazonReviewUrl } from './ctaLinks';
import { AmazonRatingSlot, AmazonSmileMark, AmazonStars, AmazonTrustCta } from './AmazonTrustCta';

export default function BooksShowcaseBand() {
  const [bookIdx, setBookIdx] = useState(0);
  const [mediaIdx, setMediaIdx] = useState(0);

  const activeBook = CATALOG_BOOKS[bookIdx];
  const allSlides = [
    {
      src: activeBook.cover.src,
      fallbackSrc: undefined,
      label: 'Book Cover',
      alt: activeBook.cover.alt,
      width: activeBook.cover.width,
      height: activeBook.cover.height,
      aspect: 'portrait' as const,
    },
    ...activeBook.gallery,
  ];
  const safeMediaIdx = mediaIdx < allSlides.length ? mediaIdx : 0;
  const activeSlide = allSlides[safeMediaIdx];

  const selectBook = (idx: number) => {
    setBookIdx(idx);
    setMediaIdx(0);
  };

  const stepBook = (dir: number) => {
    const next = (bookIdx + dir + CATALOG_BOOKS.length) % CATALOG_BOOKS.length;
    selectBook(next);
  };

  return (
    <section
      id="amazon-books"
      aria-labelledby="books-showcase-heading"
      className="relative z-10 border-t border-white/[0.07] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFCA58]/30 bg-[#FFCA58]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#FFD26A]">
              <AmazonSmileMark className="h-3.5 w-4 text-[#FFD26A]" />
              <span>Available on Amazon</span>
            </div>
            <h2
              id="books-showcase-heading"
              className="mt-3 font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Field Guides Built for Your Grow Space
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/68 sm:text-base">
              Three practical cannabis cultivation and AI books by Eli Duffy, paired with free printable tent cards you can keep beside your plants.
            </p>
          </div>
          <Link
            to="/books"
            data-cta-location="homepage-books-slideshow:all-books-top"
            className="inline-flex items-center gap-2 text-sm font-semibold text-landing-green transition hover:text-landing-green-glow"
          >
            <span>Explore all 3 books &amp; free cards</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Book selector tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Select a book by Eli Duffy"
        >
          {CATALOG_BOOKS.map((book, idx) => {
            const active = idx === bookIdx;
            return (
              <button
                key={book.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectBook(idx)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? 'border-landing-green/60 bg-landing-green/15 text-white shadow-[0_0_24px_rgba(29,185,84,0.18)]'
                    : 'border-white/12 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-landing-green" aria-hidden="true" />
                <span>{book.title}</span>
                {book.amazonRating ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFA41C]/15 px-2 py-0.5 text-[11px] font-bold text-[#FFD26A]">
                    <span>★ {book.amazonRating.score.toFixed(1)}</span>
                  </span>
                ) : (
                  <span className="rounded-full bg-[#FFD26A] px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-black">
                    New
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Main interactive slideshow card */}
        <div className="mt-5 grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1510] via-[#070d0a] to-[#050806] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
          {/* Visual gallery stage */}
          <div className="flex flex-col">
            <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0d1812] p-5 sm:min-h-[390px]">
              <img
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.alt}
                width={activeSlide.width}
                height={activeSlide.height}
                className={
                  activeSlide.aspect === 'portrait'
                    ? 'max-h-[340px] w-auto rounded-lg object-contain shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
                    : 'max-h-[340px] w-full rounded-lg object-contain shadow-[0_16px_40px_rgba(0,0,0,0.55)]'
                }
                onError={(event) => {
                  const img = event.currentTarget;
                  if (activeSlide.fallbackSrc && img.dataset.fallbackUsed !== 'true') {
                    img.dataset.fallbackUsed = 'true';
                    img.src = activeSlide.fallbackSrc;
                  }
                }}
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => stepBook(-1)}
                  aria-label="Previous book"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white/85 backdrop-blur transition hover:border-landing-green/50 hover:text-landing-green"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="rounded-full border border-white/12 bg-black/75 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur">
                  {activeSlide.label}
                </span>
                <button
                  type="button"
                  onClick={() => stepBook(1)}
                  aria-label="Next book"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white/85 backdrop-blur transition hover:border-landing-green/50 hover:text-landing-green"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Inside-the-book thumbnail pills */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {allSlides.map((slide, sIdx) => (
                <button
                  key={`${activeBook.id}-${slide.label}`}
                  type="button"
                  onClick={() => setMediaIdx(sIdx)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    sIdx === safeMediaIdx
                      ? 'border-[#FFD26A]/60 bg-[#FFD26A]/15 text-[#FFD26A]'
                      : 'border-white/10 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>
          </div>

          {/* Copy + High-Trust Amazon Conversion Column */}
          <div className="flex flex-col justify-center font-sans">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-landing-green">
              {activeBook.badge} · By Eli Duffy
            </span>
            <h3 className="mt-2.5 text-2xl font-bold leading-tight text-white sm:text-3xl">
              {activeBook.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#FFD26A]/90">{activeBook.subtitle}</p>
            <div className="mt-3">
              <AmazonRatingSlot
                score={activeBook.amazonRating?.score}
                label={activeBook.amazonRating?.label}
                reviewHref={amazonReviewUrl(activeBook.kindleAsin)}
                bookId={activeBook.id}
                location="homepage-books-slideshow"
              />
            </div>
            <p className="mt-4 text-base font-semibold text-white/95">{activeBook.headline}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
              {activeBook.summary}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-white/85">
              {activeBook.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-landing-green"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <AmazonTrustCta
                href={activeBook.primaryUrl}
                label="View on Amazon"
                bookId={activeBook.id}
                location="homepage-books-slideshow"
                variant="gold"
              />
              <Link
                to="/books#free-tools"
                data-cta-location="homepage-books-slideshow:free-cards"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-landing-green/50 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-landing-green" aria-hidden="true" />
                <span>Free Tent Cards</span>
              </Link>
            </div>
            <p className="mt-3 text-xs text-white/50">
              {activeBook.formatsNote} Live pricing and formats are shown on Amazon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
