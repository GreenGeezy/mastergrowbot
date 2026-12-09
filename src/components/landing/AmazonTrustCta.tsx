import { ExternalLink } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export function AmazonSmileMark({ className = 'h-4 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 10.5C8.6 15.2 17.6 15.4 23.2 11.1"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M20.2 9.4L24.4 10.6L22.6 14.6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AmazonStars({
  score,
  sizeClass = 'h-4 w-4',
}: {
  score: number;
  sizeClass?: string;
}) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => {
        const full = score >= i;
        const half = !full && score >= i - 0.5;
        if (full) {
          return (
            <svg key={i} viewBox="0 0 20 20" fill="#FFA41C" className={sizeClass}>
              <path d="M10 1.6l2.53 5.13 5.66.82-4.1 4 0.97 5.64L10 14.52l-5.06 2.67.97-5.64-4.1-4 5.66-.82L10 1.6z" />
            </svg>
          );
        }
        if (half) {
          const clipId = `half-star-${i}`;
          return (
            <svg key={i} viewBox="0 0 20 20" className={sizeClass}>
              <defs>
                <clipPath id={clipId}>
                  <rect x="0" y="0" width="10" height="20" />
                </clipPath>
              </defs>
              <path
                d="M10 1.6l2.53 5.13 5.66.82-4.1 4 0.97 5.64L10 14.52l-5.06 2.67.97-5.64-4.1-4 5.66-.82L10 1.6z"
                fill="rgba(255,164,28,0.22)"
                stroke="#FFA41C"
                strokeWidth="1.1"
              />
              <path
                d="M10 1.6l2.53 5.13 5.66.82-4.1 4 0.97 5.64L10 14.52l-5.06 2.67.97-5.64-4.1-4 5.66-.82L10 1.6z"
                fill="#FFA41C"
                clipPath={`url(#${clipId})`}
              />
            </svg>
          );
        }
        return (
          <svg
            key={i}
            viewBox="0 0 20 20"
            fill="none"
            stroke="#FFA41C"
            strokeWidth="1.4"
            className={`${sizeClass} opacity-75`}
          >
            <path d="M10 1.6l2.53 5.13 5.66.82-4.1 4 0.97 5.64L10 14.52l-5.06 2.67.97-5.64-4.1-4 5.66-.82L10 1.6z" />
          </svg>
        );
      })}
    </span>
  );
}

export function AmazonRatingSlot({
  score,
  label,
  reviewHref,
  bookId,
  location,
}: {
  score?: number;
  label?: string;
  reviewHref?: string;
  bookId: string;
  location: string;
}) {
  if (typeof score === 'number' && label) {
    return (
      <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#FFA41C]/30 bg-[#FFA41C]/[0.09] px-3 py-2 text-xs font-sans">
        <AmazonStars score={score} sizeClass="h-3.5 w-3.5" />
        <span className="font-bold text-[#FFD26A]">{score.toFixed(1)}</span>
        <span className="text-white/75">{label}</span>
      </div>
    );
  }

  return (
    <a
      href={reviewHref}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-location={`${location}:first-review-${bookId}`}
      data-analytics-manual="true"
      onClick={() =>
        trackEvent('amazon_review_click', {
          book: bookId,
          location,
        })
      }
      className="group inline-flex flex-wrap items-center gap-2 rounded-xl border border-landing-green/35 bg-landing-green/[0.08] px-3 py-2 text-xs font-sans transition hover:border-[#FFD26A]/60 hover:bg-[#FFA41C]/[0.12]"
    >
      <AmazonStars score={0} sizeClass="h-3.5 w-3.5" />
      <span className="font-semibold text-white group-hover:text-[#FFD26A]">
        New Release · Read it? Leave an honest Amazon rating
      </span>
      <ExternalLink className="h-3 w-3 text-[#FFD26A] opacity-80" aria-hidden="true" />
    </a>
  );
}

interface AmazonTrustCtaProps {
  href: string;
  label?: string;
  bookId: string;
  location: string;
  variant?: 'gold' | 'emerald' | 'outline';
  className?: string;
}

export function AmazonTrustCta({
  href,
  label = 'View on Amazon',
  bookId,
  location,
  variant = 'gold',
  className = '',
}: AmazonTrustCtaProps) {
  const styles = {
    gold: 'border border-[#FFCA58]/50 bg-gradient-to-b from-[#FFD26A] to-[#F3A01A] text-[#0A110D] shadow-[0_10px_28px_rgba(243,160,26,0.28)] hover:brightness-105',
    emerald:
      'border border-landing-green/50 bg-landing-green text-black shadow-[0_10px_28px_rgba(29,185,84,0.28)] hover:bg-landing-green-glow',
    outline:
      'border border-white/18 bg-white/[0.04] text-white hover:border-[#FFCA58]/55 hover:bg-white/[0.08]',
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-location={`${location}:${bookId}`}
      data-analytics-manual="true"
      onClick={() =>
        trackEvent('amazon_book_click', {
          book: bookId,
          link_url: href,
          location,
        })
      }
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-extrabold tracking-tight transition hover:-translate-y-0.5 ${styles} ${className}`}
    >
      <AmazonSmileMark
        className={`h-4 w-5 shrink-0 ${variant === 'outline' ? 'text-[#FFCA58]' : 'text-current'}`}
      />
      <span>{label}</span>
      <ExternalLink className="h-3.5 w-3.5 opacity-80 transition group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}
