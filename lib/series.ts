/**
 * Article series: stable URL slugs and ordered episode lists, derived from
 * the `series` field of published articles (lib/articles.ts).
 */
import { getAllArticles, type ArticleMeta, type LocalizedText } from './articles';

/** URL slug for each series, keyed by its Arabic name as written in the registry. */
const SERIES_SLUGS: Record<string, string> = {
  'المفاهيم الإيمانية': 'concepts-of-faith',
  'التفسير المقاصدي': 'objective-based-tafsir',
  'حِكَمٌ وبصائر': 'wisdoms-and-insights',
  'القرآن والحضارة': 'quran-and-civilization',
  'الإمام في الغرب — مدرسة في صناعة القائد': 'imam-in-the-west',
  'قَضايا الإمام': 'issues-of-the-imam',
  'الإمامة والقيادة': 'imamate-and-leadership',
  'النداءات الإيمانية': 'calls-to-the-believers',
  'قبسٌ من نور النبوّة': 'glimmers-of-prophetic-light',
  'الأسرة والتربية': 'family-and-parenting',
  'بشارات القرآن': 'glad-tidings-of-the-quran',
  'فقه الأقليات': 'minority-fiqh',
};

/** A series gets its own page once it has at least this many published episodes. */
export const MIN_SERIES_SIZE = 2;

export interface Series {
  slug: string;
  name: LocalizedText;
  articles: ArticleMeta[]; // reading order
}

export function seriesSlugFor(meta: Pick<ArticleMeta, 'series'>): string | undefined {
  return meta.series ? SERIES_SLUGS[meta.series.ar] : undefined;
}

function byReadingOrder(a: ArticleMeta, b: ArticleMeta): number {
  const ea = a.episode ?? Number.MAX_SAFE_INTEGER;
  const eb = b.episode ?? Number.MAX_SAFE_INTEGER;
  if (ea !== eb) return ea - eb;
  return a.isoDate < b.isoDate ? -1 : a.isoDate > b.isoDate ? 1 : 0;
}

/** Every series with a page (MIN_SERIES_SIZE or more episodes), largest first. */
export function getAllSeries(): Series[] {
  const groups = new Map<string, Series>();
  for (const a of getAllArticles()) {
    const slug = seriesSlugFor(a);
    if (!slug || !a.series) continue;
    const g = groups.get(slug) ?? { slug, name: a.series, articles: [] };
    // Prefer the entry that carries the most translations of the series name.
    if (Object.keys(a.series).length > Object.keys(g.name).length) g.name = a.series;
    g.articles.push(a);
    groups.set(slug, g);
  }
  return [...groups.values()]
    .filter((s) => s.articles.length >= MIN_SERIES_SIZE)
    .map((s) => ({ ...s, articles: [...s.articles].sort(byReadingOrder) }))
    .sort((a, b) => b.articles.length - a.articles.length);
}

export function getSeries(slug: string): Series | undefined {
  return getAllSeries().find((s) => s.slug === slug);
}

/** The series page and neighbours of an article, when its series has a page. */
export function seriesNavFor(articleSlug: string): {
  series: Series;
  index: number;
  prev?: ArticleMeta;
  next?: ArticleMeta;
} | undefined {
  for (const series of getAllSeries()) {
    const index = series.articles.findIndex((a) => a.slug === articleSlug);
    if (index >= 0) {
      return {
        series,
        index,
        prev: series.articles[index - 1],
        next: series.articles[index + 1],
      };
    }
  }
  return undefined;
}
