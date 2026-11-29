import { Link } from 'react-router-dom';
import { Monitor } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { webProLive } from '@/lib/webPro';

/**
 * Desktop only by default (required on free calculators so phone visitors keep one clear choice: the app).
 * Eligible grow guides can pass showOnMobile to display a secondary browser scan link below the app buttons.
 * Renders nothing until Web Pro is on sale.
 */
export default function WebProInvite({ location, align = 'center', showOnMobile = false }: { location: string; align?: 'center' | 'left'; showOnMobile?: boolean }) {
  if (!webProLive) return null;
  const visibility = showOnMobile ? 'flex flex-wrap' : 'hidden lg:flex';
  return (
    <p className={`mt-4 ${visibility} items-center ${align === 'left' ? 'justify-start' : 'justify-center'} gap-2 border-t border-white/10 pt-4 font-sans text-sm text-white/60`}>
      <Monitor className="h-4 w-4 shrink-0 text-white/45" aria-hidden="true" /> {showOnMobile ? 'Want to test in your browser first?' : 'At your computer?'}
      <Link to="/pro" data-cta-location={`${location}:web-pro`} onClick={() => trackEvent('web_pro_invite_click', { cta_location: location })} className="font-semibold text-landing-green hover:underline">
        {showOnMobile ? 'Try 1 free plant photo report on Web Pro' : 'Get photo reports in your browser with Web Pro'}
      </Link>
    </p>
  );
}
