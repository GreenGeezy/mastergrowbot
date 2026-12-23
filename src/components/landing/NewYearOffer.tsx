import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

/**
 * New Year 2027 offer strip. Safe to delete this file and its uses after January 31, 2027.
 * The code lives in App Store Connect: Yearly Pro v3 > Offer Codes > GROW2027 (iPhone only, 500 uses).
 * The offer renders in the browser only and never on Android. Prerendered pages hold just an empty slot;
 * a small script in index.html reserves its height (html.nyo in index.css) so the page does not jump.
 */
const CODE = 'GROW2027';
const REDEEM_URL = `https://apps.apple.com/redeem?ctx=offercodes&id=6752221060&code=${CODE}`;
// The strip comes down as January 31 starts in California, so nobody meets an expired code. Same date in index.html.
const HIDE_FROM = Date.parse('2027-01-31T08:00:00Z');
const DISMISSED_KEY = 'mgb-offer-grow2027-closed';

const isAppleMobile = () =>
  /iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

export default function NewYearOffer({ campaign }: { campaign: string }) {
  const [view, setView] = useState<'hidden' | 'phone' | 'computer'>('hidden');
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let closed = false;
    try { closed = localStorage.getItem(DISMISSED_KEY) === '1'; } catch { /* storage blocked: show the strip */ }
    if (closed || Date.now() >= HIDE_FROM || /Android/i.test(navigator.userAgent)) return;
    setView(isAppleMobile() ? 'phone' : 'computer');
  }, []);

  if (view === 'hidden') return <div className="nyo-slot" />;

  const open = () => {
    trackEvent('new_year_offer_open', { offer_code: CODE, location: campaign });
    if (dialog.current?.showModal) dialog.current.showModal();
    else window.location.href = REDEEM_URL;
  };
  const dismiss = () => {
    try { localStorage.setItem(DISMISSED_KEY, '1'); } catch { /* storage blocked: close for this page only */ }
    document.documentElement.classList.remove('nyo');
    setView('hidden');
  };

  return (
    <section aria-label="New Year offer" data-nosnippet className="nyo-slot bg-[#d6ffa8] font-sans text-[#0d1f0e]">
      <div className="mx-auto flex max-w-7xl items-center gap-2 py-1.5 pl-4 pr-1 sm:justify-center sm:gap-4 sm:px-6">
        <p className="min-w-0 flex-1 text-[13px] leading-snug sm:flex-none sm:text-sm">
          <strong className="font-bold">40% off your first year of Pro</strong>
          <span className="block max-[359px]:hidden sm:ml-1.5 sm:inline">New Year offer on iPhone</span>
        </p>
        <button type="button" onClick={open} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0d1f0e] px-4 text-sm font-bold text-white transition hover:bg-[#1c3a1f]">
          Get 40% off <ArrowRight className="h-4 w-4 max-[359px]:hidden" aria-hidden="true" />
        </button>
        <button type="button" onClick={dismiss} aria-label="Close the New Year offer" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition hover:bg-black/10">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="new-year-offer-title"
        onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
        className="m-auto w-[calc(100%-32px)] max-w-md rounded-3xl border border-white/12 bg-[#07110d] p-0 text-white backdrop:bg-black/75"
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <h2 id="new-year-offer-title" className="text-2xl font-bold leading-tight tracking-tight">40% off your first year of Pro</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-base leading-relaxed text-white/80">
            US price: <strong className="text-white">$59.99</strong> for the first year instead of $99.99. Apple shows your price before you confirm.
          </p>

          {view === 'phone' ? (
            <a href={REDEEM_URL} data-cta-location={`new-year-offer:${campaign}`} className="mt-5 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#d6ffa8] px-5 text-base font-bold text-[#0d1f0e]">
              Use code {CODE} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          ) : (
            <div className="mt-5 flex items-center gap-4 rounded-2xl bg-white/[0.06] p-4">
              <img src="/images/qr/new-year-offer-2027.svg" width={128} height={128} alt={`QR code that opens the App Store with code ${CODE}`} className="h-32 w-32 shrink-0 rounded-lg" />
              <p className="text-base leading-snug text-white/85">Scan with your iPhone camera to use code <strong className="text-white">{CODE}</strong></p>
            </div>
          )}

          <p className="mt-5 text-base leading-relaxed text-white/85">
            <strong className="text-white">After you redeem:</strong> open MasterGrowbot AI and tap <strong className="text-white">Restore Purchases</strong> to turn on Pro.
          </p>
          <p className="mt-4 text-[13px] leading-relaxed text-white/65">
            iPhone only, for new and returning subscribers. It does not work with an active subscription or include a free trial. Renews at $99.99 a year in the US until you cancel. Not available in every country. Ends January 31, 2027 or after 500 uses.
          </p>
        </div>
      </dialog>
    </section>
  );
}
