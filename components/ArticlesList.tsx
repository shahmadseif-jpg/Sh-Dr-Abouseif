import { bodyLocales } from '@/lib/content-availability-server';
// Server component (PERF-02). Groups and localizes the article metadata on the
// server and passes only the current locale's strings to ArticlesListView.
//
// Measured alternatives (Lighthouse 12.8.2, mobile, local next start):
//  - whole list as a client component importing lib/articles: the ~650 kB
//    (208 kB gzip) metadata chunk is also attached to every article detail
//    page (Next 14 includes the articles/page client chunks in
//    articles/[slug]), which cost those pages ~170 ms TBT and ~1.5 s LCP;
//  - whole list as a server component: the 461 cards are serialized twice
//    (HTML + inline RSC element tree, HTML 0.67 -> 1.49 MB) and list-page TBT
//    rose 231 -> 391 ms.
// The localized full index is retained for all-corpus client filtering.
// Pagination limits rendered cards; it does not remove this index payload.
import { useLocale, useTranslations } from 'next-intl';
import { articlesMeta, categoryLabels, type ArticleCategory, type ArticleMeta } from '@/lib/articles';
import { localize, localizedTextLocale, type Loc, type LocalizedText } from '@/lib/localize';
import { published } from '@/lib/publish';
import ArticlesListView, { type ArticleCardData, type ArticleGroup } from './ArticlesListView';

// Display order of the reading paths (sections)
const ORDER: ArticleCategory[] = [
  'maqasid-tafsir',
  'civilization',
  'quranic-concepts',
  'wisdom-insights',
  'imamship',
  'family',
  'fiqh',
  'prophetic-light',
];

const PATH_DESC: Record<ArticleCategory, LocalizedText> = {
  civilization: {
    ar: 'قراءةٌ بنيويّةٌ في سُنن نهوض الأمم وسقوطها كما يعرضها القرآن.',
    en: "A structural reading of the laws (sunan) by which nations rise and fall, as the Qur'an presents them.",
    es: 'Una lectura estructural de las leyes del auge y la caída de las naciones en el Corán.',
    ur: 'قرآن میں امتوں کے عروج و زوال کی سنتوں کا ساختی مطالعہ۔',
  },
  'quranic-concepts': {
    ar: 'دراسةُ المفاهيم الإيمانية الكبرى بين دلالتها في اللغة والوحي وتطبيقها في حياة الإنسان.',
    en: 'A study of the major concepts of faith: what they mean in the language and in revelation, and how they apply in a person\'s life.',
    es: 'Un estudio de los grandes conceptos de la fe entre su significado en la lengua y la revelación y su aplicación en la vida.',
    ur: 'ایمان کے بڑے تصورات کا مطالعہ: لغت اور وحی میں ان کا مطلب کیا ہے، اور انسان کی زندگی میں ان پر عمل کیسے ہو۔',
  },
  'wisdom-insights': {
    ar: 'تأمّلاتٌ قرآنيّةٌ تربويّةٌ تنقل الآيةَ إلى القلب ومسيرةِ الإنسان إلى الله.',
    en: "Qur'anic, educational reflections carrying the verse to the heart and to the human journey toward God.",
    es: 'Reflexiones coránicas y educativas que llevan el versículo al corazón y al camino del ser humano hacia Dios.',
    ur: 'قرآن پر تربیتی غور و فکر، جو آیت کو دل تک اور اللہ کی طرف انسان کے سفر تک پہنچاتا ہے۔',
  },
  imamship: {
    ar: 'صناعةُ الإمام والداعية، وقضايا بيت الدعوة، وفقهُ الإصلاح والثبات.',
    en: 'Forming the imam and the preacher, the issues of the daʿwah household, and the fiqh of reform and steadfastness.',
    es: 'La formación del imam y del predicador, las cuestiones del hogar de la daʿwa y el fiqh de la reforma y la constancia.',
    ur: 'امام اور داعی کی تعمیر، دعوتی گھر کے مسائل، اور اصلاح اور ثابت قدمی کی فقہ۔',
  },
  family: {
    ar: 'فقهُ الأسرة المسلمة وتربيةُ الأبناء في الغرب.',
    en: 'The jurisprudence of the Muslim family and raising children in the West.',
    es: 'La jurisprudencia de la familia musulmana y la crianza de los hijos en Occidente.',
    ur: 'مسلم خاندان کی فقہ اور مغرب میں بچوں کی تربیت۔',
  },
  fiqh: {
    ar: 'مسائلُ المسلم في الغرب بين الفقه المعاصر والمقاصد الشرعية — حضور، هوية، تكيُّف وتميُّز.',
    en: 'Questions Muslims in the West face, weighed between contemporary fiqh and the higher objectives of the Sharīʿah — presence, identity, adaptation, and distinctiveness.',
    es: 'Las cuestiones del musulmán en Occidente entre el fiqh contemporáneo y los fines de la Sharía — presencia, identidad, adaptación y singularidad.',
    ur: 'مغرب میں مسلمان کے مسائل، معاصر فقہ اور مقاصدِ شریعت کے درمیان — معاشرے میں موجودگی، شناخت، ہم آہنگی اور امتیاز۔',
  },
  'maqasid-tafsir': {
    ar: 'سلسلةٌ في قراءة القرآن على أساس مقاصده وغاياته.',
    en: "A series on reading the Qur'an in light of its higher objectives.",
    es: 'Una serie sobre la lectura del Corán a la luz de sus fines superiores.',
    ur: 'قرآن کریم کو اس کے مقاصد اور اہداف کی روشنی میں پڑھنے کا سلسلہ۔',
  },
  'prophetic-light': {
    ar: 'قبساتٌ من الهَدْي النبويّ في فقه الإصلاح والثبات وطول النفس في الدعوة.',
    en: 'Glimmers from the Prophetic guidance on reform, steadfastness, and perseverance in daʿwah.',
    es: 'Destellos de la guía profética sobre la reforma, la constancia y la perseverancia en la daʿwa.',
    ur: 'دعوت کے سفر میں اصلاح کی فقہ، ثابت قدمی اور طولِ نفس (صبر و حوصلے) کے بارے میں نبوی ہدایت کی جھلکیاں۔',
  },
};

export default function ArticlesList({ initialPage = 1 }: { initialPage?: number }) {
  const locale = useLocale() as Loc;
  const ui = useTranslations('ui');
  // Plural-aware labels (Arabic: 1 / 2 / 3–10 / 11+ forms; EN/ES singular) — LANG-110/111.
  const countLabel = (n: number) => ui('articleCount', { count: n, n: String(n) });
  const minutesLabel = (n: number) => ui('readingMinutes', { count: n, n: String(n) });

  const card = (a: ArticleMeta, inSeries: boolean): ArticleCardData => ({
    slug: a.slug,
    titleLocale: localizedTextLocale(a.title, locale),
    excerptLocale: localizedTextLocale(a.excerpt, locale),
    arabicFallback: !bodyLocales('articles', a.slug).includes(locale) && bodyLocales('articles', a.slug).includes('ar'),
    title: localize(a.title, locale),
    excerpt: localize(a.excerpt, locale),
    date: localize(a.date, locale),
    minutes: minutesLabel(a.readingMinutes),
    episode: inSeries && a.episode != null ? a.episode : null,
  });

  const live = published(articlesMeta);

  const groups: ArticleGroup[] = ORDER.map((cat) => {
    const items = live.filter((a) => a.category === cat);

    const seriesMap = new Map<string, ArticleMeta[]>();
    const standalone: ArticleMeta[] = [];
    for (const a of items) {
      if (a.series) {
        const key = a.series.ar;
        if (!seriesMap.has(key)) seriesMap.set(key, []);
        seriesMap.get(key)!.push(a);
      } else {
        standalone.push(a);
      }
    }

    const seriesGroups = Array.from(seriesMap.values())
      .map((arr) => {
        const sorted = [...arr].sort((a, b) => (a.episode ?? 0) - (b.episode ?? 0));
        const latest = arr.reduce((m, a) => (a.isoDate > m ? a.isoDate : m), '');
        return { key: arr[0].series!.ar, title: localize(arr[0].series!, locale), items: sorted.map((a) => card(a, true)), latest };
      })
      .sort((a, b) => (a.latest < b.latest ? 1 : -1))
      .map(({ key, title, items }) => ({ key, title, items }));

    const standaloneSorted = [...standalone].sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1));

    return {
      cat,
      label: categoryLabels[locale][cat],
      desc: localize(PATH_DESC[cat], locale),
      countText: countLabel(items.length),
      seriesGroups,
      standalone: standaloneSorted.map((a) => card(a, false)),
      total: items.length,
    };
  }).filter((g) => g.total > 0);

  return <ArticlesListView groups={groups} initialPage={initialPage} />;
}
