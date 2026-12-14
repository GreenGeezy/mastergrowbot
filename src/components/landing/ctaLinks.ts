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

export function appStoreUrl(campaign: string) {
  return `${APP_STORE_BASE_URL}?utm_source=website&utm_medium=organic&utm_campaign=${campaign}`;
}

export function playStoreUrl(campaign: string) {
  return `${PLAY_STORE_BASE_URL}&utm_source=website&utm_medium=organic&utm_campaign=${campaign}`;
}

export function amazonReviewUrl(asin: string) {
  return `https://www.amazon.com/review/create-review?asin=${asin}`;
}
