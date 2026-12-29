import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useGlide } from '@/components/vpd-app/VpdDial';

const PIECES = 16, BATCH_THC = 20; // the example batch shown in the app screenshot
const SIZES = '(max-width: 640px) 200px, 400px'; // a little above layout size: the tilt magnifies the screens
const file = (slug: string, small = false) => `/images/infusekit/infusekit-${slug}${small ? '-360' : ''}.webp`;
const srcSet = (slug: string) => `${file(slug, true)} 360w, ${file(slug)} 540w`;
/** Tiny blurred copies, so a phone is never an empty outline while its screen downloads. */
const PHONES = [
  { side: 'left', slug: '02-butter-and-oil', blur: 'data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACQAwCdASoOAB4APt0+s1SooiWjmAEQG4lnAABip/w321f7h0AAAP7n+ospgg9uR3C5ZloahRuJ/y5U/j+0fdcRTVMURX9MLApGdTLUtHS4R0QYZ/zUCVQhvv1wpyjmAAA=' },
  { side: 'right', slug: '03-batch-estimates', blur: 'data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABQBACdASoOAB4APt1apkyopSOiMAgBEBuJZgBTBA7YDyTQGseeiGbIqncAAP7WFfUwe6T26gGTOWekGEnTdEXFQtUOpbVoqJDvl8f+yeVPLIJEXpHQotvVE85oIta6162I5xXMaIUffye6/23BGTnyRaptC8q2ErJAAA==' },
  { side: 'center', slug: '01-first-edible', blur: 'data:image/webp;base64,UklGRq4AAABXRUJQVlA4IKIAAAAQBACdASoOAB4APt1apkyopSOiMAgBEBuJQBadBD4be3n8fnTdGa75wAD+5gGYvfZxj0uo20cOFs1M/mVJZqD04q3n89YFJpjO4rKzKZ4CtDrtr2bDWvz/wJWGhtQQ2ZKMBuNHN3eOkPkPdpvIm+i2BiwUmIsxtu5WBvback6MM25ox4Af9Qg/+rati52BIxWCXgzwR2mvfVw+H6SZfcSAAAA=' },
] as const;

/** The sample batch being divided: the more pieces, the less in each one. */
function PieceReadout() {
  const [target, setTarget] = useState(PIECES); const shown = useGlide(target, target === PIECES ? 2600 : 1);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTarget(1); const timer = window.setTimeout(() => setTarget(PIECES), 700); return () => window.clearTimeout(timer);
  }, []);
  const pieces = Math.max(1, Math.round(shown));
  return <>
    <svg className="ik-ring" viewBox="0 0 400 400" aria-hidden="true">
      {Array.from({ length: PIECES }, (_, i) => <path key={i} className={i < pieces ? 'is-on' : ''} d="M200 14A186 186 0 0 1 256 22.600" transform={`rotate(${i * 22.5 - 8.6} 200 200)`} />)}
    </svg>
    <div className="ik-chip ik-chip-a" aria-hidden="true"><small>THC per piece</small><b>{(BATCH_THC / pieces).toFixed(2)}<i>mg</i></b><span>{pieces} {pieces === 1 ? 'piece' : 'pieces'}</span></div>
  </>;
}

/** InfuseKit screens as three floating phones that open like a fan and lean toward the pointer. */
export default function InfuseFan({ alts }: { alts: Record<'left' | 'right' | 'center', string> }) {
  const fan = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = fan.current; if (!el || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let raf = 0, x = 0, y = 0;
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; raf ||= requestAnimationFrame(() => { raf = 0; const r = el.getBoundingClientRect(); if (r.bottom < 0) return; el.style.setProperty('--tx', Math.max(-1, Math.min(1, (x - r.left - r.width / 2) / r.width)).toFixed(3)); el.style.setProperty('--ty', Math.max(-1, Math.min(1, (y - r.top - r.height / 2) / r.height)).toFixed(3)); }); };
    window.addEventListener('pointermove', move, { passive: true }); return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={fan} className="ik-fan">
    <Helmet>{PHONES.map(p => <link key={p.slug} rel="preload" as="image" href={file(p.slug)} imageSrcSet={srcSet(p.slug)} imageSizes={SIZES} {...{ fetchpriority: 'high' }} />)}</Helmet>
    <div className="ik-fan-tilt">
      <PieceReadout />
      {PHONES.map(p => <div key={p.slug} className={`ik-phone ik-phone-${p.side}`}><div className="ik-phone-body">
        <img src={file(p.slug)} srcSet={srcSet(p.slug)} sizes={SIZES} alt={alts[p.side]} width={540} height={1174} style={{ backgroundImage: `url(${p.blur})` }} fetchPriority="high" decoding="async" />
      </div></div>)}
      <div className="ik-chip ik-chip-b" aria-hidden="true"><small>Example batch</small><b>{BATCH_THC}<i>mg THC</i></b><span>10 mg CBD</span></div>
    </div>
  </div>;
}
