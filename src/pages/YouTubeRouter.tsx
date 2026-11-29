import { useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Monitor, Smartphone } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const APPLE_PROVIDER_TOKEN = '127859278';
const APPLE_APP_ID = 'id6752221060';
const ANDROID_PACKAGE = 'com.mastergrowbot.app';

function sanitizeVideoTag(raw: string | null): string {
  const cleaned = (raw ?? '').trim();
  return /^[a-zA-Z0-9_-]{1,24}$/.test(cleaned) ? cleaned : 'channel';
}

function detectPlatform(ua: string): 'ios' | 'android' | 'desktop' {
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export default function YouTubeRouter() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const video = useMemo(() => sanitizeVideoTag(params.get('v')), [params]);
  const noRedirect = params.get('noredirect') === '1';

  const iosUrl = `https://apps.apple.com/app/apple-store/${APPLE_APP_ID}?pt=${APPLE_PROVIDER_TOKEN}&ct=yt_${video}&mt=8`;
  const androidUrl = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}&referrer=${encodeURIComponent(`utm_source=youtube&utm_medium=video&utm_campaign=yt_${video}`)}`;
  const webProPath = `/pro?utm_source=youtube&utm_medium=video&utm_campaign=yt_${video}#free-scan`;

  useEffect(() => {
    const platform = detectPlatform(navigator.userAgent);
    trackEvent('youtube_router_visit', { video, platform });
    if (noRedirect) return;
    if (platform === 'ios') {
      window.location.replace(iosUrl);
    } else if (platform === 'android') {
      window.location.replace(androidUrl);
    } else {
      navigate(webProPath, { replace: true });
    }
  }, [video, noRedirect, iosUrl, androidUrl, webProPath, navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 py-12 font-sans text-white">
      <Helmet>
        <title>MasterGrowbot AI | Opening Your App</title>
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <main className="w-full max-w-md rounded-3xl border border-landing-green/30 bg-[#070b08] p-6 text-center shadow-[0_30px_90px_-30px_rgba(29,185,84,0.35)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-landing-green">MasterGrowbot AI</p>
        <h1 className="mt-2 text-2xl font-bold text-white">Choose your platform</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/75">
          Snap a plant photo and get your diagnosis plus exact next steps. Eligible new Pro subscribers can try 3 days free on iPhone or Android, or try 1 free photo report in your browser.
        </p>

        <div className="mt-6 space-y-3">
          <a
            href={iosUrl}
            data-cta-location="yt-router:ios"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-landing-green px-6 py-3.5 text-base font-bold text-black transition hover:bg-landing-green/90"
          >
            <Smartphone className="h-5 w-5" aria-hidden="true" /> Open on iPhone (App Store)
          </a>
          <a
            href={androidUrl}
            data-cta-location="yt-router:android"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-base font-semibold text-white transition hover:border-landing-green"
          >
            <Smartphone className="h-5 w-5" aria-hidden="true" /> Open on Android (Google Play)
          </a>
          <Link
            to={webProPath}
            data-cta-location="yt-router:web-pro"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-full border border-landing-green/40 bg-landing-green/10 px-6 py-3.5 text-sm font-semibold text-landing-green transition hover:bg-landing-green/20"
          >
            <Monitor className="h-4 w-4" aria-hidden="true" /> Try 1 free photo report in your browser <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
    </div>
  );
}
