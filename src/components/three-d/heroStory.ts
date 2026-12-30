/** The homepage hero loop, in seconds. The live photo, the fallback video and the phone all follow these times. */
export const STORY = { problem: 0.4, capture: 2.3, scan: 3.3, diagnosis: 7.2, plan: 10.2, recovery: 13.2, thriving: 16.2, end: 20.2 };
export type Stage = 'healthy' | 'problem' | 'capture' | 'scan' | 'diagnosis' | 'plan' | 'recovery' | 'thriving';

export const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const ORDER: Exclude<Stage, 'healthy'>[] = ['problem', 'capture', 'scan', 'diagnosis', 'plan', 'recovery', 'thriving'];
/** `first` is the opening loop, which starts from the untouched photo instead of the recovered plants. */
export const stageAt = (t: number, first: boolean): Stage => t < STORY.problem ? (first ? 'healthy' : 'thriving') : [...ORDER].reverse().find(s => t >= STORY[s])!;
/** 55 and 95 are the scores in the real sick and healthy reports (RealReports.tsx). */
export const healthAt = (t: number, first: boolean) => stageAt(t, first) === 'thriving' ? 95 : Math.round(55 + 40 * ease(STORY.recovery + 0.6, STORY.thriving, t));
