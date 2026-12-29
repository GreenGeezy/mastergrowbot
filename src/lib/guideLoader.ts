import { guideLoaders, guideSummaries } from 'virtual:grow-guides';
import type { GrowGuide } from '@/data/growGuides';

/** Title and summary of every guide, in the same order as src/data/growGuides.ts. */
export { guideSummaries };

type Entry = { request: Promise<void>; guide?: GrowGuide; error?: unknown };
const entries = new Map<string, Entry>();

/** Download one guide's text. Safe to call early and often: a guide is requested once, and again only after a failure. */
export function loadGuide(slug: string): Promise<void> {
  const known = entries.get(slug);
  if (known && !known.error) return known.request;
  const load = guideLoaders[slug];
  if (!load) return Promise.resolve();
  const entry: Entry = {
    request: load().then(
      (module) => { entry.guide = module.default; },
      (error) => { entry.error = error ?? new Error(`Guide failed to load: ${slug}`); },
    ),
  };
  entries.set(slug, entry);
  return entry.request;
}

/**
 * Read a guide while rendering. Returns undefined for an unknown slug. If the text is not here yet the nearest
 * Suspense boundary waits for it, and a failed download reaches RouteLoadBoundary like any other failed page.
 */
export function readGuide(slug: string): GrowGuide | undefined {
  if (!guideLoaders[slug]) return undefined;
  const entry = entries.get(slug);
  if (entry?.guide) return entry.guide;
  if (entry?.error) throw entry.error;
  throw loadGuide(slug);
}

/** Full text of every guide, for the hub search box. Large, so only ask for it when someone searches. */
export function loadGuideSearchText(): Promise<Record<string, string>> {
  return import('virtual:grow-guides/search').then((module) => module.default);
}
