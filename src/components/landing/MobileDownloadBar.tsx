import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { appStoreUrl, playStoreUrl, vpdAppStoreUrl } from "./ctaLinks";

const INFUSEKIT_IOS_BASE = "https://apps.apple.com/us/app/infusekit-edibles-made-easy/id6826289362";

interface MobileDownloadBarProps {
  product?: "mastergrowbot" | "infusekit" | "vpd";
  campaign?: string;
  scrollThreshold?: number;
}

/** Mobile-only sticky download bar. Uses #hero-title/#download when present, else shows after scrollThreshold. */
export default function MobileDownloadBar({
  product = "mastergrowbot",
  campaign = "mobile-sticky-bar",
  scrollThreshold = 260,
}: MobileDownloadBarProps) {
  const [show, setShow] = useState(false);
  const [platform, setPlatform] = useState<"ios" | "android" | "other">("other");

  useEffect(() => {
    const ua = navigator.userAgent;
    setPlatform(/iPhone|iPad|iPod/i.test(ua) ? "ios" : /Android/i.test(ua) ? "android" : "other");

    const hero = document.getElementById("hero-title");
    const final = document.getElementById("download");

    if (hero) {
      let heroGone = false;
      let finalVisible = false;
      const update = () => setShow(heroGone && !finalVisible);
      const heroObs = new IntersectionObserver(([e]) => {
        heroGone = !e.isIntersecting && e.boundingClientRect.top < 0;
        update();
      });
      const finalObs = new IntersectionObserver(([e]) => {
        finalVisible = e.isIntersecting;
        update();
      });
      heroObs.observe(hero);
      if (final) finalObs.observe(final);
      return () => {
        heroObs.disconnect();
        finalObs.disconnect();
      };
    }

    const onScroll = () => {
      setShow(window.scrollY > scrollThreshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollThreshold]);

  if (product === "infusekit") {
    const infusekitHref = `${INFUSEKIT_IOS_BASE}?pt=127859278&ct=mobile_bar_${campaign}&mt=8&utm_source=website&utm_medium=organic&utm_campaign=${campaign}`;
    const isAndroid = platform === "android";
    return (
      <aside
        className={`lg:hidden fixed inset-x-2.5 bottom-2.5 z-[60] flex items-center gap-2 rounded-[18px] border border-[#c8f31d]/40 bg-[#14081af2] px-3.5 py-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 ${
          show ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-[140%] opacity-0 pointer-events-none"
        }`}
        aria-label={isAndroid ? "Clean Cannabis Edibles Cookbook" : "Download InfuseKit"}
        aria-hidden={!show}
      >
        <div className="min-w-0 flex-1 leading-tight">
          <strong className="block truncate text-sm font-bold text-[#f4f3e9]">
            {isAndroid ? "Clean Edibles Cookbook" : "InfuseKit (iOS)"}
          </strong>
          <span className="block truncate text-[11px] text-[#d8e8c8]">
            {isAndroid ? "50 dosing recipes · Amazon Paperback" : "Free download · 7-day Yearly Pro trial"}
          </span>
        </div>
        {isAndroid ? (
          <a
            href="https://www.amazon.com/dp/B0HVYF97MX"
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location={`mobile-sticky-bar:${campaign}:cookbook`}
            tabIndex={show ? 0 : -1}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-200 px-3.5 text-sm font-bold text-black"
          >
            Amazon <ArrowRight size={16} aria-hidden="true" />
          </a>
        ) : (
          <a
            href={infusekitHref}
            data-product-id="infusekit"
            data-cta-location={`mobile-sticky-bar:${campaign}:infusekit-ios`}
            rel="noopener"
            tabIndex={show ? 0 : -1}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#c8f31d] px-3.5 text-sm font-bold text-[#14081a]"
          >
            Try Free <ArrowRight size={16} aria-hidden="true" />
          </a>
        )}
      </aside>
    );
  }

  // VPD Calculator AI is iPhone only, so Android visitors fall through to the MasterGrowbot AI bar.
  if (product === "vpd" && platform !== "android") {
    return (
      <aside
        className={`lg:hidden fixed inset-x-2.5 bottom-2.5 z-[60] flex items-center gap-2.5 rounded-[18px] border border-[#ceef94]/40 bg-[#06201af5] px-3 py-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 ${
          show ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-[140%] opacity-0 pointer-events-none"
        }`}
        aria-label="Download VPD Calculator AI"
        aria-hidden={!show}
      >
        <img src="/images/vpd-app/vpd-icon.webp" alt="" width={42} height={42} className="shrink-0 rounded-[10px]" />
        <div className="min-w-0 flex-1 leading-tight">
          <strong className="block truncate text-sm font-bold text-[#f7f6ee]">VPD Calculator AI</strong>
          <span className="block truncate text-xs text-[#b4c9bf]">Get the exact humidity fix</span>
        </div>
        <a
          href={vpdAppStoreUrl(campaign, `sticky-${campaign}`)}
          data-product-id="vpd-calculator-ai"
          data-cta-location={`mobile-sticky-bar:${campaign}:vpd-ios`}
          rel="noopener"
          tabIndex={show ? 0 : -1}
          className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl bg-[#ceef94] px-3.5 text-sm font-bold text-[#0b2520]"
        >
          3 days free
        </a>
      </aside>
    );
  }

  return (
    <aside
      className={`mg-mobile-bar lg:hidden fixed inset-x-2.5 bottom-2.5 z-[60] flex items-center gap-2 rounded-[18px] border border-[#bbf77b]/30 bg-[#0b1510f2] px-3.5 py-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 ${
        show ? "is-visible translate-y-0 opacity-100 pointer-events-auto" : "translate-y-[140%] opacity-0 pointer-events-none"
      }`}
      aria-label="Download MasterGrowbot AI"
      aria-hidden={!show}
    >
      <div className="mg-mobile-bar-copy min-w-0 flex-1 leading-tight">
        <strong className="block truncate text-sm font-bold text-[#f4f3e9]">MasterGrowbot AI</strong>
        <span className="block truncate text-[11px] text-[#a9bdb0]">Free download · 3-day Pro trial</span>
      </div>
      {platform !== "android" && (
        <a
          href={appStoreUrl(campaign)}
          data-cta-location="mobile-sticky-bar:ios"
          tabIndex={show ? 0 : -1}
          className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-br from-[#d6ffa8] to-[#9be86a] px-3.5 text-sm font-bold text-[#0d1f0e]"
        >
          {platform === "ios" ? "Try it free" : "iPhone"} <ArrowRight size={16} aria-hidden="true" />
        </a>
      )}
      {platform !== "ios" && (
        <a
          href={playStoreUrl(campaign)}
          data-cta-location="mobile-sticky-bar:android"
          tabIndex={show ? 0 : -1}
          className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-br from-[#d6ffa8] to-[#9be86a] px-3.5 text-sm font-bold text-[#0d1f0e]"
        >
          {platform === "android" ? "Try it free" : "Android"} <ArrowRight size={16} aria-hidden="true" />
        </a>
      )}
    </aside>
  );
}
