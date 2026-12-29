import { useEffect, useRef, useState } from 'react';
import { Check, Pause, Play, TriangleAlert } from 'lucide-react';
import { healthAt, stageAt, type Stage } from '../three-d/heroStory';
import type { Crop, PhotoScene, StoryFrame } from '../three-d/photoScene';
import { useScene } from '../three-d/useScene';

const DIR = '/images/cinematic-v2/', CLIPS = '/videos/cinematic-v2/';
/** The part of the full 1672 x 941 photo each image shows. */
const CROPS: Record<string, Crop> = { 'app-background-v3': [0, 0, 1672, 941], 'app-background-v3-mobile': [781.3, 0, 752.8, 941] };
const STEPS: Stage[] = ['problem', 'scan', 'diagnosis', 'plan', 'recovery'];
const picture = (src: string) => new Promise<HTMLImageElement>((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = fail; i.src = src; });
const cropOf = (img: HTMLImageElement) => (img.currentSrc || img.src).split('/').pop()!.replace('.webp', '');

function Score() {
  return <span className="mg-story-score"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" pathLength="100" /><circle cx="22" cy="22" r="18" pathLength="100" data-ring /></svg><b data-health>55</b><small>Health</small></span>;
}

/** What the app shows at each moment. Findings, first steps and scores come from the real reports in RealReports.tsx. */
function StoryCard({ stage }: { stage: Stage }) {
  const at = stage === 'thriving' ? STEPS.length : STEPS.indexOf(stage);
  return <div className="mg-story" data-stage={stage} aria-hidden="true">
    <p className="mg-story-head"><img src="/images/app-icon-144.webp" alt="" width={20} height={20} />MasterGrowbot AI<span>Example</span></p>
    <div className="mg-story-body" key={stage === 'thriving' ? 'recovery' : stage}>
      {stage === 'problem' && <><span className="mg-story-icon"><TriangleAlert size={20} /></span><p><b>Something looks wrong</b>Yellow leaves, brown spots</p></>}
      {stage === 'scan' && <p className="mg-story-wide"><b>Checking your photo</b>Leaves, buds and growth stage<i className="mg-story-bar" /></p>}
      {stage === 'diagnosis' && <><Score /><p><b>Cal-Mag deficiency</b>Likely root-zone pH lockout</p></>}
      {stage === 'plan' && <ul><li><b>Do this first</b></li><li><Check size={14} />Check and adjust pH</li><li><Check size={14} />Add a Cal-Mag supplement</li></ul>}
      {(stage === 'recovery' || stage === 'thriving') && <><Score /><p><b>{stage === 'recovery' ? 'Getting healthier' : 'Healthy and thriving'}</b>{stage === 'recovery' ? 'New growth comes in green' : 'Buds filling out for harvest'}</p></>}
    </div>
    <ol>{STEPS.map((s, i) => <li key={s} className={i < at ? 'is-done' : i === at ? 'is-on' : ''} />)}</ol>
  </div>;
}

/** Full-bleed photo that becomes a looping story: a problem appears, the app names it, and the plants recover. */
export default function CinematicScene({ name, alt }: { name: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), photo = useRef<HTMLImageElement>(null), overlay = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false); const [stage, setStage] = useState<Stage>('healthy');
  const [clip, setClip] = useState(''); const video = useRef<HTMLVideoElement>(null); // plays when the browser cannot run the live version
  const follow = (frame: StoryFrame) => {
    setStage(frame.stage); const el = overlay.current; if (!el) return;
    const number = el.querySelector('[data-health]'), ring = el.querySelector<SVGElement>('[data-ring]'); if (number) number.textContent = String(frame.health);
    if (ring) { ring.style.strokeDashoffset = String(100 - frame.health); ring.style.stroke = `hsl(${Math.round(36 + (frame.health - 55) * 1.35)} 92% 64%)`; }
    const card = el.firstElementChild as HTMLElement | null, line = el.lastElementChild as HTMLElement | null;
    if (card && line) { const x = card.offsetLeft, y = card.offsetTop + card.offsetHeight * 0.72, dx = frame.mark[0] - x, dy = frame.mark[1] - y; line.style.transform = `translate(${x}px, ${y}px) rotate(${Math.atan2(dy, dx)}rad)`; line.style.width = `${dx < 0 ? Math.max(0, Math.hypot(dx, dy) - frame.mark[2]) : 0}px`; }
  };
  const { live, scene, poke } = useScene<PhotoScene>(host, canvas, {
    drag: false, paused, onSlow: () => setClip(cropOf(photo.current!)), onFrame: s => follow(s.frame),
    load: async () => {
      const img = photo.current!; if (matchMedia('(prefers-reduced-motion: reduce)').matches) throw new Error('still');
      if (!img.complete) await new Promise(r => img.addEventListener('load', r, { once: true })); const crop = cropOf(img);
      const [{ PhotoScene }, mask, layers] = await Promise.all([import('../three-d/photoScene'), picture(`${DIR}${name}-motion.webp`), picture(`${DIR}${name}-layers.webp`), img.decode()]);
      return c => { try { return new PhotoScene(c, img, mask, layers, CROPS[crop]); } catch (e) { setClip(crop); throw e; } };
    },
  });
  useEffect(() => { poke.current(); if (paused) video.current?.pause(); else void video.current?.play().catch(() => {}); }, [paused, poke, clip]);
  useEffect(() => {
    const img = photo.current; if (!img || !live) return;
    const lean = (e: PointerEvent) => { if (e.pointerType === 'mouse') scene.current?.lean((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); };
    const swap = () => { scene.current?.swap(img, CROPS[cropOf(img)]); poke.current(); };
    window.addEventListener('pointermove', lean, { passive: true }); img.addEventListener('load', swap);
    return () => { window.removeEventListener('pointermove', lean); img.removeEventListener('load', swap); };
  }, [live, scene, poke]);
  return <>
    <div ref={host} className={`cinema-scene cinema-${name} ${live ? 'is-live' : ''}`}>
      <picture><source media="(max-width:600px)" srcSet={`${DIR}${name}-mobile.webp`} /><img ref={photo} src={`${DIR}${name}.webp`} alt={alt} width={1600} height={900} fetchPriority="high" /></picture>
      <canvas ref={canvas} aria-hidden="true" />
      {clip && <video ref={video} key={clip} src={`${CLIPS}${clip}.webm`} muted loop autoPlay playsInline aria-hidden="true" onTimeUpdate={e => { const t = e.currentTarget.currentTime; follow({ stage: stageAt(t, false), health: healthAt(t, false), mark: [0, 0, 0] }); }} onError={() => setClip('')} />}
      {(live || clip) && <div className="cinema-media-label"><button type="button" aria-label={paused ? 'Play background motion' : 'Pause background motion'} onClick={() => setPaused(p => !p)}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button></div>}
    </div>
    {(live || clip) && <div ref={overlay} className={`mg-story-layer ${clip ? 'is-clip' : ''}`} data-stage={stage}><StoryCard stage={stage} /><span className="mg-story-line" aria-hidden="true" /></div>}
  </>;
}
