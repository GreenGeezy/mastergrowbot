import { useEffect, useRef, useState } from 'react';
import { VPD_ZONES, zoneStatus, type VpdStage } from './vpdMath';

const MAX = 3;
const C = 160;
const R = 122;
const angle = (v: number) => -135 + (Math.min(MAX, Math.max(0, v)) / MAX) * 270;
const point = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [(C + r * Math.cos(a)).toFixed(2), (C + r * Math.sin(a)).toFixed(2)];
};
const arc = (from: number, to: number, r: number) => {
  const [x1, y1] = point(from, r);
  const [x2, y2] = point(to, r);
  return `M${x1} ${y1}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};
const ticks = Array.from({ length: 31 }, (_, i) => i / 10);

/** Eases toward the target so the needle glides. Jumps straight there when the visitor prefers reduced motion. */
export function useGlide(target: number, ms = 520) {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = target;
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / ms));
      current.current = t === 1 ? target : from + (target - from) * (1 - Math.pow(1 - t, 3));
      setValue(current.current);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, ms]);
  return value;
}

export default function VpdDial({ vpd, stage }: { vpd: number; stage: VpdStage }) {
  const shown = useGlide(vpd);
  const zone = VPD_ZONES[stage];
  const status = zoneStatus(vpd, stage);
  return (
    <svg className={`vpa-dial is-${status}`} viewBox="0 0 320 280" role="img" aria-label={`Leaf VPD dial reading ${vpd.toFixed(2)} kPa. Target zone ${zone.lo.toFixed(1)} to ${zone.hi.toFixed(1)} kPa.`}>
      <path className="vpa-dial-track" d={arc(-135, 135, R)} />
      <path className="vpa-dial-zone" d={arc(angle(zone.lo), angle(zone.hi), R)} />
      {ticks.map((t) => {
        const major = Number.isInteger(t);
        const [x1, y1] = point(angle(t), R + 14);
        const [x2, y2] = point(angle(t), R + (major ? 24 : 19));
        return <line key={t} className={major ? 'is-major' : undefined} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
      <g transform={`rotate(${angle(shown).toFixed(2)} ${C} ${C})`}>
        <g transform={`translate(${C} ${C - R})`}>
          <path className="vpa-dial-leaf" d="M0 -22C13 -12 14 6 0 20C-14 6 -13 -12 0 -22Z" />
          <path className="vpa-dial-vein" d="M0 -14V30" />
        </g>
      </g>
      <text className="vpa-dial-label" x={C} y={128}>Leaf VPD</text>
      <text className="vpa-dial-value" x={C} y={182}>{shown.toFixed(2)}</text>
      <text className="vpa-dial-label" x={C} y={206}>kPa</text>
    </svg>
  );
}
