import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Box, Maximize2 } from 'lucide-react';
import { alphaGrowKits, canPurchaseGrowTech, planIds } from '@/data/growTechProducts';
import { trackEvent, trackGrowTechSelectItem } from '@/lib/analytics';
import type { KitPart, KitScene, KitState } from './kitScene';
import { useScene } from './useScene';
import './three-d.css';

type Row = { part: KitPart; name: string; note: (size: 2 | 4) => string; only?: 4 };
const ROWS: Row[] = [
  { part: 'tent', name: 'Reflective grow tent', note: s => (s === 2 ? '24 × 24 × 48 in' : '48 × 48 in footprint') },
  { part: 'light', name: 'Full-spectrum LED', note: s => (s === 2 ? '32W panel' : '100W panel, dimmable') },
  { part: 'fan', name: 'Inline fan + carbon filter', note: () => 'Pulls air through the filter to cut smell' },
  { part: 'duct', name: 'Ducting and hangers', note: () => 'Vents warm air out of the tent' },
  { part: 'controller', name: 'Speed controller', note: () => 'Turns the fan up or down', only: 4 },
  { part: 'tray', name: 'Floor tray', note: () => 'Catches spills and runoff' },
];
const load = () => import('./kitScene').then(m => (canvas: HTMLCanvasElement) => new m.KitScene(canvas));

/** Interactive cutaway of the grow tent kit: turn it, take it apart, and see each part that ships. */
export default function KitExplorer() {
  const [index, setIndex] = useState(0); const [picked, setPicked] = useState<KitPart | null>(null); const [hover, setHover] = useState<KitPart | null>(null); const [open, setOpen] = useState(false);
  const kit = alphaGrowKits[index]; const size: 2 | 4 = index === 0 ? 2 : 4; const live = canPurchaseGrowTech(kit); const used = useRef(false);
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const state: KitState = { size, part: hover ?? picked, open }; const latest = useRef(state); latest.current = state;
  const { live: ready, scene, poke } = useScene<KitScene>(host, canvas, { load, onReady: s => s.set(latest.current) });
  useEffect(() => { scene.current?.set({ size, part: hover ?? picked, open }); poke.current(); }, [size, hover, picked, open, scene, poke]);
  const track = (action: string) => { if (used.current) return; used.current = true; trackEvent('growtech_kit_explorer', { action, product_id: kit.productId }); };
  const rows = ROWS.filter(r => !r.only || r.only === size);
  return <section className="d3-kit" aria-labelledby="d3-kit-title">
    <div className="d3-kit-view">
      <div ref={host} className={`d3 d3-kit-stage ${ready ? 'is-live' : ''}`} role="img" aria-label={`3D cutaway of the ${kit.sizeLabel} grow tent kit showing the tent, LED light, inline fan, carbon filter, ducting and floor tray`}>
        <img className="d3-poster" src="/images/3d/kit-2x2.webp" alt="" width={900} height={900} loading="lazy" decoding="async" draggable={false} />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      {ready && <button type="button" className="d3-kit-open" aria-pressed={open} onClick={() => { setOpen(v => !v); setPicked(null); track('take_apart'); }}>{open ? <Box size={16} aria-hidden="true" /> : <Maximize2 size={16} aria-hidden="true" />}{open ? 'Put it back together' : 'Take it apart'}</button>}
    </div>
    <div className="d3-kit-copy">
      <p className="gs-kicker">LOOK INSIDE THE KIT</p>
      <h3 id="d3-kit-title">See every part before it ships.</h3>
      <div className="d3-kit-sizes" role="radiogroup" aria-label="Kit size to look inside">
        {alphaGrowKits.map((k, i) => <button key={k.anchorId} type="button" role="radio" aria-checked={i === index} onClick={() => { setIndex(i); setPicked(null); track('size'); }}>{k.sizeLabel}</button>)}
      </div>
      <ul className="d3-kit-parts">
        {rows.map(r => <li key={r.part}><button type="button" aria-pressed={picked === r.part} onClick={() => { setPicked(p => (p === r.part ? null : r.part)); track('part'); }} onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(r.part); }} onPointerLeave={() => setHover(null)}>
          <span className="d3-dot" aria-hidden="true" /><b>{r.name}</b><small>{r.note(size)}</small>
        </button></li>)}
        <li className="d3-kit-book"><BookOpen size={16} aria-hidden="true" /><b>Complete Playbook digital kit</b><small>$19 value, included</small></li>
      </ul>
      {live && <Link className="gs-cta" to={`/grow-tech/checkout/${kit.anchorId}`} onClick={() => trackGrowTechSelectItem(kit, `growtech:kit-explorer:${kit.anchorId}`, planIds[kit.planKey])}>{kit.buttonLabel} <ArrowRight size={18} aria-hidden="true" /></Link>}
      <p className="d3-kit-fine">3D illustration, not to scale. Plants, pots and soil are not included.</p>
    </div>
  </section>;
}
