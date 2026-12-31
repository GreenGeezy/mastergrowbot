import type { ComponentType } from 'react';

export const publicPageLoaders = {
  GrowWeek: () => import('@/pages/GrowWeek'),
  Newsletter: () => import('@/pages/Newsletter'),
  Index: () => import('@/pages/Index'),
  GrowGuidesHub: () => import('@/pages/GrowGuidesHub'),
  GrowGuideArticle: () => import('@/pages/GrowGuideArticle'),
  GrowTech: () => import('@/pages/GrowTech'),
  LensKit: () => import('@/pages/LensKit'),
  VPDCalculator: () => import('@/pages/VPDCalculator'),
  GrowLightCalculator: () => import('@/pages/GrowLightCalculator'),
  SymptomChecker: () => import('@/pages/SymptomChecker'),
  About: () => import('@/pages/About'),
  Books: () => import('@/pages/Books'),
  WebPro: () => import('@/pages/WebPro'),
  Edibles: () => import('@/pages/Edibles'),
  VpdApp: () => import('@/pages/VpdApp'),
  EdibleRecipeFinder: () => import('@/pages/EdibleRecipeFinder'),
  EdibleDosageCalculator: () => import('@/pages/EdibleDosageCalculator'),
  Contact: () => import('@/pages/Contact'),
  PrivacyPolicy: () => import('@/pages/PrivacyPolicy'),
  TermsOfService: () => import('@/pages/TermsOfService'),
};
export type PublicPageKey = keyof typeof publicPageLoaders;
export type InitialPage = { key: PublicPageKey; component: ComponentType };
export const staticPublicRoutes: Record<string, PublicPageKey> = {
    '/cannabis-grow-calendar': 'GrowWeek',
    '/newsletter': 'Newsletter',
    '/': 'Index', '/grow-guides': 'GrowGuidesHub', '/grow-tech': 'GrowTech',
    '/grow-tech/apexel-macro-lens-kit': 'LensKit', '/vpd-calculator': 'VPDCalculator',
    '/grow-light-calculator': 'GrowLightCalculator',
    '/cannabis-symptom-checker': 'SymptomChecker',
    '/about': 'About', '/books': 'Books', '/pro': 'WebPro',
    '/edibles': 'Edibles',
    '/vpd-app': 'VpdApp',
    '/edible-recipe-finder': 'EdibleRecipeFinder',
    '/edible-dosage-calculator': 'EdibleDosageCalculator',
    '/contact': 'Contact',
    '/privacy-policy': 'PrivacyPolicy',
    '/terms-of-service': 'TermsOfService',
};
export function publicPageKey(path: string): PublicPageKey | undefined {
  return staticPublicRoutes[path] ?? (/^\/grow-guides\/[a-z0-9-]+$/.test(path) ? 'GrowGuideArticle' : undefined);
}
/** Everything the first render of a public page needs, so prerendering and hydration never wait or show a spinner. */
export async function loadInitialPage(path: string): Promise<InitialPage | undefined> {
  const key = publicPageKey(path);
  if (!key) return undefined;
  const [page] = await Promise.all([
    publicPageLoaders[key](),
    key === 'GrowGuideArticle' && import('./guideLoader').then(({ loadGuide }) => loadGuide(path.split('/').pop()!)),
  ]);
  return { key, component: page.default };
}
