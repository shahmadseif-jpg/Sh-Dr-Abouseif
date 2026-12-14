import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { localize, type Loc } from '@/lib/articles';
import { getAllSeries, getSeries } from '@/lib/series';
import { SITE_URL } from '@/lib/site';
import { absoluteUrl, authorName, jsonLdString, pageMetadata } from '@/lib/seo';

export const revalidate = false;
export const dynamicParams = false;
export function generateStaticParams() {
  return getAllSeries().map(({ slug }) => ({ slug }));
}

const L = {
  series: { ar: 'سلسلة', en: 'Series', es: 'Serie', ur: 'سلسلہ' },
  episode: { ar: 'الحلقة', en: 'Episode', es: 'Episodio', ur: 'قسط' },
  count: {
    ar: (n: number) => {
      const d = String(n).replace(/\d/g, (c) => '٠١٢٣٤٥٦٧٨٩'[Number(c)]);
      return n === 2 ? 'مقالان' : n <= 10 ? `${d} مقالات` : `${d} مقالًا`;
    },
    en: (n: number) => `${n} articles`,
    es: (n: number) => `${n} artículos`,
    ur: (n: number) => `${n} مضامین`,
  },
  all: { ar: 'كل السلاسل', en: 'All series', es: 'Todas las series', ur: 'تمام سلسلے' },
  start: { ar: 'ابدأ من الحلقة الأولى', en: 'Start with the first episode', es: 'Empezar por el primer episodio', ur: 'پہلی قسط سے شروع کریں' },
} as const;

const lc = (locale: string): Loc => (['ar', 'en', 'es', 'ur'].includes(locale) ? (locale as Loc) : 'ar');

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const series = getSeries(slug);
  if (!series) return {};
  const l = lc(locale);
  const name = localize(series.name, l);
  const first = series.articles[0];
  return pageMetadata({
    locale,
    path: `/series/${slug}`,
    title: `${L.series[l]}: ${name} — ${authorName(locale)}`,
    description: `${L.series[l]} «${name}» · ${L.count[l](series.articles.length)}. ${localize(first.excerpt, l)}`,
    image: first.shareImage ?? first.coverImage,
  });
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const series = getSeries(slug);
  if (!series) notFound();
  const l = lc(locale);
  const name = localize(series.name, l);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    url: absoluteUrl(`/${locale}/series/${slug}`),
    author: { '@type': 'Person', name: authorName(locale), url: SITE_URL },
    hasPart: series.articles.map((a, i) => ({
      '@type': 'Article',
      position: i + 1,
      headline: localize(a.title, l),
      url: absoluteUrl(`/${locale}/articles/${a.slug}`),
      datePublished: a.isoDate,
    })),
  };

  return (
    <section className="py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}/series`} className="inline-flex text-sm text-navy-500 hover:text-gold-500 transition-colors mb-8">
          {L.all[l]}
        </Link>
        <div className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-2">
          {L.series[l]} · {L.count[l](series.articles.length)}
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium text-navy-700 leading-tight mb-6">{name}</h1>
        <Link
          href={`/${locale}/articles/${series.articles[0].slug}`}
          className="inline-block mb-10 rounded-md bg-navy-700 px-5 py-2.5 text-sm text-white hover:bg-gold-500 transition-colors"
        >
          {L.start[l]}
        </Link>
        <ol className="space-y-4">
          {series.articles.map((a, i) => (
            <li key={a.slug}>
              <Link
                href={`/${locale}/articles/${a.slug}`}
                className="flex gap-4 bg-white border border-navy-100 rounded-lg p-5 card-hover"
              >
                <span className="shrink-0 w-10 text-center text-lg font-medium text-gold-500">
                  {(i + 1).toLocaleString(l === 'ar' ? 'ar-EG' : 'en-US')}
                </span>
                <span>
                  <span className="block text-base font-medium text-navy-700 leading-snug">{localize(a.title, l)}</span>
                  {a.subtitle && <span className="block mt-1 text-sm text-navy-500">{localize(a.subtitle, l)}</span>}
                  <span className="block mt-2 text-xs text-navy-400">{localize(a.date, l)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
