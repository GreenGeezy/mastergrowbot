import { AMAZON_BOOK_URL } from './ctaLinks';
import { trackEvent } from '@/lib/analytics';


interface AmazonBookButtonProps {
  className?: string;
  location?: string;
  imageClassName?: string;
  href?: string;
  label?: string;
}

export function AmazonBookButton({
  className = '',
  location = 'unknown',
  href = AMAZON_BOOK_URL,
  label = 'View the book on Amazon',
}: AmazonBookButtonProps) {
  const handleClick = () => {
    trackEvent('amazon_book_click', {
        link_url: href,
        location,
      });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}, opens in new tab`}
      data-cta-location={`${location}:amazon-book`}
      data-analytics-manual="true"
      onClick={handleClick}
      className={`group inline-flex items-center justify-center ${className}`}
    >
      <span className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-amber-200/40 bg-amber-100 px-6 py-3 text-sm font-bold text-black transition hover:bg-white">{label} <span aria-hidden="true">↗</span></span>
    </a>
  );
}
