/// <reference types="vite/client" />

declare function gtag(...args: unknown[]): void;

// Generated from src/data/growGuides.ts by scripts/grow-guides-plugin.ts.
declare module 'virtual:grow-guides' {
  import type { GrowGuide } from '@/data/growGuides';
  export const guideSummaries: Pick<GrowGuide, 'slug' | 'title' | 'shortDescription' | 'modifiedDate'>[];
  export const guideLoaders: Record<string, () => Promise<{ default: GrowGuide }>>;
}
declare module 'virtual:grow-guides/search' {
  const searchText: Record<string, string>;
  export default searchText;
}
