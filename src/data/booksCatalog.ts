import {
  AI_GROW_GUIDE_KINDLE_URL,
  AI_GROW_GUIDE_PAPERBACK_URL,
  AI_HIGH_KINDLE_URL,
  AI_HIGH_PAPERBACK_URL,
  CLEAN_EDIBLES_KINDLE_URL,
  CLEAN_EDIBLES_PAPERBACK_URL,
  IPM_PLAYBOOK_KINDLE_URL,
  IPM_PLAYBOOK_PAPERBACK_URL,
} from '@/components/landing/ctaLinks';

export interface BookSlideMedia {
  src: string;
  fallbackSrc?: string;
  label: string;
  alt: string;
  width: number;
  height: number;
  aspect: 'portrait' | 'landscape';
}

export interface CatalogBook {
  id: 'ai-grow-guide' | 'clean-edibles-cookbook' | 'ipm-playbook' | 'ai-high';
  badge: string;
  title: string;
  subtitle: string;
  headline: string;
  summary: string;
  bestFor: string;
  highlights: string[];
  formatsNote: string;
  primaryUrl: string;
  kindleUrl: string;
  paperbackAsin: string;
  kindleAsin: string;
  amazonRating?: {
    score: number;
    label: string;
    note: string;
  };
  reviewPromptNote?: string;
  cover: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  gallery: BookSlideMedia[];
}

export const CATALOG_BOOKS: CatalogBook[] = [
  {
    id: 'ai-grow-guide',
    badge: 'New Field Guide',
    title: 'The AI Grow Guide',
    subtitle: 'What to Check When Your Cannabis Plants Look Wrong',
    headline: 'Stop guessing off a tinted leaf photo.',
    summary:
      'A 107-page color field manual for legal adult home growers using an ordinary smartphone and a paper notebook. Catch overconfident software mistakes before you pour water, mix a bottle, or spray a leaf.',
    bestFor: 'Home growers who want one clearer decision before dinner using a phone camera and notebook.',
    highlights: [
      'One-page Six-Symptom Visual Triage Chart for droop, yellowing, specks, curl, seedlings, and bud mold',
      'Four worked decision cases where a saucer check, moved sensor, or flipped leaf reverses an AI guess',
      'Real warm-vs-neutral leaf comparisons, 7 honest prompts with manual fallbacks, and 5 printable tent cards',
    ],
    formatsNote: 'Available on Amazon in Color Paperback, Kindle eBook, and Kindle Unlimited.',
    primaryUrl: AI_GROW_GUIDE_PAPERBACK_URL,
    kindleUrl: AI_GROW_GUIDE_KINDLE_URL,
    paperbackAsin: 'B0HV9PYPHN',
    kindleAsin: 'B0HTK9QSTX',
    reviewPromptNote: 'Just released on Amazon. Already reading? Be one of the first growers to leave an honest review.',
    cover: {
      src: '/images/books/the-ai-grow-guide-cover.webp',
      alt: 'The AI Grow Guide book cover by Eli Duffy featuring a botanical cannabis leaf specimen',
      width: 800,
      height: 1280,
    },
    gallery: [
      {
        src: '/images/books/aplus-saucer-reversal.webp',
        label: 'Case 1: Saucer Reversal',
        alt: 'Worked decision case showing how stepping back to inspect a waterlogged pot saucer flips an AI watering guess',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
      {
        src: '/images/books/aplus-leaf-and-cards.webp',
        label: 'Real Leaf & 4x6 Cards',
        alt: 'Same real cannabis leaf under warm grow light versus neutral white daylight next to a printable 4x6 tent card',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
      {
        src: '/images/books/v71-symptom-triage-grid.webp',
        label: 'Six-Symptom Chart',
        alt: 'One-page Six-Symptom Visual Triage Chart showing 60-second physical checks and what not to do first',
        width: 826,
        height: 919,
        aspect: 'portrait',
      },
      {
        src: '/images/books/v71-sample-worksheet.webp',
        label: 'Completed vs. Blank Card',
        alt: 'Side-by-side completed tent observation note next to a blank writable field card',
        width: 960,
        height: 600,
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'clean-edibles-cookbook',
    badge: 'New Organic Cookbook · Free Kindle Dec 14 to 16',
    title: 'The Clean Cannabis Edibles Cookbook',
    subtitle: '50 Healthy Organic Recipes, Easy Butter & Oil Infusions, and Foolproof Dosing Math',
    headline: 'Ditch sugar bombs, seed oils, grassy butter, and dosing guesswork.',
    summary:
      'An 84-page full-color kitchen manual pairing 50 100% seed-oil-free organic recipes (28 Paleo, 20+ Keto, 28+ Vegan, 45+ Gluten-Free, plus Savory dinners) with 5 clean oil and butter bases, botanical terpene pairing, exact 2.5 mg / 5 mg / 10 mg dosing splits, and InfuseKit QR workflows.',
    bestFor: 'Health-minded home cooks and growers who want clean organic edibles with predictable dosing math.',
    highlights: [
      'Five clean seed-oil-free bases: grass-fed clarified ghee, organic coconut oil, pure C8 MCT oil, EVOO, and avocado oil',
      '50 whole-food sweet and savory recipes with Master Dietary Quick-Finder Index, macros, and allergen swaps',
      'Conservative 65% dosing tables, printable 21+ safety jar labels, 5 AI pantry-swap prompts, and InfuseKit QR codes',
    ],
    formatsNote: 'Live now on Amazon in Full-Color 7x10 Paperback ($19.99), Kindle eBook ($0.00 Free Launch Promo Dec 14 to 16), and Kindle Unlimited.',
    primaryUrl: CLEAN_EDIBLES_PAPERBACK_URL,
    kindleUrl: CLEAN_EDIBLES_KINDLE_URL,
    paperbackAsin: 'B0HVYF97MX',
    kindleAsin: 'B0HVVVR13M',
    reviewPromptNote: 'Grabbed the free Kindle launch edition or Full-Color Paperback? If a recipe or dosing split helped in your kitchen, share a quick honest review on Amazon so other clean-eating cooks know what to expect.',
    cover: {
      src: '/images/books/clean-cannabis-edibles-cookbook-cover.webp',
      alt: 'The Clean Cannabis Edibles Cookbook cover by Eli Duffy showing organic butter, infused olive oil, avocado toast, dark chocolate bark, and a fresh cannabis leaf',
      width: 800,
      height: 1280,
    },
    gallery: [
      {
        src: '/images/books/edibles-aplus-01-bases.webp',
        label: '5 Clean Bases & Dosing',
        alt: 'Five seed-oil-free cannabis infusion bases and 2.5 mg to 10 mg dosing split guide',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
      {
        src: '/images/books/edibles-aplus-02-recipes.webp',
        label: 'Sweet & Savory Recipes',
        alt: 'Four organic cannabis recipes from the cookbook: chimichurri steak drizzle, keto egg bites, vegan brownies, and golden turmeric latte',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
      {
        src: '/images/books/edibles-aplus-03-infusekit.webp',
        label: 'Book + InfuseKit App',
        alt: 'The Clean Cannabis Edibles Cookbook paired with the InfuseKit Edibles Made Easy iPhone app pantry scanner',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'ipm-playbook',
    badge: 'Pest & Mold Prevention',
    title: 'The Master Cannabis IPM Playbook',
    subtitle: 'Pest & Disease Prevention for Legal Cannabis Growers',
    headline: 'Stop preventable pest outbreaks before they cost your harvest.',
    summary:
      'A structured integrated pest management reference built for legal home and craft growers who want clean weekly scouting loops, sanitation habits, and environmental controls before mites or mildew spread.',
    bestFor: 'Growers building repeatable weekly scouting, quarantine, and clean prevention habits.',
    highlights: [
      'Visual scouting checklists for spider mites, thrips, aphids, fungus gnats, powdery mildew, and bud rot',
      'Clean sanitation protocols and intake habits that prevent outbreaks before flower starts',
      'Print-ready weekly logs and environmental targets built for small tents and craft rooms',
    ],
    formatsNote: 'Available on Amazon in Paperback, Kindle eBook, and Kindle Unlimited.',
    primaryUrl: IPM_PLAYBOOK_PAPERBACK_URL,
    kindleUrl: IPM_PLAYBOOK_KINDLE_URL,
    paperbackAsin: 'B0H67S3QBG',
    kindleAsin: 'B0H5LWKBSV',
    amazonRating: {
      score: 5.0,
      label: '5.0 out of 5 on Amazon',
      note: 'Top-rated pest & mold prevention reference by Eli Duffy',
    },
    cover: {
      src: '/images/books/ipm-playbook-cover.webp',
      alt: 'The Master Cannabis IPM Playbook cover by Eli Duffy',
      width: 387,
      height: 500,
    },
    gallery: [
      {
        src: '/images/A%2BKDPImage1.png',
        fallbackSrc: '/images/A+KDPImage1.png',
        label: 'Playbook Overview',
        alt: 'The Master Cannabis IPM Playbook visual preview and pest prevention overview',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
      {
        src: '/images/A%2BKDPImage4.png',
        fallbackSrc: '/images/A+KDPImage4.png',
        label: 'Top 4 Crop Threats',
        alt: 'Four cannabis pest and disease threats highlighted inside the IPM Playbook',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
      {
        src: '/images/A%2BKDPImage5.png',
        fallbackSrc: '/images/A+KDPImage5.png',
        label: 'Scouting SOPs & Logs',
        alt: 'Print-ready scouting checklists and prevention logs from the IPM Playbook',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'ai-high',
    badge: 'Strategy & Industry',
    title: 'AI High',
    subtitle: 'A Practical Guide to Artificial Intelligence in the Cannabis Community',
    headline: 'Where artificial intelligence meets cannabis business and cultivation.',
    summary:
      'Written by GrowBot founder and former Grownetics CEO Eli Duffy, AI High zooms out from the grow tent to examine how artificial intelligence, data discipline, and automation are reshaping modern cannabis businesses and cultivation teams.',
    bestFor: 'Founders, operators, and curious readers exploring AI across cannabis business and cultivation.',
    highlights: [
      'Real lessons from a decade building cultivation technology and walking commercial grow rooms',
      'Separating real operational data systems from hype across cultivation, workflows, and business',
      'Available in Paperback, Hardcover, Kindle eBook, and Kindle Unlimited on Amazon',
    ],
    formatsNote: 'Available on Amazon in Hardcover, Paperback, Kindle eBook, and Kindle Unlimited.',
    primaryUrl: AI_HIGH_PAPERBACK_URL,
    kindleUrl: AI_HIGH_KINDLE_URL,
    paperbackAsin: 'B0CZC9RQ3W',
    kindleAsin: 'B0CYLST497',
    amazonRating: {
      score: 4.5,
      label: '4.5 out of 5 on Amazon',
      note: 'Reader-rated cannabis & AI guide across Paperback, Hardcover, and Kindle',
    },
    cover: {
      src: '/images/books/ai-high-cover.webp',
      alt: 'AI High book cover by Eli Duffy',
      width: 333,
      height: 500,
    },
    gallery: [
      {
        src: '/images/books/aplus-three-books.webp',
        label: '3-Book Comparison',
        alt: 'Comparison of Eli Duffy books: The AI Grow Guide, The Master Cannabis IPM Playbook, and AI High',
        width: 970,
        height: 600,
        aspect: 'landscape',
      },
    ],
  },
];

export interface CompanionDownload {
  title: string;
  format: string;
  detail: string;
  href: string;
}

export const LEAF_CHECK_DOWNLOADS: CompanionDownload[] = [
  {
    title: 'The Leaf Check Field Guide',
    format: 'PDF',
    detail: 'Step-by-step 5-minute photo pair and landmark routine',
    href: '/downloads/ai-grow-guide/leaf-check/the-leaf-check-field-guide.pdf',
  },
  {
    title: 'Printable 4x6 Tent Cards',
    format: 'PDF',
    detail: 'Pen-writable completed + blank cards, grayscale-tested',
    href: '/downloads/ai-grow-guide/leaf-check/the-leaf-check-4x6-print-cards.pdf',
  },
  {
    title: 'Dated Grow Log Spreadsheet',
    format: 'CSV',
    detail: 'Opens directly in Excel, Apple Numbers, or Google Sheets',
    href: '/downloads/ai-grow-guide/leaf-check/leaf-check-log-template.csv',
  },
  {
    title: 'Plain-Text Tent Note Template',
    format: 'TXT',
    detail: 'Copy straight into Apple Notes or any phone notes app',
    href: '/downloads/ai-grow-guide/leaf-check/leaf-check-log-template.txt',
  },
];

export const WORKFLOW_DOWNLOADS: CompanionDownload[] = [
  {
    title: 'Five AI Workflows Worth Keeping',
    format: 'PDF',
    detail: 'Complete companion manual with prompts, failures, and paper fallbacks',
    href: '/downloads/ai-grow-guide/five-ai-workflows/five-ai-workflows-worth-keeping.pdf',
  },
  {
    title: 'Grow Log Template (Spreadsheet)',
    format: 'CSV',
    detail: 'Clean columns separating observed facts from measured readings',
    href: '/downloads/ai-grow-guide/five-ai-workflows/grow-log-template.csv',
  },
  {
    title: 'Grow Log Template (Plain Text)',
    format: 'TXT',
    detail: 'Copy straight into Apple Notes, Notepad, or any phone journal',
    href: '/downloads/ai-grow-guide/five-ai-workflows/grow-log-template.txt',
  },
  {
    title: 'Neutral Photo File Naming Guide',
    format: 'TXT',
    detail: 'Stop leading AI chats with biased photo filenames',
    href: '/downloads/ai-grow-guide/five-ai-workflows/photo-naming-guide.txt',
  },
  {
    title: 'Weekly Summary With Missed Day',
    format: 'MD',
    detail: 'Honest 7-day recap format that never fakes skipped checks',
    href: '/downloads/ai-grow-guide/five-ai-workflows/weekly-summary-template.md',
  },
  {
    title: 'Editable Tent Inspection Checklist',
    format: 'MD',
    detail: 'Physical checks to run before touching water, nutrients, or lights',
    href: '/downloads/ai-grow-guide/five-ai-workflows/inspection-checklist.md',
  },
  {
    title: '24-Hour Grower Handoff Sheet',
    format: 'MD',
    detail: 'Clean instructions a friend or plant sitter can follow tomorrow',
    href: '/downloads/ai-grow-guide/five-ai-workflows/grow-handoff-template.md',
  },
];

export const CLEAN_EDIBLES_DOWNLOADS: CompanionDownload[] = [
  {
    title: 'Clean Kitchen Decarb & Dosing Fridge Card',
    format: 'PDF',
    detail: 'One-page printable decarb temps, 5 clean bases, 65% dosing table, and InfuseKit App Store QR code',
    href: '/downloads/clean-edibles/clean-edibles-dosing-and-decarb-fridge-card.pdf',
  },
  {
    title: 'Printable 21+ Infused Jar & Container Labels',
    format: 'PDF',
    detail: '8 grayscale-friendly cut-out safety labels for butter dishes, oil jars, and freezer packs',
    href: '/downloads/clean-edibles/printable-infused-jar-labels.pdf',
  },
  {
    title: 'Master Infusion & Batch Tracking Log',
    format: 'CSV',
    detail: 'Spreadsheet template for strain %, grams, clean fat base, yield, and mg per tablespoon',
    href: '/downloads/clean-edibles/master-infusion-batch-log.csv',
  },
  {
    title: 'Five Clean Kitchen AI Prompts & Paper Swaps',
    format: 'TXT',
    detail: 'Copy-paste pantry-swap and gram-scaling prompts plus 100% offline 1:1 substitution rules',
    href: '/downloads/clean-edibles/five-ai-kitchen-prompts-and-swaps.txt',
  },
];
