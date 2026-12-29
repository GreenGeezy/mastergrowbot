import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { PhotoScene, PhotoSpec } from '../three-d/photoScene';
import { useScene } from '../three-d/useScene';

const DIR = '/images/cinematic-v2/', CLIPS = '/videos/cinematic-v2/';
/** Where the lamp, plants and buds sit in each crop of the photo (0 to 1 from the top left). */
const SPECS: Record<string, PhotoSpec> = {
  'app-background-v3': { lamp: [0.703, 0.208, 0.066], plants: [0.622, 0.37, 0.782, 0.88], focal: [0.72, 0.5], buds: [[0.6405, 0.503], [0.737, 0.492], [0.7045, 0.64], [0.742, 0.655], [0.681, 0.487]] },
  'app-background-v3-mobile': { lamp: [0.525, 0.21, 0.145], plants: [0.335, 0.33, 0.70, 0.86], focal: [0.6, 0.45], buds: [[0.375, 0.468], [0.592, 0.455], [0.52, 0.602], [0.602, 0.617], [0.465, 0.452]] },
};
const picture = (src: string) => new Promise<HTMLImageElement>((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = fail; i.src = src; });
const cropOf = (img: HTMLImageElement) => (img.currentSrc || img.src).split('/').pop()!.replace('.webp', '');

/** Full-bleed photo that comes to life: the still image paints first, then the same photo gains depth and motion. */
export default function CinematicScene({ name, alt }: { name: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), photo = useRef<HTMLImageElement>(null);
  const [paused, setPaused] = useState(false);
  const [clip, setClip] = useState(''); const video = useRef<HTMLVideoElement>(null); // plays when the browser cannot run the live version
  const { live, scene, poke } = useScene<PhotoScene>(host, canvas, {
    drag: false, paused, onSlow: () => setClip(cropOf(photo.current!)),
    load: async () => {
      const img = photo.current!; if (matchMedia('(prefers-reduced-motion: reduce)').matches) throw new Error('still');
      if (!img.complete) await new Promise(r => img.addEventListener('load', r, { once: true })); const crop = cropOf(img);
      const [{ PhotoScene }, mask] = await Promise.all([import('../three-d/photoScene'), picture(`${DIR}${crop}-motion.webp`), img.decode()]);
      return c => { try { return new PhotoScene(c, img, mask, SPECS[crop]); } catch (e) { setClip(crop); throw e; } };
    },
  });
  useEffect(() => { poke.current(); if (paused) video.current?.pause(); else void video.current?.play().catch(() => {}); }, [paused, poke, clip]);
  useEffect(() => {
    const img = photo.current; if (!img || !live) return;
    const lean = (e: PointerEvent) => { if (e.pointerType === 'mouse') scene.current?.lean((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); };
    const swap = async () => { const crop = cropOf(img); const mask = await picture(`${DIR}${crop}-motion.webp`); scene.current?.swap(img, mask, SPECS[crop]); poke.current(); };
    window.addEventListener('pointermove', lean, { passive: true }); img.addEventListener('load', swap);
    return () => { window.removeEventListener('pointermove', lean); img.removeEventListener('load', swap); };
  }, [live, scene, poke]);
  return <div ref={host} className={`cinema-scene cinema-${name} ${live ? 'is-live' : ''}`}>
    <picture><source media="(max-width:600px)" srcSet={`${DIR}${name}-mobile.webp`} /><img ref={photo} src={`${DIR}${name}.webp`} alt={alt} width={1600} height={900} fetchPriority="high" /></picture>
    <canvas ref={canvas} aria-hidden="true" />
    {clip && <video ref={video} key={clip} src={`${CLIPS}${clip}.webm`} muted loop autoPlay playsInline aria-hidden="true" onError={e => { const v = e.currentTarget; if (v.src.endsWith('.webm')) v.src = `${CLIPS}${clip}.mp4`; }} />}
    {(live || clip) && <div className="cinema-media-label"><button type="button" aria-label={paused ? 'Play background motion' : 'Pause background motion'} onClick={() => setPaused(p => !p)}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button></div>}
  </div>;
}
