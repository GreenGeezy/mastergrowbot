import { useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Gauge, Monitor, Smartphone, Sparkles } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { AI_GROW_GUIDE_PAPERBACK_URL } from '@/components/landing/ctaLinks';

const APPLE_PROVIDER_TOKEN = '127859278';
const APPLE_APP_ID = 'id6752221060';
const INFUSEKIT_APP_ID = 'id6826289362';
const VPD_APP_ID = 'id6847759501';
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

  const video = useMemo(() => sanitizeVideoTag(params.get('v')), [params]);
  const noRedirect = params.get('noredirect') === '1';

  const iosUrl = `https://apps.apple.com/app/apple-store/${APPLE_APP_ID}?pt=${APPLE_PROVIDER_TOKEN}&ct=yt_${video}&mt=8`;
  const infusekitIosUrl = `https://apps.apple.com/app/apple-store/${INFUSEKIT_APP_ID}?pt=${APPLE_PROVIDER_TOKEN}&ct=yt_${video}_infusekit&mt=8`;
  const vpdIosUrl = `https://apps.apple.com/app/apple-store/${VPD_APP_ID}?pt=${APPLE_PROVIDER_TOKEN}&ct=yt_${video}_vpd&mt=8`;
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
    }
    // Desktop visitors stay on this chooser screen so they see the iOS/Android app links,
    // InfuseKit, and the Amazon KDP grow guide instead of being forced straight to Web Pro.
  }, [video, noRedirect, iosUrl, androidUrl]);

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
          Snap a plant photo and get your diagnosis plus exact next steps. Eligible new Pro subscribers can try 3 days free on iPhone or Android.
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
          <a
            href={vpdIosUrl}
            data-product-id="vpd-calculator-ai"
            data-cta-location="yt-router:vpd-ios"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-full border border-[#ceef94]/40 bg-[#ceef94]/10 px-6 py-3.5 text-sm font-semibold text-[#ceef94] transition hover:bg-[#ceef94]/20"
          >
            <Gauge className="h-4 w-4" aria-hidden="true" /> Humidity off? Try VPD Calculator AI for iPhone (3-day free trial)
          </a>
          <a
            href={infusekitIosUrl}
            data-product-id="infusekit"
            data-cta-location="yt-router:infusekit-ios"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-full border border-[#c8f31d]/40 bg-[#c8f31d]/10 px-6 py-3.5 text-sm font-semibold text-[#c8f31d] transition hover:bg-[#c8f31d]/20"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" /> Making edibles? Try InfuseKit iOS (7-day free trial)
          </a>
          <a
            href={AI_GROW_GUIDE_PAPERBACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location="yt-router:amazon-ai-grow-guide"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-full border border-amber-200/40 bg-amber-100/10 px-6 py-3.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-100/20"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" /> Get The AI Grow Guide on Amazon ↗
          </a>
          <Link
            to={webProPath}
            data-cta-location="yt-router:web-pro"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-white/70 transition hover:border-landing-green/40 hover:text-white"
          >
            <Monitor className="h-4 w-4" aria-hidden="true" /> Or try 1 free photo report in your browser <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </main>
    </div>
  );
}
