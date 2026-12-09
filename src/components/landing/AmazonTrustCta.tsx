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
