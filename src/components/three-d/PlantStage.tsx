import { useEffect, useRef, type ReactNode } from 'react';
import type { PlantScene, PlantState } from './plantScene';
import { useScene } from './useScene';
import './three-d.css';

type Props = PlantState & {
  /** Still image shown first, and kept when 3D is unavailable. */
  poster: string; label: string; className?: string; children?: ReactNode;
  onFrame?: (scene: PlantScene) => void; /** `redraw` is needed after changing the scene directly, for devices that only draw on change. */
  onReady?: (scene: PlantScene, redraw: () => void) => void;
};
const load = () => import('./plantScene').then(m => (canvas: HTMLCanvasElement) => new m.PlantScene(canvas, window.innerWidth < 700 ? 0.7 : 1));

/** Live 3D cannabis plant. Drag sideways to turn it. */
export default function PlantStage({ poster, label, className = '', children, onFrame, onReady, growth, ripe, scan, zone, symptoms, theme, focus }: Props) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const state: PlantState = { growth, ripe, scan, zone, symptoms, theme, focus }; const latest = useRef(state); latest.current = state;
  const { live, scene, poke } = useScene<PlantScene>(host, canvas, { load, onReady: s => { s.set(latest.current); onReady?.(s, () => poke.current()); }, onFrame });
  const key = JSON.stringify(state);
  useEffect(() => { scene.current?.set(latest.current); poke.current(); }, [key, scene, poke]);
  return <div ref={host} className={`d3 ${live ? 'is-live' : ''} ${className}`} role="img" aria-label={label}>
    <img className="d3-poster" src={poster} alt="" width={720} height={900} loading="lazy" decoding="async" draggable={false} />
    <canvas ref={canvas} aria-hidden="true" />
    {children}
  </div>;
}
