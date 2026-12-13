/**
 * Central site configuration (URL, identity).
 * Override the canonical URL by setting NEXT_PUBLIC_SITE_URL in the environment
 * (e.g. a custom domain). Falls back to the canonical production URL.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://www.drahmedabouseif.com';

export const SITE_NAME = {
  ar: 'د. أحمد محمد أبوسيف',
  en: 'Dr. Ahmed Mohamed Abouseif',
  es: 'Dr. Ahmed Mohamed Abouseif',
  ur: 'ڈاکٹر احمد ابو سیف',
} as const;

export const SITE_ORG = {
  ar: 'أكاديمية الأئمة الأمريكية',
  en: 'American Imams Academy',
  es: 'Academia Americana de Imames',
  ur: 'امریکن ائمہ اکیڈمی',
} as const;
