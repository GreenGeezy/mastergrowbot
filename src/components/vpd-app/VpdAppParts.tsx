import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { VPD_APP_PATH, appStoreUrl, playStoreUrl, vpdAppStoreUrl } from '@/components/landing/ctaLinks';
import './vpd-app.css';

export const VPD_TRIAL_TERMS = 'Free to download. 3 days free for eligible new subscribers, then $29.99 a year or $3.99 a week. Cancel anytime.';

/** VPD Calculator AI is iPhone only, so Android visitors are pointed to MasterGrowbot AI instead. */
export function useIsAndroid() {
  const [android, setAndroid] = useState(false);
  useEffect(() => setAndroid(/Android/i.test(navigator.userAgent)), []);
  return android;
}

function AppleIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.1 12.8c0-2 1.6-3 1.7-3.1-1-1.5-2.6-1.7-3.2-1.7-1.4-.2-2.7.8-3.4.8-.7 0-1.8-.8-2.9-.8-1.5 0-3 .9-3.8 2.2-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.6 2.3 2.8 2.2 1.1 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.7-2.2c.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.4-1-2.4-4.1ZM14.8 6.5c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.8 1 .1 2.1-.5 2.8-1.2Z" /></svg>;
}

interface StoreButtonProps { campaign: string; location: string; label?: string; className?: string }

export function VpdStoreButton({ campaign, location, label = 'Start 3-day free trial', className = '' }: StoreButtonProps) {
  return (
    <a className={`vpa-store ${className}`} href={vpdAppStoreUrl(campaign, location)} data-product-id="vpd-calculator-ai" data-cta-location={`${location}:ios`} rel="noopener">
      <span className="vpa-store-icon"><AppleIcon /></span>
      <span className="vpa-store-text"><b>{label}</b><small>App Store · iPhone</small></span>
    </a>
  );
}

export function VpdQr({ size = 132, children = 'Scan with your iPhone camera' }: { size?: number; children?: React.ReactNode }) {
  return (
    <figure className="vpa-qr">
      <img src="/images/qr/vpd-calculator-ai-download.svg" width={size} height={size} loading="lazy" decoding="async" alt="QR code that opens VPD Calculator AI on the App Store" />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export function VpdPhone({ screen, alt, eager = false, className = '' }: { screen: string; alt: string; eager?: boolean; className?: string }) {
  return (
    <div className={`vpa-phone ${className}`}>
      <img src={`/images/vpd-app/vpd-${screen}.webp`} width={640} height={1385} alt={alt} decoding="async" {...(eager ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })} />
    </div>
  );
}

/** Keeps MasterGrowbot AI one tap away wherever VPD Calculator AI takes the main button. */
export function MasterGrowbotAlternative({ campaign, location }: { campaign: string; location: string }) {
  return (
    <p className="vpa-alt">
      Need plant photo diagnosis or on Android? Get MasterGrowbot AI for{' '}
      <a href={appStoreUrl(campaign)} data-cta-location={`${location}:mgb-ios`}>iPhone</a> or{' '}
      <a href={playStoreUrl(campaign)} data-cta-location={`${location}:android`}>Android</a>.
    </p>
  );
}

interface BandProps {
  campaign: string;
  location: string;
  title: string;
  body: string;
  kicker?: string;
  points?: string[];
  screen?: string;
  screenAlt?: string;
  headingLevel?: 'h2' | 'p';
}

/** Main promo card for calculators and climate guides. Lays itself out by its own width, so it fits any column. */
export function VpdAppBand({ campaign, location, title, body, kicker = 'VPD Calculator AI for iPhone', points, screen = 'dial', screenAlt = 'VPD Calculator AI showing leaf VPD of 1.24 kPa in the flower zone', headingLevel: Heading = 'h2' }: BandProps) {
  const android = useIsAndroid();
  return (
    <aside className="vpa-band" aria-label="VPD Calculator AI app">
      <div className="vpa-band-inner">
        <div className="vpa-band-copy">
          <p className="vpa-brand"><img src="/images/vpd-app/vpd-icon.webp" width={40} height={40} alt="" loading="lazy" />{kicker}</p>
          <Heading className="vpa-band-title">{title}</Heading>
          <p className="vpa-band-body">{body}</p>
          {points && <ul className="vpa-points">{points.map((p) => <li key={p}><Check aria-hidden="true" />{p}</li>)}</ul>}
          {android ? (
            <a className="vpa-store" href={playStoreUrl(campaign)} data-cta-location={`${location}:android-primary`}>
              <span className="vpa-store-text"><b>Get MasterGrowbot AI</b><small>Google Play · VPD Calculator AI is iPhone only</small></span>
            </a>
          ) : (
            <div className="vpa-band-buy">
              <VpdStoreButton campaign={campaign} location={location} />
              <Link to={VPD_APP_PATH} className="vpa-more" data-cta-location={`${location}:vpd-app-page`}>See how it works <ArrowRight aria-hidden="true" /></Link>
            </div>
          )}
          {!android && <p className="vpa-terms">{VPD_TRIAL_TERMS}</p>}
          <MasterGrowbotAlternative campaign={campaign} location={location} />
        </div>
        <div className="vpa-band-visual">
          <VpdPhone screen={screen} alt={screenAlt} />
          <VpdQr size={112}>Scan to get it</VpdQr>
        </div>
      </div>
    </aside>
  );
}

/** One-line link card for pages where another product keeps the main button. */
export function VpdAppCompact({ location, title, body }: { location: string; title: string; body: string }) {
  return (
    <Link to={VPD_APP_PATH} className="vpa-compact" data-cta-location={`${location}:vpd-app-page`}>
      <img src="/images/vpd-app/vpd-icon.webp" width={56} height={56} alt="" loading="lazy" />
      <span><small>New iPhone app</small><b>{title}</b><em>{body}</em></span>
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}

export function VpdAppSidebar({ campaign }: { campaign: string }) {
  return (
    <div className="vpa-side">
      <p className="vpa-brand"><img src="/images/vpd-app/vpd-icon.webp" width={40} height={40} alt="" loading="lazy" />VPD Calculator AI</p>
      <p className="vpa-side-title">Know the exact humidity to aim for.</p>
      <VpdQr size={148}>Scan with your iPhone to start your 3-day free trial</VpdQr>
      <VpdStoreButton campaign={campaign} location="article-sidebar" label="Try it free" />
      <Link to={VPD_APP_PATH} className="vpa-more" data-cta-location="article-sidebar:vpd-app-page">See the app <ArrowRight aria-hidden="true" /></Link>
    </div>
  );
}

/** Logo-style header button, the VPD counterpart of InfuseKitButton. */
export function VpdAppButton({ ctaLocation, className = '' }: { ctaLocation: string; className?: string }) {
  // On the sales page itself, jump to the download section instead of linking to the same page.
  const onSalesPage = useLocation().pathname.replace(/\/$/, '') === VPD_APP_PATH;
  if (onSalesPage) {
    return (
      <a href="#get-app" data-cta-location={`${ctaLocation}:get-app`} aria-label="Get App: VPD Calculator AI" className={`vpa-navbtn ${className}`}>
        <img src="/images/vpd-app/vpd-icon.webp" width={32} height={32} alt="" />
        <span>Get <i>App</i></span>
      </a>
    );
  }
  return (
    <Link to={VPD_APP_PATH} data-cta-location={ctaLocation} aria-label="VPD Calculator AI, the new iPhone app" className={`vpa-navbtn ${className}`}>
      <img src="/images/vpd-app/vpd-icon.webp" width={32} height={32} alt="" />
      <span>VPD <i>App</i></span>
    </Link>
  );
}
