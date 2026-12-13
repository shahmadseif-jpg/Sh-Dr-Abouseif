import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { localize, type Loc } from '@/lib/articles';
import { getAllSeries } from '@/lib/series';
import { authorName, pageMetadata } from '@/lib/seo';

const L = {
  title: { ar: 'السلاسل', en: 'Series', es: 'Series', ur: 'سلسلے' },
  intro: {
    ar: 'مقالات متتابعة في موضوع واحد، تُقرأ بالترتيب من الحلقة الأولى.',
    en: 'Connected articles on a single theme, best read in order from the first episode.',
    es: 'Artículos encadenados sobre un mismo tema, para leer en orden desde el primer episodio.',
    ur: 'ایک ہی موضوع پر مسلسل مضامین، جنہیں پہلی قسط سے ترتیب وار پڑھنا بہتر ہے۔',
  },
  count: {
    ar: (n: number) => {
      const d = String(n).replace(/\d/g, (c) => '٠١٢٣٤٥٦٧٨٩'[Number(c)]);
      return n === 2 ? 'مقالان' : n <= 10 ? `${d} مقالات` : `${d} مقالًا`;
    },
    en: (n: number) => `${n} articles`,
    es: (n: number) => `${n} artículos`,
    ur: (n: number) => `${n} مضامین`,
  },
} as const;

const lc = (locale: string): Loc => (['ar', 'en', 'es', 'ur'].includes(locale) ? (locale as Loc) : 'ar');

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = lc(locale);
  return pageMetadata({ locale, path: '/series', title: `${L.title[l]} — ${authorName(locale)}`, description: L.intro[l] });
}

export default async function SeriesIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = lc(locale);
  const all = getAllSeries();
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-medium text-navy-700 mb-3">{L.title[l]}</h1>
        <p className="text-navy-500 mb-10">{L.intro[l]}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {all.map((s) => (
            <Link key={s.slug} href={`/${locale}/series/${s.slug}`} className="block bg-white border border-navy-100 rounded-lg p-6 card-hover">
              <div className="text-xs uppercase tracking-wider text-gold-500 mb-2">{L.count[l](s.articles.length)}</div>
              <div className="text-lg font-medium text-navy-700 leading-snug mb-2">{localize(s.name, l)}</div>
              <div className="text-sm text-navy-500 line-clamp-2">{localize(s.articles[0].title, l)}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
