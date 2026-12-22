export const AMAZON_BOOK_URL = 'https://a.co/d/07dQFaw0';
export const CLEAN_EDIBLES_PAPERBACK_URL = 'https://www.amazon.com/dp/B0HVYF97MX';
export const CLEAN_EDIBLES_KINDLE_URL = 'https://www.amazon.com/dp/B0HVVVR13M';
export const CLEAN_EDIBLES_SHORT_URL = 'https://a.co/d/097R3IHD';
export const AI_GROW_GUIDE_PAPERBACK_URL = 'https://www.amazon.com/dp/B0HV9PYPHN';
export const AI_GROW_GUIDE_KINDLE_URL = 'https://www.amazon.com/dp/B0HTK9QSTX';
export const AI_GROW_GUIDE_SHORT_URL = 'https://a.co/d/05JDj9Qt';
export const IPM_PLAYBOOK_PAPERBACK_URL = 'https://www.amazon.com/dp/B0H67S3QBG';
export const IPM_PLAYBOOK_KINDLE_URL = 'https://www.amazon.com/dp/B0H5LWKBSV';
export const AI_HIGH_PAPERBACK_URL = 'https://www.amazon.com/dp/B0CZC9RQ3W';
export const AI_HIGH_KINDLE_URL = 'https://www.amazon.com/dp/B0CYLST497';

export const GROW_TECH_URL = '/grow-tech';
export const APP_STORE_BASE_URL =
  'https://apps.apple.com/us/app/mastergrowbot-ai-grow-cannabis/id6752221060';
export const PLAY_STORE_BASE_URL =
  'https://play.google.com/store/apps/details?id=com.mastergrowbot.app';

/** `pt` and `ct` make installs show under Campaigns in App Store Connect. The `ct` token is capped at 40 characters. */
export function appStoreUrl(campaign: string) {
  const token = `web_${campaign}`.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);
  return `${APP_STORE_BASE_URL}?pt=127859278&ct=${token}&mt=8&utm_source=website&utm_medium=organic&utm_campaign=${campaign}`;
}

export function playStoreUrl(campaign: string) {
  return `${PLAY_STORE_BASE_URL}&utm_source=website&utm_medium=organic&utm_campaign=${campaign}`;
}

export function amazonReviewUrl(asin: string) {
  return `https://www.amazon.com/review/create-review?asin=${asin}`;
}

export const VPD_APP_PATH = '/vpd-app';
export const VPD_APP_STORE_BASE_URL = 'https://apps.apple.com/us/app/vpd-calculator-ai/id6847759501';

/** App Store link for VPD Calculator AI. `ct` feeds App Store Connect campaigns, which cap the token at 40 characters. */
export function vpdAppStoreUrl(campaign: string, content = campaign) {
  const token = `web_${content}`.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);
  return `${VPD_APP_STORE_BASE_URL}?pt=127859278&ct=${token}&mt=8&utm_source=website&utm_medium=organic&utm_campaign=${campaign}&utm_content=${content.replace(/[^a-zA-Z0-9_-]+/g, '-')}`;
}
