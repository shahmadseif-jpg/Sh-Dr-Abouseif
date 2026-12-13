import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import ArticlesList from './ArticlesList';

export default function ArticlesIndex({ initialPage = 1 }: { initialPage?: number }) {
  const t = useTranslations('articles');
  const locale = useLocale();
  const seriesLabel: Record<string, string> = { ar: 'تصفّح المقالات حسب السلاسل', en: 'Browse articles by series', es: 'Ver artículos por series', ur: 'سلسلوں کے لحاظ سے مضامین دیکھیں' };

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-medium text-navy-700 mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto leading-relaxed">
            {t('subtitle')}
          </p>
          <Link href={`/${locale}/series`} className="inline-block mt-4 text-sm text-gold-600 hover:text-gold-500 underline underline-offset-4">
            {seriesLabel[locale] ?? seriesLabel.ar}
          </Link>
        </div>

        <ArticlesList initialPage={initialPage} />
      </div>
    </div>
  );
}
