import { forwardRef } from 'react';
import type { Stage } from '../three-d/heroStory';

const APP = '/images/hero-v5/';
const STEPS: Stage[] = ['capture', 'scan', 'diagnosis', 'plan', 'thriving'];
const CAPTION: Record<Stage, string> = { healthy: 'Spot something odd?', problem: 'Spot something odd?', capture: 'Snap a photo', scan: 'AI checks your plant', diagnosis: 'See what’s wrong', plan: 'Get steps to fix it', recovery: 'Follow the plan', thriving: 'Healthy again' };

/**
 * The phone in the hero. Its camera shows the live scene; every other screen is a picture of the real app.
 * The two reports are the ones in RealReports.tsx, shown in the app's own report screen with this plant.
 */
const HeroPhone = forwardRef<HTMLDivElement, { stage: Stage; clip?: boolean }>(function HeroPhone({ stage, clip }, ref) {
  const at = stage === 'recovery' ? 3.5 : STEPS.indexOf(stage);
  return <div ref={ref} className={`mg-phone ${clip ? 'is-clip' : ''}`} data-stage={stage} aria-hidden="true">
    <div className="mg-phone-tilt">
      <i className="mg-phone-edge" /><i className="mg-phone-edge" /><i className="mg-phone-edge" />
      <div className="mg-phone-case"><div className="mg-phone-screen">
        <canvas className="mg-phone-view" data-view width={300} height={649} />
        <span className="mg-phone-frame"><i /><i /><i /><i /></span><span className="mg-phone-shutter" />
        <img className="mg-phone-checking" src={`${APP}app-checking.webp`} alt="" width={560} height={1212} decoding="sync" /><i className="mg-phone-sweep" />
        {(['sick', 'healthy'] as const).map(k => <div key={k} className={`mg-phone-report is-${k}`}><img className="mg-phone-top" src={`${APP}app-report-top.webp`} alt="" decoding="sync" /><img className="mg-phone-page" src={`${APP}app-report-${k}.webp`} alt="" decoding="sync" /></div>)}
        <i className="mg-phone-flash" />
      </div><i className="mg-phone-island" /><i className="mg-phone-glare" /></div>
    </div>
    <div className="mg-phone-step"><b key={stage === 'healthy' ? 'problem' : stage}>{CAPTION[stage]}</b><span>Example</span><ol>{STEPS.map((s, i) => <li key={s} className={i < at ? 'is-done' : i === at ? 'is-on' : ''} />)}</ol></div>
  </div>;
});
export default HeroPhone;
