import { useEffect, useRef } from 'react';
import type { PlantScene } from './plantScene';
import PlantStage from './PlantStage';

/** What the app looks for in a plant photo, pinned to the matching part of the plant (model coordinates). */
const NOTES: { key: string; part: string; finds: string; at: [number, number, number]; side: 'l' | 'r' }[] = [
  { key: 'buds', part: 'Buds', finds: 'Harvest timing', at: [0, 2.44, 0], side: 'r' },
  { key: 'leaves', part: 'Leaf color', finds: 'Deficiencies', at: [0, 1.42, 0], side: 'l' },
  { key: 'surface', part: 'Leaf surface', finds: 'Pests and disease', at: [0, 0.62, 0], side: 'r' },
];

/** Homepage closing moment: the plant grows from seedling to harvest as the visitor scrolls to the download buttons. */
export default function PlantFinale() {
  const box = useRef<HTMLDivElement>(null); const scene = useRef<PlantScene | null>(null); const redraw = useRef<() => void>(() => {}); const lines = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    const el = box.current; if (!el) return; const still = matchMedia('(prefers-reduced-motion: reduce)').matches; let queued = 0;
    const update = () => {
      queued = 0; const r = el.getBoundingClientRect(), vh = window.innerHeight; const p = still ? 1 : Math.min(1, Math.max(0, (vh * 0.98 - r.top) / (vh * 0.42 + r.height * 0.55)));
      const growth = 0.10 + 0.90 * p; scene.current?.set({ growth, scan: growth > 0.93 }); el.dataset.grown = String(growth > 0.93); redraw.current();
    };
    const on = () => { if (!queued) queued = requestAnimationFrame(update); };
    update(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(queued); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  // Draw each leader from its note to the plant.
  const follow = (s: PlantScene) => NOTES.forEach((n, i) => {
    const line = lines.current[i]; const host = line?.offsetParent as HTMLElement | null; if (!line || !host) return;
    const [x, y] = s.project(n.at); const x0 = line.offsetLeft, y0 = line.offsetTop; const reach = n.side === 'l' ? -26 : 26; const dx = x + reach - x0, dy = y - y0;
    line.style.width = `${Math.hypot(dx, dy)}px`; line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
  });
  return <div ref={box} className="d3-finale" data-grown="false">
    <PlantStage growth={0.1} scan={false} poster="/images/3d/plant-harvest.webp" label="3D cannabis plant growing from seedling to harvest while a scan passes over its buds and leaves"
      onReady={(s, draw) => { scene.current = s; redraw.current = draw; s.set({ growth: 0.1 }); window.dispatchEvent(new Event('scroll')); }} onFrame={follow}>
      <span className="d3-frame" aria-hidden="true"><i /><i /><i /><i /></span>
      {NOTES.map((n, i) => <span key={n.key} aria-hidden="true"><span className={`d3-line d3-line-${n.key}`} ref={el => { lines.current[i] = el; }} /><span className={`d3-note d3-note-${n.key}`}><b>{n.part}</b>{n.finds}</span></span>)}
    </PlantStage>
  </div>;
}
