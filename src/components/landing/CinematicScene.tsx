import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import HeroPhone from './HeroPhone';
import { stageAt, type Stage } from '../three-d/heroStory';
import type { Crop, PhotoScene, StoryFrame } from '../three-d/photoScene';
import { useScene } from '../three-d/useScene';

const DIR = '/images/cinematic-v2/', CLIPS = '/videos/cinematic-v2/';
/** The part of the full 1672 x 941 photo each image shows. */
const CROPS: Record<string, Crop> = { 'app-background-v3': [0, 0, 1672, 941], 'app-background-v3-mobile': [781.3, 0, 752.8, 941] };
const SCREENS = ['app-checking', 'app-report-top', 'app-report-sick', 'app-report-healthy']; // ready before the phone appears
/** While these play, the phone's camera shows the live scene; otherwise the photo it took stays put. */
const FILMING: Stage[] = ['healthy', 'problem', 'recovery'];
const picture = (src: string) => new Promise<HTMLImageElement>((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = fail; i.src = src; });
const cropOf = (img: HTMLImageElement) => (img.currentSrc || img.src).split('/').pop()!.replace('.webp', '');

/** Full-bleed photo that becomes a looping story: a problem appears, the app names it, and the plants recover. */
export default function CinematicScene({ name, alt }: { name: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), photo = useRef<HTMLImageElement>(null), overlay = useRef<HTMLDivElement>(null), phone = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false); const [stage, setStage] = useState<Stage>('healthy');
  const [clip, setClip] = useState(''); const video = useRef<HTMLVideoElement>(null); // plays when the browser cannot run the live version
  const follow = (frame: Pick<StoryFrame, 'stage'> & Partial<StoryFrame>) => {
    setStage(frame.stage); const el = overlay.current; if (!el) return;
    const box = phone.current, view = box?.querySelector<HTMLCanvasElement>('[data-view]'), source = canvas.current; if (!box || !view) return; const top = host.current!.offsetTop;
    if (frame.door) { el.style.setProperty('--door', `${frame.door.toFixed(1)}px`); frame.pins.forEach((p, i) => { el.style.setProperty(`--x${i}`, `${p[0].toFixed(1)}px`); el.style.setProperty(`--y${i}`, `${(p[1] + top).toFixed(1)}px`); }); }
    scene.current?.from(box.offsetLeft + box.offsetWidth * 0.93, box.offsetTop - top + box.offsetHeight * 0.1);
    if (source?.width && frame.door && FILMING.includes(frame.stage)) { const k = source.width / source.clientWidth, [x, y, w, h] = frame.view; view.getContext('2d')?.drawImage(source, x * k, y * k, w * k, h * k, 0, 0, view.width, view.height); }
  };
  const { live, scene, poke } = useScene<PhotoScene>(host, canvas, {
    drag: false, paused, onSlow: () => setClip(cropOf(photo.current!)), onFrame: s => follow(s.frame),
    load: async () => {
      const img = photo.current!; if (matchMedia('(prefers-reduced-motion: reduce)').matches) throw new Error('still');
      const loaded = img.complete ? undefined : new Promise(r => img.addEventListener('load', r, { once: true }));
      const [{ PhotoScene }, mask, layers, depth] = await Promise.all([import('../three-d/photoScene'), picture(`${DIR}${name}-motion.webp`), picture(`${DIR}${name}-layers.webp`), picture(`${DIR}${name}-depth.webp`), loaded, ...SCREENS.map(s => picture(`/images/hero-v5/${s}.webp`))]);
      return async c => { const crop = cropOf(img); try { return await PhotoScene.create(c, img, mask, layers, depth, CROPS[crop]); } catch (e) { setClip(crop); throw e; } };
    },
  });
  useEffect(() => { if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__hero = scene; }, [scene]);
  // The phone is there right away, filming the photo, while the moving scene gets ready behind it.
  useEffect(() => {
    const img = photo.current, el = overlay.current, view = phone.current?.querySelector<HTMLCanvasElement>('[data-view]'); if (live || !img || !el || !view) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setStage('thriving');
    const place = () => {
      if (!img.naturalWidth) return; const crop = CROPS[cropOf(img)], k = img.naturalWidth / crop[2], pos = parseFloat(getComputedStyle(img).objectPosition) / 100, fit = Math.max(img.clientWidth / crop[2], img.clientHeight / crop[3]);
      el.style.setProperty('--door', `${((1026 - crop[0]) * fit + (img.clientWidth - crop[2] * fit) * pos).toFixed(1)}px`); view.getContext('2d')?.drawImage(img, (1036 - crop[0]) * k, 356 * k, 254 * k, 514 * k, 0, 0, view.width, view.height);
    };
    place(); img.addEventListener('load', place); window.addEventListener('resize', place); return () => { img.removeEventListener('load', place); window.removeEventListener('resize', place); };
  }, [live, clip]);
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
      {clip && <video ref={video} key={clip} src={`${CLIPS}${clip}.webm`} muted loop autoPlay playsInline aria-hidden="true" onTimeUpdate={e => { follow({ stage: stageAt(e.currentTarget.currentTime, false) }); }} onError={() => setClip('')} />}
      {(live || clip) && <div className="cinema-media-label"><button type="button" aria-label={paused ? 'Play background motion' : 'Pause background motion'} onClick={() => setPaused(p => !p)}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button></div>}
    </div>
    <div ref={overlay} className={`mg-story-layer ${clip ? 'is-clip' : ''}`} data-stage={stage}>{!clip && <><span className="mg-pin is-a" aria-hidden="true"><b>Yellow between the veins</b></span><span className="mg-pin is-b" aria-hidden="true"><b>Brown spots</b></span></>}<HeroPhone ref={phone} stage={stage} clip={Boolean(clip)} /></div>
  </>;
}
