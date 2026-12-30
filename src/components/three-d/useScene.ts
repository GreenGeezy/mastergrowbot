import { useEffect, useRef, useState, type RefObject } from 'react';

export type SceneLike = {
  render(time: number, dt: number, still?: boolean): boolean;
  resize(w: number, h: number, dpr: number): void; dispose(): void;
  yaw: number; yawVel: number; dragging: boolean; spin: boolean;
};
type Options<T> = { load: () => Promise<(canvas: HTMLCanvasElement) => T | Promise<T>>; onReady?: (scene: T) => void; onFrame?: (scene: T) => void; drag?: boolean; paused?: boolean; /** The device cannot animate this smoothly. */ onSlow?: () => void };

/**
 * Runs a WebGL scene politely: loads it only when it is about to be seen, draws only while on screen,
 * lowers resolution on slower GPUs, shows a single still frame for reduced motion, and leaves the poster
 * image in place when 3D is unavailable or the visitor asked to save data.
 */
export function useScene<T extends SceneLike>(host: RefObject<HTMLElement>, canvas: RefObject<HTMLCanvasElement>, options: Options<T>) {
  const [live, setLive] = useState(false);
  const scene = useRef<T | null>(null); const poke = useRef<() => void>(() => {}); const opts = useRef(options); opts.current = options;

  useEffect(() => {
    const box = host.current, el = canvas.current; if (!box || !el) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (nav.connection?.saveData || (nav.deviceMemory && nav.deviceMemory < 2)) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let dead = false, loading = false, visible = false, raf = 0, last = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.75), slow = 0, frames = 0, calm = false; // calm: device cannot keep up, so draw only when something changes
    const size = () => { const s = scene.current; if (s && box.clientWidth) s.resize(box.clientWidth, box.clientHeight, dpr); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const frame = (now: number) => {
      raf = 0; const s = scene.current; if (!s || dead) return;
      const gap = now - last, dt = Math.min(0.05, gap / 1000); last = now;
      s.render(now / 1000, dt); opts.current.onFrame?.(s);
      // Average the real frame gap; step the resolution down if this device is struggling.
      if (gap < 250) { slow += gap; frames++; } if (frames === 45) { const avg = slow / frames; if (avg > 25 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.78); size(); } else if (avg > 55) { calm = true; opts.current.onSlow?.(); } slow = 0; frames = 0; }
      if (!calm || s.dragging) run();
    };
    const still = () => { const s = scene.current; if (s) { s.render(0, 1, true); opts.current.onFrame?.(s); } };
    function run() { if (raf || !visible || document.hidden || !scene.current || dead || opts.current.paused) return; if (motion.matches || calm) { still(); return; } raf = requestAnimationFrame(frame); }
    poke.current = () => { if (motion.matches || calm) still(); else { last = performance.now(); run(); } };

    const start = async () => {
      if (loading || dead) return; loading = true;
      try {
        const make = await opts.current.load(); if (dead) return;
        const s = await make(el); if (dead) { s.dispose(); return; } scene.current = s; size(); opts.current.onReady?.(s); s.render(0, 1, motion.matches); opts.current.onFrame?.(s); setLive(true); last = performance.now(); run();
      } catch { /* the poster image stays */ }
    };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); void start(); } }, { rootMargin: '500px 0px' });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); run(); } else stop(); });
    const ro = new ResizeObserver(() => { size(); poke.current(); });
    const vis = () => { if (document.hidden) stop(); else { last = performance.now(); run(); } };
    const lost = (e: Event) => { e.preventDefault(); stop(); setLive(false); scene.current = null; };
    near.observe(box); seen.observe(box); ro.observe(box); document.addEventListener('visibilitychange', vis); motion.addEventListener('change', poke.current); el.addEventListener('webglcontextlost', lost);

    // Horizontal drag spins the model; vertical swipes still scroll the page.
    let px = 0, pt = 0, id = -1;
    const down = (e: PointerEvent) => { if (opts.current.drag === false || !scene.current || e.button) return; id = e.pointerId; px = e.clientX; pt = performance.now(); scene.current.dragging = true; box.setPointerCapture?.(id); box.dataset.dragging = 'true'; };
    const move = (e: PointerEvent) => { const s = scene.current; if (e.pointerId !== id || !s) return; const d = (e.clientX - px) * 0.0085, now = performance.now(); s.yaw -= d; s.yawVel = Math.max(-6, Math.min(6, -d / Math.max(0.008, (now - pt) / 1000))); px = e.clientX; pt = now; if (motion.matches || calm) still(); };
    const up = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; delete box.dataset.dragging; if (scene.current) { scene.current.dragging = false; if (performance.now() - pt > 90) scene.current.yawVel = 0; } };
    box.addEventListener('pointerdown', down); box.addEventListener('pointermove', move); box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    return () => {
      dead = true; stop(); near.disconnect(); seen.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis); motion.removeEventListener('change', poke.current); el.removeEventListener('webglcontextlost', lost);
      box.removeEventListener('pointerdown', down); box.removeEventListener('pointermove', move); box.removeEventListener('pointerup', up); box.removeEventListener('pointercancel', up);
      scene.current?.dispose(); scene.current = null;
    };
  }, [host, canvas]);
  return { live, scene, poke };
}
