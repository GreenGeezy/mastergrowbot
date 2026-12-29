/** The homepage hero loop, in seconds. The live photo, the fallback video and the app card all follow these times. */
export const STORY = { problem: 1.3, scan: 4.0, diagnosis: 6.5, plan: 9.6, recovery: 12.2, thriving: 15.8, end: 20.5 };
export type Stage = 'healthy' | 'problem' | 'scan' | 'diagnosis' | 'plan' | 'recovery' | 'thriving';

export const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** `first` is the opening loop, which starts from the untouched photo instead of the recovered plants. */
export const stageAt = (t: number, first: boolean): Stage => t < STORY.problem ? (first ? 'healthy' : 'thriving') : t < STORY.scan ? 'problem' : t < STORY.diagnosis ? 'scan' : t < STORY.plan ? 'diagnosis' : t < STORY.recovery ? 'plan' : t < STORY.thriving ? 'recovery' : 'thriving';
/** 55 and 95 are the scores in the real sick and healthy reports (RealReports.tsx). */
export const healthAt = (t: number, first: boolean) => stageAt(t, first) === 'thriving' ? 95 : Math.round(55 + 40 * ease(STORY.recovery + 0.3, STORY.thriving, t));
