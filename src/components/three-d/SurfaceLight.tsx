import { useEffect } from 'react';

/** Cards that catch the pointer's light. Plan and book cards also lean slightly toward it. */
const LIT = '.premium-plans article,.mg-benefits-grid article,.gs-card,.release-fit article,.lit';
const TILT = '.premium-plans article,.lit-tilt';

/** One listener for the whole site; does nothing on touch devices. */
export default function SurfaceLight() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0; let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0; const e = last; if (!e) return; const card = (e.target as Element | null)?.closest?.(LIT) as HTMLElement | null; if (!card) return;
      const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (!card.classList.contains('lit')) card.classList.add('lit'); if (card.matches(TILT) && !card.classList.contains('lit-tilt')) card.classList.add('lit-tilt');
      card.style.setProperty('--mx', `${x}px`); card.style.setProperty('--my', `${y}px`);
      card.style.setProperty('--ry', `${((x / r.width - 0.5) * 5).toFixed(2)}deg`); card.style.setProperty('--rx', `${((0.5 - y / r.height) * 4).toFixed(2)}deg`);
    };
    const move = (e: PointerEvent) => { last = e; if (!raf) raf = requestAnimationFrame(apply); };
    document.addEventListener('pointermove', move, { passive: true });
    return () => { document.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
