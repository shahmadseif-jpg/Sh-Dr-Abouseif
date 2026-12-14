/**
 * Research & publications metadata — safe to import in client components.
 * For full content loading (server-side), see lib/research-server.ts
 */

import { findPublished, published } from './publish';

export type ResearchType =
  | 'book'
  | 'conference-paper'
  | 'journal-paper'
  | 'book-chapter'
  | 'monograph';

export type ResearchCategory =
  | 'fiqh-and-fatwa'
  | 'imamship'
  | 'minorities'
  | 'quranic-studies'
  | 'civilization';

export interface ResearchMeta {
  slug: string;
  type: ResearchType;
  category: ResearchCategory;

  // Year & date
  year: number;
  isoDate: string; // YYYY-MM-DD
  date: { ar: string; en: string; es?: string; ur?: string };

  // Titles & description
  title: { ar: string; en: string; es?: string; ur?: string };
  subtitle?: { ar: string; en: string; es?: string; ur?: string };
  abstract: { ar: string; en: string; es?: string; ur?: string };

  // Venue / Publication info
  venue: { ar: string; en: string; es?: string; ur?: string };
  location?: { ar: string; en: string; es?: string; ur?: string }; // City, Country
  publisher?: { ar: string; en: string; es?: string; ur?: string };

  // Document metadata
  pages?: number;
  language: 'ar' | 'en' | 'bilingual';
  isbn?: string;
  doi?: string;

  // Files & links
  // pdfUrl can be a single path (legacy) or a bilingual { ar, en } map.
  pdfUrl?: string | { ar?: string; en?: string };
  externalUrl?: string; // link to publisher / arxiv / etc.
  coverImage?: string; // for books primarily

  // Keywords
  keywords?: { ar: string[]; en: string[]; es?: string[]; ur?: string[] };

  // Display options
  featured?: boolean;
  draft?: boolean;
}

export const researchMeta: ResearchMeta[] = [
  // رسالة الدكتوراه (العالَميّة) — جامعة الأزهر، طنطا ٢٠٠٨م
  {
    slug: 'ibn-juzayy-tarjihat',
    type: 'book',
    category: 'quranic-studies',
    year: 2008,
    isoDate: '2008-01-01',
    date: { ar: '١٤٢٩هـ / ٢٠٠٨م', en: '1429 AH / 2008', es: '1429 H / 2008', ur: '۱۴۲۹ہجری / ۲۰۰۸ء' },
    title: {
      ar: 'ترجيحات الإمام ابن جُزَيّ الكلبيّ في تفسيره «التسهيل لعلوم التنزيل»: دراسةٌ وتقويم',
      en: 'The Preponderances (Tarjīḥāt) of Imām Ibn Juzayy al-Kalbī in His Tafsīr "al-Tashīl li-ʿUlūm al-Tanzīl": A Study and Appraisal',
      es: 'Los pareceres preponderantes (tarjīḥāt) del imam Ibn Yuzayy al-Kalbī en su tafsīr «al-Tashīl li-ʿUlūm al-Tanzīl»: estudio y evaluación',
      ur: 'امام ابن جُزَیّ الکلبی کے تفسیر «التسہیل لعلوم التنزیل» میں ترجیحات: دراسۃ و تقویم',
    },
    subtitle: {
      ar: 'رسالةٌ نال بها الباحثُ درجةَ العالَميّة (الدكتوراه) في التفسير وعلوم القرآن — جامعة الأزهر',
      en: 'A thesis for which the author was awarded the doctoral degree (al-ʿĀlamiyya) in Tafsīr and Qurʾanic Sciences — al-Azhar University',
      es: 'Tesis con la que el autor obtuvo el grado de doctorado (al-ʿĀlamiyya) en Tafsīr y Ciencias Coránicas — Universidad de al-Azhar',
      ur: 'رسالۂ دکتورا (درجۂ عالَمیّت) — تفسیر اور علوم القرآن، جامعۂ ازہر',
    },
    abstract: {
      ar: 'دراسةٌ تأصيليّةٌ تطبيقيّةٌ في مُرجَّحات الإمام أبي القاسم محمد بن أحمد بن جُزَيّ الكلبيّ الغرناطيّ (ت ٧٤١هـ) في تفسيره «التسهيل لعلوم التنزيل»؛ تستخرجُ قواعدَ ترجيحه — ما تعلّق منها بالنصّ القرآنيّ والسنّة والآثار واستعمال العرب للألفاظ والمباني — ثمّ تتتبّعُ ترجيحاتِه في المسائل العقديّة والفقهيّة واللغويّة، وفي التفسير بالمأثور وبالرأي، وفي القراءات، وفي مسائل علوم القرآن (أوّلِ ما نزل، والنسخ، وأسباب النزول، والعموم والخصوص، والوقف والابتداء). وتعرِضُها عرضًا علميًّا ناقدًا موازِنًا بين أقوال المفسِّرين، مُقوِّمةً منهجَ الإمام في الترجيح ومدى اطّراده. والرسالةُ في ثلاثة فصولٍ، تتقدّمُها مقدّمةٌ وتمهيدٌ، وتعقُبُها خاتمةٌ وفهارس، في نحو ٦٩٣ صفحة. نال بها الباحثُ درجةَ العالَميّة (الدكتوراه) من جامعة الأزهر — كلّيّة أصول الدين والدعوة الإسلاميّة بطنطا، عام ١٤٢٩هـ/٢٠٠٨م.',
      en: 'This doctoral thesis examines the methodology of preponderance (tarjīḥ) employed by the Granadan exegete Imām Ibn Juzayy al-Kalbī (d. 741 AH) in his celebrated tafsīr, al-Tashīl li-ʿUlūm al-Tanzīl. Through close textual analysis, it reconstructs the principles upon which Ibn Juzayy founded his weighing of competing opinions—those rooted in the Qurʾanic text, the Prophetic Sunnah, the transmitted reports (āthār), and the linguistic usage of the Arabs—and subjects them to critical appraisal. The study then traces his preferred opinions across matters of creed, jurisprudence, and language, before turning to his preponderances within tafsīr bi’l-maʾthūr and the Qurʾanic sciences, including the qirāʾāt, abrogation (naskh), the occasions of revelation, the general and the particular, and pausing and resumption. Throughout, it balances Ibn Juzayy’s choices against the wider tradition of the exegetes, assessing both the soundness of his criteria and the consistency of their application. Comprising three chapters with an introduction, a prologue, a conclusion, and indices across some 693 pages, the work offers an applied model of the "jurisprudence of preponderance" (fiqh al-tarjīḥ) and brings into relief a robust Andalusian contribution to the science of Qurʾanic interpretation. It was awarded the doctoral degree (al-ʿĀlamiyya) by al-Azhar University — Faculty of Uṣūl al-Dīn, Tanta, in 1429 AH / 2008.',
      es: 'Estudio fundamentador y aplicado de los pareceres preponderantes (tarjīḥāt) del imam Abū al-Qāsim Muḥammad b. Aḥmad b. Yuzayy al-Kalbī al-Gharnāṭī (m. 741 H) en su tafsīr «al-Tashīl li-ʿUlūm al-Tanzīl». Extrae sus reglas de ponderación —las relativas al texto coránico, a la Sunna, a los āthār y al uso que los árabes hacían de los vocablos y las estructuras— y luego rastrea sus pareceres en las cuestiones de credo, jurisprudencia y lengua, en el tafsīr por transmisión (bi\'l-maʾthūr) y por opinión razonada (bi\'l-raʾy), en las lecturas coránicas (qirāʾāt) y en las cuestiones de las ciencias coránicas (lo primero que se reveló, la abrogación, las ocasiones de la revelación, lo general y lo particular, y la pausa y el reinicio). Los expone de manera científica, crítica y comparativa entre los dictámenes de los exégetas, y evalúa el método del imam en la ponderación y el grado de su consistencia. La tesis consta de tres capítulos, precedidos de una introducción y un preámbulo y seguidos de una conclusión e índices, en unas 693 páginas. Con ella el investigador obtuvo el grado de doctorado (al-ʿĀlamiyya) por la Universidad de al-Azhar — Facultad de Uṣūl al-Dīn y Daʿwah Islámica de Tanta, en 1429 H / 2008.',
      ur: "یہ رسالۂ دکتورا اندلسی مفسر امام ابن جزیّ الکلبی (م ۷۴۱ھ) کے تفسیر التسہیل لعلوم التنزیل میں ترجیح کے منہج کا تأصیلی تطبیقی مطالعہ ہے۔ محقق نے ان اصولوں کو استخراج کیا ہے جن پر ابن جزیّ نے اپنی تریجح بنائی — قرآنی نص، سنتِ نبوی، آثار، اور عربی استعمال — پھر عقیدے، فقہ، لغت، تفسیر بالمأثور، قراءات اور علوم القرآن میں ان کی ترجیحات کا تعاقب کیا۔ پوری کاوش مفسرین کی آراء کے درمیان موازنہ کرتے ہوئے ان کے منہج کا نقدی جائزہ لیتی ہے۔ یہ تین ابواب، مقدمہ، تمہید، خاتمہ اور فہارس پر مشتمل تقریباً ۶۹۳ صفحات کا رسالہ ہے، جس پر جامعۂ ازہر — کلیۂ اصول الدین بطنطا نے ۱۴۲۹ھ/۲۰۰۸ء میں درجۂ دکتورا تفویض کیا۔",
    },
    venue: {
      ar: "جامعة الأزهر — كلّيّة أصول الدين والدعوة الإسلاميّة بطنطا (قسم التفسير وعلوم القرآن)",
      en: "al-Azhar University — Faculty of Uṣūl al-Dīn and Islamic Daʿwah, Tanta (Dept. of Tafsīr and Qurʾanic Sciences)",
      es: "Universidad de al-Azhar — Facultad de Uṣūl al-Dīn y Daʿwah Islámica, Tanta (Departamento de Tafsīr y Ciencias Coránicas)",
      ur: "جامعۂ ازہر — کلیۂ اصول الدین والدعوۃ الاسلامیۃ، طنطا (قسم تفسیر وعلوم القرآن)",
    },
    location: { ar: "طنطا — جمهوريّة مصر العربيّة", en: "Tanta — Arab Republic of Egypt", es: "Tanta — República Árabe de Egipto", ur: "طنطا — جمہوریۂ عرب مصر" },
    publisher: {
      ar: "إشراف: أ.د شكري شفيق الأخضر، وأ.د صلاح الدين يوسف شلبي",
      en: "Supervised by Prof. Shukrī Shafīq al-Akhḍar and Prof. Ṣalāḥ al-Dīn Yūsuf Shalabī",
      es: "Bajo la dirección del Prof. Shukrī Shafīq al-Akhḍar y el Prof. Ṣalāḥ al-Dīn Yūsuf Shalabī",
      ur: "اشراف: پروفیسر شکری شفیق الاخضر، اور پروفیسر صلاح الدین یوسف شلبی",
    },
    pages: 693,
    language: "ar",
    pdfUrl: "/research/ibn-juzayy-tarjihat/thesis.pdf",
    coverImage: "/research/ibn-juzayy-tarjihat/cover.jpg",
    keywords: {
      ar: ["ابن جزي الكلبي", "التسهيل لعلوم التنزيل", "الترجيح", "التفسير", "علوم القرآن", "القراءات", "جامعة الأزهر"],
      en: ["Ibn Juzayy al-Kalbī", "al-Tashīl li-ʿUlūm al-Tanzīl", "tarjīḥ", "tafsīr", "Qurʾanic sciences", "qirāʾāt", "al-Azhar University"],
      es: ["Ibn Yuzayy al-Kalbī", "al-Tashīl li-ʿUlūm al-Tanzīl", "tarjīḥ", "tafsīr", "ciencias coránicas", "qirāʾāt", "Universidad de al-Azhar"],
      ur: ["ابن جزی الکلبی", "التسہیل لعلوم التنزیل", "ترجیح", "تفسیر", "علوم القرآن", "قراءات", "جامعۂ ازہر"],
    },
    featured: true,
  },
  // رسالة الماجستير (التخصص) — جامعة الأزهر، طنطا ١٤٢٤هـ/٢٠٠٣م
  {
    slug: 'maturidi-tawilat-al-araf',
    type: 'book',
    category: 'quranic-studies',
    year: 2003,
    isoDate: '2003-01-01',
    date: { ar: '١٤٢٤هـ / ٢٠٠٣م', en: '1424 AH / 2003', es: '1424 H / 2003', ur: '۱۴۲۴ہجری / ۲۰۰۳ء' },
    title: {
      ar: 'تفسير الإمام الماتريديّ المسمَّى «تأويلات أهل السنّة»: تحقيقٌ ودراسةٌ لتفسير سورة الأعراف',
      en: 'The Tafsīr of Imām al-Māturīdī, "Taʾwīlāt Ahl al-Sunna": A Critical Edition and Study of the Exegesis of Sūrat al-Aʿrāf',
      es: 'El tafsir del Imām al-Māturīdī, «Taʾwīlāt Ahl al-Sunna»: edición crítica y estudio de la exégesis de la Sūrat al-Aʿrāf',
      ur: 'امام ماتریدی کی تفسیر «تأویلات أہل السنۃ» — سورۃ الأعراف کی تحقیق و دراسۃ',
    },
    subtitle: {
      ar: 'رسالةٌ نال بها الباحثُ درجةَ التخصّص (الماجستير) في التفسير وعلوم القرآن — جامعة الأزهر',
      en: 'A thesis for which the author was awarded the Master\'s degree (al-Takhaṣṣuṣ) in Tafsīr and Qurʾanic Sciences — al-Azhar University',
      es: 'Tesis con la que el autor obtuvo el grado de máster (al-Takhaṣṣuṣ) en Tafsīr y Ciencias Coránicas — Universidad de al-Azhar',
      ur: 'رسالۂ ماجستیر (درجۂ تخصص) — تفسیر اور علوم القرآن، جامعۂ ازہر',
    },
    abstract: {
      ar: 'تحقيقٌ علميٌّ ودراسةٌ لتفسير الإمام أبي منصور الماتريديّ (ت ٣٣٣هـ) المسمَّى «تأويلات أهل السنّة» في حدود سورة الأعراف؛ يضبط الباحثُ نصَّ التفسير على أصوله الخطّيّة، ويوازن بين نُسَخه، ويخرّج آياته وأحاديثه وأقوال أهل التأويل، موثّقًا فروقَ النُّسَخ في الحواشي. وتتقدّم التحقيقَ دراسةٌ تمهيديّةٌ في ثلاثة مباحث: عصر الماتريديّ وحياته، وجهوده في التفسير، ومنهجه في تفسير آيات العقيدة والأحكام وإزاء قواعد اللغة، مع وصف نُسَخ المخطوطة ومنهج التحقيق. والمقصودُ إبرازُ مكانة الماتريديّ مفسِّرًا وكشفُ منهجه في «التأويل» على أصول أهل السنّة، وخدمةُ نصٍّ تفسيريٍّ نفيسٍ بإخراجه محقَّقًا. نال بها الباحثُ درجةَ التخصّص (الماجستير) من جامعة الأزهر — كلّيّة أصول الدين بطنطا، ١٤٢٤هـ/٢٠٠٣م.',
      en: 'This Master\'s thesis presents a scholarly critical edition (taḥqīq) and study of Taʾwīlāt Ahl al-Sunna, the tafsīr of Imām Abū Manṣūr al-Māturīdī (d. 333 AH), within the compass of Sūrat al-Aʿrāf. The researcher establishes the text against its manuscript originals, collates its several copies, and supplies takhrīj for its Qurʾānic verses, ḥadīths, and the statements of the exegetes, documenting the manuscript variants (furūq al-nusakh) in a scholarly apparatus. The edition is preceded by an introductory study in three chapters treating al-Māturīdī\'s age and life, his contributions to tafsīr, and his exegetical method in the verses of creed and legal rulings and his stance toward the rules of the Arabic language. Among its aims are to bring to light al-Māturīdī\'s standing as an exegete and to disclose his method of taʾwīl upon the foundations of the people of the Sunna. The work was completed at the Faculty of Uṣūl al-Dīn and Islamic Daʿwah in Tanta, al-Azhar University, in 1424 AH / 2003 CE, under the supervision of Prof. Shukrī Shafīq al-Akhḍar and Prof. Ṣalāḥ al-Dīn Yūsuf Shalabī.',
      es: 'Edición crítica (taḥqīq) y estudio del tafsir del imam Abū Manṣūr al-Māturīdī (m. 333 H), titulado «Taʾwīlāt Ahl al-Sunna», en el ámbito de la Sūrat al-Aʿrāf. El investigador fija el texto de la exégesis a partir de sus originales manuscritos, coteja sus copias y realiza el takhrīj de sus versículos, sus hadices y los dichos de los exégetas, documentando las variantes de las copias en las notas a pie de página. Precede a la edición un estudio introductorio en tres apartados: la época y la vida de al-Māturīdī, sus aportaciones a la exégesis, y su método en la exégesis de los versículos de doctrina y de preceptos jurídicos y ante las reglas de la lengua, junto con la descripción de las copias del manuscrito y el método de la edición. El propósito es poner de relieve el rango de al-Māturīdī como exégeta, exponer su método en el «taʾwīl» conforme a los fundamentos de Ahl al-Sunna, y servir a un valioso texto exegético publicándolo en edición crítica. Con ella el investigador obtuvo el grado de máster (al-Takhaṣṣuṣ) por la Universidad de al-Azhar — Facultad de Uṣūl al-Dīn de Tanta, en 1424 H / 2003.',
      ur: 'یہ ماجستیر رسالہ امام ابو منصور الماتریدی (م ۳۳۳ھ) کی تفسیر «تأویلات أہل السنۃ» کا تحقیقی ایڈیشن اور سورۃ الأعراف کی حدود میں دراسۃ پیش کرتا ہے۔ محقق نے متن کو مخطوطات کی بنیاد پر ضبط کیا، نسخوں کا موازنہ کیا، اور آیات، احادیث اور اقوالِ مفسرین کی تخریج کی، حواشی میں فروق النسخ درج کیں۔ تحقیق سے پہلے ایک تمہیدی دراسۃ ہے جو تین مباحث پر مشتمل ہے: ماتریدی کا عہد اور سوانح، تفسیر میں ان کی خدمات، اور عقیدے و احکام کی آیات میں ان کا منہج۔ یہ کام جامعۂ ازہر — کلیۂ اصول الدین بطنطا سے ۱۴۲۴ھ/۲۰۰۳ء میں تکمیل پذیر ہوا۔',
    },
    venue: {
      ar: 'جامعة الأزهر — كلّيّة أصول الدين والدعوة الإسلاميّة بطنطا، الدراسات العليا (قسم التفسير وعلوم القرآن)',
      en: 'al-Azhar University — Faculty of Uṣūl al-Dīn and Islamic Daʿwah, Tanta, Postgraduate Studies (Dept. of Tafsīr and Qurʾanic Sciences)',
      es: 'Universidad de al-Azhar — Facultad de Uṣūl al-Dīn y Daʿwah Islámica, Tanta, Estudios de Posgrado (Departamento de Tafsīr y Ciencias Coránicas)',
      ur: 'جامعۂ ازہر — کلیۂ اصول الدین والدعوۃ الاسلامیۃ، طنطا، عالی تعلیم (قسم تفسیر وعلوم القرآن)',
    },
    location: { ar: 'طنطا — جمهوريّة مصر العربيّة', en: 'Tanta — Arab Republic of Egypt', es: 'Tanta — República Árabe de Egipto', ur: 'طنطا — جمہوریۂ عرب مصر' },
    publisher: {
      ar: 'إشراف: أ.د شكري شفيق الأخضر، وأ.د صلاح الدين يوسف شلبي',
      en: 'Supervised by Prof. Shukrī Shafīq al-Akhḍar and Prof. Ṣalāḥ al-Dīn Yūsuf Shalabī',
      es: 'Bajo la dirección del Prof. Shukrī Shafīq al-Akhḍar y el Prof. Ṣalāḥ al-Dīn Yūsuf Shalabī',
      ur: 'اشراف: پروفیسر شکری شفیق الاخضر، اور پروفیسر صلاح الدین یوسف شلبی',
    },
    pages: 665,
    language: 'ar',
    pdfUrl: '/research/maturidi-tawilat-al-araf/thesis.pdf',
    coverImage: '/research/maturidi-tawilat-al-araf/cover.jpg',
    keywords: {
      ar: ['الماتريدي', 'تأويلات أهل السنة', 'سورة الأعراف', 'التحقيق', 'التفسير', 'علوم القرآن', 'جامعة الأزهر'],
      en: ['al-Māturīdī', 'Taʾwīlāt Ahl al-Sunna', 'Sūrat al-Aʿrāf', 'critical edition', 'tafsīr', 'Qurʾanic sciences', 'al-Azhar University'],
      es: ['al-Māturīdī', 'Taʾwīlāt Ahl al-Sunna', 'Sūrat al-Aʿrāf', 'edición crítica', 'tafsīr', 'ciencias coránicas', 'Universidad de al-Azhar'],
      ur: ['الماتریدی', 'تأویلات أہل السنۃ', 'سورۃ الأعراف', 'تحقیق', 'تفسیر', 'علوم القرآن', 'جامعۂ ازہر'],
    },
  },
  // بحث محكَّم مُقدَّم إلى مؤتمر AMJA العاشر (٢٠١٣م)
  {
    slug: 'women-and-dawah-west',
    type: 'conference-paper',
    category: 'minorities',
    year: 2013,
    isoDate: '2013-03-01',
    date: { ar: 'مارس ٢٠١٣م', en: 'March 2013', es: 'Marzo de 2013', ur: 'مارچ ۲۰۱۳ء' },
    title: {
      ar: 'المرأة والدعوة في المجتمع الغربي',
      en: 'Women and Daʿwah in Western Society',
      es: 'La mujer y la daʿwah en la sociedad occidental',
      ur: 'مغربی معاشرے میں خاتون اور دعوہ',
    },
    subtitle: {
      ar: 'في أهليّة المرأة وحقِّها في الدعوة، ونوازلِ حضورها الإعلاميّ والعامّ في الغرب',
      en: "On women's legal capacity and right to daʿwah, and the contemporary questions of her media and public presence in the West",
      es: 'Sobre la capacidad jurídica de la mujer y su derecho a la daʿwah, y las cuestiones contemporáneas de su presencia mediática y pública en Occidente',
      ur: 'دعوہ میں خاتون کی اہلیت اور اس کے حق پر، اور مغرب میں اس کی میڈیائی و عوامی موجودگی کے معاصر مسائل پر',
    },
    abstract: {
      ar: 'بحثٌ يؤصِّل لأهليّة المرأة الكاملة في الإسلام — السياسيّة والتكليفيّة وفي الشهادة والإجارة — ثمّ يُنزِّل ذلك التأصيل على نوازلِ دعوتها في المجتمع الغربيّ: محاضرتِها في المجامع المختلطة، وظهورِها الإعلاميّ، وتقديمِها للبرامج، ومنعِ الزوج لها من النشاط الدعويّ، ووعظِها الرجالَ في المساجد والمؤتمرات. ويقرِّر — بين طرفَي الإفراط والتفريط — موقفًا وسطًا منضبطًا بالضوابط الشرعيّة، يجعل المرأةَ جزءًا فاعلًا في المجتمع دون انفلاتٍ ولا انكفاء.',
      en: "A study grounding women's full legal capacity (ahliyyah) in Islam — political, in religious obligation, in testimony, and in granting protection — and then applying that grounding to the contemporary questions of her daʿwah in Western society: lecturing in mixed assemblies, media appearance, hosting programs, a husband's prevention of her daʿwah activity, and admonishing men in mosques and conferences. Between the two extremes of excess and neglect, it argues for a disciplined middle position, bound by the controls of the Sharia, that makes the woman an active part of society without licentiousness or withdrawal.",
      es: 'Un estudio que fundamenta la plena capacidad jurídica (ahliyyah) de la mujer en el islam —política, en la obligación religiosa, en el testimonio y en la concesión de protección— y luego aplica ese fundamento a las cuestiones contemporáneas de su daʿwah en la sociedad occidental: dar conferencias en asambleas mixtas, la aparición mediática, presentar programas, el impedimento del esposo a su actividad de daʿwah, y predicar a los hombres en mezquitas y conferencias. Entre los dos extremos del exceso y la negligencia, defiende una posición media disciplinada, sujeta a los controles de la Sharía, que hace de la mujer una parte activa de la sociedad sin libertinaje ni reclusión.',
      ur: 'یہ مقالہ اسلام میں خاتون کی مکمل قانونی اہلیت — سیاسی، تکلیفی، شہادت میں اور پناہ دینے میں — کو مدلل کرتا ہے، پھر اسے مغربی معاشرے میں اس کے دعوتی نوازل پر منطبق کرتا ہے: مختلط مجامع میں خطاب، میڈیا میں موجودگی، پروگرام پیش کرنا، شوہر کا دعوتی سرگرمی سے روکنا، اور مساجد و کانفرنسوں میں مردوں کو وعظ۔ دونوں انتہاؤں کے درمیان ایک ضابطہ بند وسطی موقف پیش کیا گیا ہے جو خاتون کو انتشار اور انکفاء کے بغیر معاشرے کا فعال حصہ بناتا ہے۔',
    },
    venue: {
      ar: 'المؤتمر السنوي العاشر لمجمع فقهاء الشريعة بأمريكا (AMJA)',
      en: '10th Annual Conference — Assembly of Muslim Jurists of America (AMJA)',
      es: '10.ª Conferencia Anual — Asamblea de Juristas Musulmanes de América (AMJA)',
      ur: 'دسواں سالانہ کانفرنس — مجمع فقہاء الشریعۃ بأمریکا (AMJA)',
    },
    location: { ar: 'الولايات المتحدة الأمريكية', en: 'United States', es: 'Estados Unidos', ur: 'ریاستہائے متحدہ امریکہ' },
    pages: 47,
    language: 'ar',
    externalUrl: 'https://www.amjaonline.org/wp-content/uploads/2019/02/2013-8-dawah-women.pdf',
    keywords: {
      ar: ['المرأة', 'الدعوة', 'فقه الأقليات', 'المجتمع الغربي', 'أهلية المرأة', 'الاختلاط', 'الإعلام'],
      en: ['women', 'daʿwah', 'fiqh of minorities', 'Western society', "women's legal capacity", 'media', 'AMJA'],
      es: ['mujer', 'daʿwah', 'fiqh de las minorías', 'sociedad occidental', 'capacidad jurídica de la mujer', 'medios', 'AMJA'],
      ur: ['خاتون', 'دعوہ', 'فقہ الأقلیات', 'مغربی معاشرہ', 'اہلیت', 'میڈیا', 'AMJA'],
    },
  },
  // ورقة محكَّمة — مجمع فقهاء الشريعة بأمريكا (AMJA)، فقه ذبائح أهل الكتاب
  {
    slug: 'dhabaih-ahl-al-kitab',
    type: 'conference-paper',
    category: 'minorities',
    year: 2026,
    isoDate: '2026-06-01',
    date: { ar: 'يونيو ٢٠٢٦م (النسخة المنقَّحة المنشورة) — والأصل ٢٠١٢م', en: 'June 2026 (revised published version) — original: 2012', es: 'Junio de 2026 (versión revisada publicada) — original: 2012', ur: 'جون ۲۰۲۶ء (نظرثانی شدہ اشاعت) — اصل: ۲۰۱۲ء' },
    title: {
      ar: 'ذبائح أهل الكتاب في التناول القرآنيّ: الواقع الأمريكيّ نموذجًا',
      en: 'The Slaughter of the People of the Book in the Qurʾanic Approach: The American Context as a Case Study',
      es: 'Las reses sacrificadas por la Gente del Libro en el enfoque coránico: el caso de los Estados Unidos',
      ur: 'اہل کتاب کے ذبائح قرآنی تناول میں: امریکی واقعیت بطور نمونہ',
    },
    subtitle: {
      ar: 'تأصيلٌ قرآنيٌّ لحلّ ذبائحهم، وتنزيلُه على أسواق أمريكا بقاعدة الغالب وفقه الذرائع',
      en: 'A Qurʾanic grounding of the lawfulness of their slaughter, applied to American markets through the principle of the predominant (al-ghālib) and the jurisprudence of the means',
      es: 'Una fundamentación coránica de la licitud de sus sacrificios, aplicada a los mercados estadounidenses mediante la regla de lo predominante (al-ghālib) y la jurisprudencia de los medios',
      ur: 'ان کے ذبائح کی حلت کی قرآنی تأصیل، اور اسے قاعدۂ غالب اور فقہ الذرائع کے ذریعے امریکی بازاروں پر منطبق کرنا',
    },
    abstract: {
      ar: 'تتناول هذه الورقةُ حكمَ ذبائح أهل الكتاب من خلال مدخلٍ قرآنيٍّ يحرّر بقاءَ وصف «أهل الكتاب» لليهود والنصارى وما يترتّب عليه من أحكام المؤاكلة والمناكحة، مع النظر في أثر ما وصفهم به القرآن من الكفر أو الشرك. وتخلص إلى أنّ ذلك الوصف يقرّر الحكمَ العقديّ على ما أحدثوه ولا يلغي الاسمَ القرآنيّ الخاصّ بهم؛ إذ البحث في أصل الانتساب الدينيّ لا في صحّة الاعتقاد. وتقرّر أنّ الإجماع منعقدٌ على أصل حلّ ذبائحهم بنصّ آية المائدة وأنّ الخلاف في الفروع، وأنّ أهليّة الذابح شرطٌ وآليّةَ الذبح شرطٌ آخر مستقلٌّ تشهد له آيةٌ أخرى في السورة نفسها: ﴿إِلَّا مَا ذَكَّيْتُمْ﴾ [المائدة: ٣]، ثمّ تُنزِّل الحكمَ على واقع الولايات المتّحدة بقاعدة الغالب وفقه الذرائع سدًّا وفتحًا — مع قراءةٍ لقانون طرق الذبح الرحيم الفيدراليّ وإعفائِه الدينيّ — وتختم بضوابطَ عمليّةٍ وتوصياتٍ مؤسّسيّةٍ للجالية المسلمة.',
      en: 'This paper investigates the ruling on the slaughtered meat (dhabīḥah) of the People of the Book through a Qurʾanic approach that establishes the continued validity of the designation "People of the Book" for Jews and Christians and the rulings on food and intermarriage that rest upon it, while accounting for the disbelief and qualified polytheism the Qurʾan ascribes to factions among them. Drawing on Ibn Taymiyyah, al-Shinqīṭī, Ibn Rushd, and Ibn Kathīr, it argues that such creedal censure judges what they innovated but does not cancel the Qurʾanic name or its attendant rulings, since the inquiry concerns the root of religious affiliation rather than the soundness of belief. It locates the juristic consensus (ijmāʿ) in the basic lawfulness of their slaughter under the verse of al-Māʾidah, situates recorded disagreement within secondary branches, and isolates two independent conditions attested by the same chapter: the eligibility of the slaughterer and the mechanism of lawful slaughter (﴿except that which you have slaughtered properly﴾ [al-Māʾidah 5:3]). It then applies the ruling to the United States through the principle of the predominant (al-ghālib) and the jurisprudence of blocking and opening the means (sadd and fatḥ al-dharāʾiʿ), reading U.S. federal law — the Humane Methods of Slaughter Act and the PPIA/FSIS framework — as accommodating valid ritual slaughter, and closes with practical guidelines and institutional recommendations for Muslim minorities in the West.',
      es: 'Esta ponencia examina el dictamen jurídico sobre las reses sacrificadas por la Gente del Libro (judíos y cristianos) con un enfoque coránico que muestra que conservan su nombre y los preceptos que de él se derivan en materia de alimentos y matrimonio. Sostiene que la descripción coránica de algunos de ellos como incrédulos o asociadores establece un juicio doctrinal sobre sus innovaciones, pero no anula su nombre ni los dictámenes específicos asociados, pues la cuestión versa sobre la adscripción religiosa y no sobre la validez de la creencia. Sitúa el consenso jurídico (iŷmāʿ) en la licitud básica de sus sacrificios por el versículo de al-Māʾida, ubica las discrepancias en cuestiones derivadas, y distingue dos condiciones independientes: la idoneidad del degollador y el método de degüello (﴿salvo lo que sacrifiquéis ritualmente﴾ [al-Māʾida 5:3]). Luego aplica el dictamen a los Estados Unidos mediante la regla de lo predominante (al-ghālib) y la doctrina de los medios (cerrar los que llevan a lo prohibido y abrir los que llevan al bien), leyendo la ley federal que reconoce el degüello religioso, y concluye con criterios prácticos y recomendaciones institucionales para la minoría musulmana en Occidente.',
      ur: 'یہ مقالہ اہل کتاب (یہود ونصاریٰ) کے ذبائح کے حکم کو قرآنی نقطۂ نظر سے دیکھتا ہے، اس بات کو واضح کرتے ہوئے کہ «اہل کتاب» کا وصف باقی ہے اور مؤاکلت و مناکحت کے احکام اسی پر موقوف ہیں۔ مقالہ قرآنِ مائدہ کی روشنی میں ان کے ذبائح کی اصل حلت پر اجماع ثابت کرتا ہے، پھر دو مستقل شروط — ذابح کی اہلیت اور ذبح کا طریقہ — کو الگ کرتا ہے، اور قاعدۂ غالب اور سد وفتح الذرائع کے ذریعے اسے امریکہ کے واقعے پر منطبق کرتا ہے۔ آخر میں مسلم اقلیت کے لیے عملی ضوابط اور ادارہ جاتی سفارشات۔',
    },
    venue: {
      ar: 'بحثٌ منبثقٌ عن ورقةٍ محكَّمةٍ بمجمع فقهاء الشريعة بأمريكا (AMJA)؛ والنسخةُ الأصليّة قُدِّمت إلى المؤتمر السنويّ التاسع لأئمة المساجد (٢٠١٢م)، محور «الحلال والحرام في الأطعمة والأدوية»',
      en: 'A study derived from a peer-reviewed paper at the Assembly of Muslim Jurists of America (AMJA); the original version was presented to the 9th Annual Imams\' Conference (2012), theme: "The Lawful and the Forbidden in Foods and Medicines"',
      es: 'Un estudio derivado de una ponencia arbitrada en la Asamblea de Juristas de la Sharía en América (AMJA); la versión original se presentó en el 9.º Congreso Anual de Imames de las Mezquitas (2012), eje: «Lo lícito y lo ilícito en los alimentos y los medicamentos»',
      ur: 'مجمع فقہاء الشریعۃ بأمریکا (AMJA) میں ہم مرتبہ جائزہ شدہ ورقہ سے ماخوذ دراسۃ؛ اصل نسخہ نویں سالانہ ائمہ کانفرنس (۲۰۱۲ء) میں «طعام و دوا میں حلال و حرام» محور کے تحت پیش کیا گیا',
    },
    location: { ar: 'الولايات المتّحدة الأمريكيّة', en: 'United States', es: 'Estados Unidos', ur: 'ریاستہائے متحدہ امریکہ' },
    pages: 35,
    language: 'ar',
    pdfUrl: '/research/dhabaih-ahl-al-kitab/paper.pdf',
    keywords: {
      ar: ['أهل الكتاب', 'الذبائح', 'التذكية الشرعيّة', 'فقه الأقلّيّات', 'قاعدة الغالب', 'سدّ الذرائع', 'الواقع الأمريكيّ'],
      en: ['People of the Book', 'slaughter (dhabīḥah)', 'lawful slaughter', 'fiqh of minorities', 'principle of the predominant', 'blocking the means', 'United States'],
      es: ['Gente del Libro', 'reses sacrificadas', 'sacrificio ritual lícito', 'jurisprudencia de las minorías', 'regla de lo predominante', 'bloqueo de los medios', 'Estados Unidos'],
      ur: ['اہل کتاب', 'ذبائح', 'تذکیۂ شرعی', 'فقہ الأقلیات', 'قاعدۂ غالب', 'سد الذرائع', 'امریکی واقعیت'],
    },
  },
  // دراسة فقهية أصولية مقاصدية — على هامش موسم الحج ١٤٤٧هـ
  {
    slug: 'farewell-tawaf',
    type: 'monograph',
    category: 'fiqh-and-fatwa',
    year: 2026,
    isoDate: '2026-06-06',
    date: { ar: 'موسم الحجّ ١٤٤٧هـ', en: 'Hajj Season 1447 AH (2026)', es: 'Temporada del Hajj 1447 H (2026)', ur: 'حج سیزن ۱۴۴۷ہجری (۲۰۲۶ء)' },
    title: {
      ar: 'طوافُ الوداع بين الإلزام والرِّفق',
      en: 'The Farewell Ṭawāf Between Obligation and Gentleness',
      es: 'El Ṭawāf de Despedida entre la obligación y la indulgencia',
      ur: 'طوافِ وداع — الزام اور رفق کے درمیان',
    },
    subtitle: {
      ar: 'تحريرٌ في الأدلّة وطرائق الاستدلال ومناطات الخلاف والترجيح المقاصديّ',
      en: 'A critical examination of the evidences, the modes of inference, the loci of disagreement, and objective-based weighing',
      es: 'Un examen crítico de las pruebas, los métodos de inferencia, los puntos de divergencia y la ponderación según los fines superiores',
      ur: 'دلائل، استدلال کے طریقوں، اختلاف کے مناطات اور مقاصدی ترجیح کا علمی جائزہ',
    },
    abstract: {
      ar: 'دراسةٌ فقهيّةٌ أصوليّةٌ مقاصديّةٌ مقارِنةٌ في حكم طواف الوداع، تُحرِّر محلَّ النزاع وتُبيِّن أنّ مدارَ الخلاف ليس ثبوتَ النصّ بل دلالةَ الأمر، وتكييفَ رخصة الحائض، وتكييفَ العبادة بين الاستقلال والارتباط، والقياسَ على واجبات الحجّ في الجبر بالدم. وتنتهي — بعد عرض أقوال الفقهاء الثلاثة (الوجوب مع الجبر بالدم، والسنّيّة بلا شيء على التارك، والوجوب بلا دمٍ عند الظاهريّة) ومناقشةِ الأدلّة على طريقة ابن رشد في ردّ الفروع إلى أصولها — إلى فكِّ التلازم بين أصل الطلب والجبرِ بالدم: فيُسلَّم بظاهر الأمر في تأكُّد الطلب، ويُمنَع الجبرُ بالدم لخروج الوداع عن مسمّى النُّسُك المجبور؛ والراجح نفيُ الدم عن تاركه، مع بقاء قول الجمهور معتبَراً متينَ المأخذ. عرضُ نظرٍ بين قولين سائغين، لا تخطئةَ لإمامٍ ولا غضَّ من حجّة.',
      en: 'A comparative study in fiqh, legal theory (uṣūl), and the higher objectives (maqāṣid) concerning the ruling on the Farewell Ṭawāf. It clarifies the precise point of dispute and shows that the axis of disagreement is not the authenticity of the text but the import of the command, the characterization of the menstruating woman’s dispensation, the characterization of the act as either independent or bound to the Hajj, and the analogy with the obligatory rites of Hajj in requiring a blood-offering (dam). After presenting the three juristic positions (obligation with blood-expiation; a confirmed sunna with nothing due upon the one who omits it; and obligation without blood per the Ẓāhirīs) and examining the evidences along Ibn Rushd’s method of returning branches to their roots, the study concludes by decoupling the basis of the demand from the blood-offering: the apparent import of the command — its emphatic character — is conceded, while the blood-offering is denied because the Farewell Ṭawāf falls outside the category of the expiable rite. The preponderant view is that no blood is due upon the one who omits it, while the majority’s position remains weighty and well-grounded. This is a weighing of views between two valid positions, not a charge of error against any imam nor a belittling of any argument.',
      es: 'Un estudio comparado de fiqh, teoría jurídica (uṣūl) y fines superiores (maqāṣid) sobre el estatuto del Ṭawāf de Despedida. Precisa el punto exacto de la controversia y muestra que el eje del desacuerdo no es la autenticidad del texto, sino el alcance del mandato, la caracterización de la dispensa de la mujer menstruante, la caracterización del acto como independiente o ligado al Hajj, y la analogía con los ritos obligatorios del Hajj en cuanto a exigir una ofrenda de sangre (dam). Tras exponer las tres posiciones de los juristas (obligación con expiación de sangre; sunna confirmada sin nada sobre quien lo omite; y obligación sin sangre según los Ẓāhiríes) y examinar las pruebas conforme al método de Ibn Rušd de devolver las ramas a sus raíces, el estudio concluye que hay que desligar la exigencia del Ṭawāf de la ofrenda de sangre: se admite el sentido aparente del mandato —que la exigencia es enfática—, pero se niega la ofrenda de sangre porque el Ṭawāf de Despedida queda fuera de la categoría del rito expiable. La opinión preponderante es que quien lo omite no debe ofrenda de sangre, sin que ello reste solidez ni fundamento a la posición de la mayoría. Se trata de preferir una de dos posturas legítimas, no de acusar de error a ningún imam ni de restar valor a ningún argumento.',
      ur: 'طوافِ وداع کے حکم میں فقہی، اصولی اور مقاصدی تقابلی دراسۃ۔ محقق محلِ نزاع کو واضح کرتا ہے اور بتاتا ہے کہ اختلاف کا محور نصّ کا ثبوت نہیں بلکہ امر کی دلالت، حائض کی رخصت، عبادت کی خودمختاری یا ارتباط، اور دم سے جبر ہے۔ تین فقہی اقوال پیش کرنے کے بعد — وجوب مع الجبر بالدم، سنیّت بلا شیء، اور وجوب بلا دم (ظاہریہ) — محقق اصل طلب اور دم کے جبر کے درمیان تلازم توڑتا ہے اور راجح قول ترک پر دم نہ ہونے کا ٹھہراتا ہے، جمہور کے موقف کو وزنی اور مضبوط قرار دیتے ہوئے۔ یہ دو معتبر اقوال کے درمیان موازنہ ہے، کسی امام پر خطأ کا الزام نہیں۔',
    },
    venue: {
      ar: 'دراسةٌ فقهيّةٌ أصوليّةٌ مقاصديّةٌ مقارِنة — النسخة النهائيّة الجامعة على هامش موسم الحجّ ١٤٤٧هـ',
      en: 'A comparative uṣūlī–maqāṣid study in fiqh — final consolidated version, on the margins of the Hajj season 1447 AH',
      es: 'Estudio comparado de fiqh uṣūlī–maqāṣid — versión final consolidada, al margen de la temporada del Hajj 1447 H',
      ur: 'فقہی اصولی مقاصدی تقابلی دراسۃ — حجِ ۱۴۴۷ھ کے موقع پر حتمی مدوّن نسخہ',
    },
    language: 'ar',
    pages: 12, // النسخة المنقَّحة التوثيق ٢٠٢٦
    pdfUrl: '/research/farewell-tawaf/paper.pdf',
    coverImage: '/research/farewell-tawaf/cover.jpg',
    keywords: {
      ar: ['طواف الوداع', 'الحجّ', 'دلالة الأمر', 'الجبر بالدم', 'النُّسُك', 'مناطات الخلاف', 'الترجيح المقاصدي', 'الفقه المقارن'],
      en: ['Farewell Ṭawāf', 'Hajj', 'import of the command', 'blood-offering (dam)', 'rite (nusuk)', 'loci of disagreement', 'maqāṣid-based weighing', 'comparative fiqh'],
      es: ['Ṭawāf de Despedida', 'Hajj', 'alcance del mandato', 'ofrenda de sangre (dam)', 'rito (nusuk)', 'puntos de divergencia', 'ponderación maqāṣid', 'fiqh comparado'],
      ur: ['طوافِ وداع', 'حج', 'امر کی دلالت', 'دم سے جبر', 'نسک', 'اختلاف کے مناطات', 'مقاصدی ترجیح', 'فقہ مقارن'],
    },
  },

  // ورقة المؤتمر الدولي الأول — مركز المعرفة (ماليزيا) 2026
  {
    slug: 'tafsir-renewal-and-ai',
    type: 'conference-paper',
    category: 'quranic-studies',
    year: 2026,
    isoDate: '2026-06-24',
    date: { ar: "يونيو ٢٠٢٦", en: "June 2026", es: "Junio de 2026", ur: "جون ۲۰۲۶ء" },
    title: {
      ar: "التفسير القرآنيّ بين تجدّد الواقع وتجدّد الأدوات: الذكاء الاصطناعيّ نموذجاً",
      en: "Qur’anic Exegesis Between the Renewal of Reality and the Renewal of Tools: Artificial Intelligence as a Case Study",
      es: "La exégesis coránica entre la renovación de la realidad y la renovación de las herramientas: la inteligencia artificial como caso de estudio",
      ur: "قرآنی تفسیر — واقعیت کی تجدید اور ابزار کی تجدید کے درمیان: مصنوعی ذہانت بطور نمونہ",
    },
    subtitle: {
      ar: "قراءةٌ أصوليّةٌ في موقع الذكاء الاصطناعيّ من تطوّر علم التفسير",
      en: "An uṣūlī reading of the place of artificial intelligence in the development of the science of tafsīr",
      es: "Una lectura uṣūlī del lugar de la inteligencia artificial en el desarrollo de la ciencia del tafsīr",
      ur: "علمِ تفسیر کی ترقی میں مصنوعی ذہانت کے مقام کی اصولی قراءت",
    },
    abstract: {
      ar: 'تُعالِجُ هذه الورقةُ سؤالاً معرفيّاً يتجاوزُ الاستعمالَ التقنيَّ المباشرَ للذكاء الاصطناعيّ في التفسير إلى ما هو أعمق: هل التفسيرُ القرآنيُّ علمٌ قابلٌ للتجدّد استجابةً لتجدّد الواقع وتجدّد أدوات المعرفة، وأين يقعُ الذكاءُ الاصطناعيُّ من هذا المسار؟ وتقترحُ الورقةُ منهجاً لقراءة تاريخ التفسير بوصفه سلسلةً من استيعاب أدوات المعرفة المتعاقبة (الرواية، اللغة، المنطق، المقاصد، الدراسات الأدبيّة)، ثمّ تُنزِّلُ عليه سؤالَ الذكاء الاصطناعيّ قياساً واختباراً. وتخلُص — عبر تحليلٍ مفهوميٍّ وحالةٍ توضيحيّةٍ مطبّقةٍ على نموذجٍ لغويٍّ مُسمّى — إلى أنّ الذكاء الاصطناعيّ أداةٌ معرفيّةٌ معزِّزةٌ في وظيفته، يحمل احتمالَ تحوّلٍ بنيويٍّ مرهونٍ بشروطٍ محدّدة، وأنّ موقعَه الصحيح هو «المفسِّر المعزَّز لا المفسِّر البديل». وتُسهِم الورقةُ بمعيارٍ أصوليٍّ للتمييز بين الخطأ الإحصائيّ والزيف الإسناديّ في مخرجات النماذج.',
      en: 'This paper addresses an epistemological question that moves beyond the direct technical use of artificial intelligence in tafsīr to something deeper: is Qur’anic exegesis a science capable of renewal in response to the renewal of reality and of the tools of knowledge — and where does artificial intelligence fall within this trajectory? The paper proposes a method for reading the history of tafsīr as a series of successive assimilations of the tools of knowledge (narration, language, logic, the higher objectives [maqāṣid], and literary studies), then applies the question of AI to it by analogy and testing. Through a conceptual analysis and an applied illustrative case study on a named language model, it concludes that artificial intelligence is a knowledge tool that augments the exegete’s function, carrying the possibility of a structural shift contingent upon specific conditions, and that its correct position is that of "the augmented exegete, not the substitute exegete." The paper contributes an uṣūlī (foundational) criterion for distinguishing between statistical error and isnād (chain-of-transmission) forgery in the outputs of these models.',
      es: "Esta ponencia aborda una pregunta epistemológica que va más allá del uso técnico directo de la inteligencia artificial en el tafsīr hacia algo más hondo: ¿es la exégesis coránica una ciencia capaz de renovarse en respuesta a la renovación de la realidad y de las herramientas del conocimiento, y dónde se sitúa la inteligencia artificial en esta trayectoria? La ponencia propone un método para leer la historia del tafsīr como una serie de asimilaciones sucesivas de las herramientas del conocimiento (la narración, la lengua, la lógica, los fines superiores [maqāṣid] y los estudios literarios), y luego le aplica la pregunta de la inteligencia artificial por analogía y comprobación. Mediante un análisis conceptual y un caso ilustrativo aplicado a un modelo de lenguaje nombrado, concluye que la inteligencia artificial es una herramienta de conocimiento que potencia la función del exégeta, que porta la posibilidad de un cambio estructural condicionado a requisitos específicos, y que su lugar correcto es el de «el exégeta aumentado, no el exégeta sustituto». La ponencia aporta un criterio uṣūlī (fundacional) para distinguir entre el error estadístico y la falsificación del isnād (cadena de transmisión) en los resultados de estos modelos.",
      ur: "یہ مقالہ ایک معرفتی سوال کو زیربحث لاتا ہے: کیا قرآنی تفسیر واقعیت اور معرفتی ابزار کی تجدید کے ساتھ تجدید کی صلاحیت رکھتی ہے، اور مصنوعی ذہانت اس مسار میں کہاں ہے؟ مقالہ تفسیر کی تاریخ کو متعاقب معرفتی ابزار — روایت، لغت، منطق، مقاصد، ادبی دراسات — کے استیعاب کی ایک سلسلہ کے طور پر پڑھنے کا منہج پیش کرتا ہے، پھر مصنوعی ذہانت کے سوال کو اس پر قیاساً اور اختباراً منطبق کرتا ہے۔ ایک مفاہیمی تجزیے اور ایک مسمّی لغوی ماڈل پر تطبیقی مثال کے ذریعے محقق اس نتیجے پر پہنچتا ہے کہ AI ایک معاون معرفتی ابزار ہے، نہ کہ متبادل مفسر۔ مقالہ ماڈلوں کی مخرجات میں احصائی خطأ اور زیفِ اسنادی کے درمیان تمیز کے لیے ایک اصولی معیار بھی فراہم کرتا ہے۔",
    },
    venue: {
      ar: "المؤتمر العلميّ الدوليّ الأوّل — مركز المعرفة للبحوث والتعليم (ماليزيا)",
      en: "First International Academic Conference — Knowledge Center for Research and Education (Malaysia)",
      es: "Primera Conferencia Académica Internacional — Centro del Conocimiento para la Investigación y la Educación (Malasia)",
      ur: "پہلی بین الاقوامی علمی کانفرنس — مرکز المعرفۃ للبحوث والتعلیم (ملائیشیا)",
    },
    location: {
      ar: "ماليزيا",
      en: "Malaysia",
      es: "Malasia",
      ur: "ملائیشیا",
    },
    publisher: {
      ar: "بالتعاون مع كلّيّة الشريعة والدراسات الإسلاميّة بجامعة قطر وأكاديميّة الأئمّة بأمريكا — محور «الدراسات الإسلاميّة والعربيّة في عصر الذكاء الاصطناعيّ: التحدّيات والآفاق»",
      en: 'In collaboration with the College of Sharia and Islamic Studies, Qatar University, and the American Imams Academy — Theme: "Islamic and Arabic Studies in the Age of Artificial Intelligence: Challenges and Horizons"',
      es: "En colaboración con la Facultad de Sharía y Estudios Islámicos de la Universidad de Qatar y la Academia Americana de Imames — Eje: «Los estudios islámicos y árabes en la era de la inteligencia artificial: desafíos y horizontes»",
      ur: "قطر یونیورسٹی کلیۂ شریعہ اور اسلامی علوم اور امریکن امامز اکیڈمی کے تعاون سے — محور: «مصنوعی ذہانت کے دور میں اسلامی و عربی علوم: چیلنجز اور آفاق»",
    },
    pages: 28,
    language: "ar",
    pdfUrl: "/research/tafsir-renewal-and-ai/paper.pdf",
    coverImage: "/research/tafsir-renewal-and-ai/cover.jpg",
    keywords: {
      ar: ["التفسير القرآني", "تجدّد الأدوات", "الذكاء الاصطناعي", "النماذج اللغوية الكبيرة", "إنتاج المعرفة", "الزيف الإسنادي", "المفسّر المعزَّز"],
      en: ["Qur’anic exegesis", "renewal of tools", "artificial intelligence", "large language models", "knowledge production", "isnād forgery", "the augmented exegete"],
      es: ["exégesis coránica", "renovación de las herramientas", "inteligencia artificial", "grandes modelos de lenguaje", "producción del conocimiento", "falsificación del isnād", "el exégeta aumentado"],
      ur: ["قرآنی تفسیر", "ابزار کی تجدید", "مصنوعی ذہانت", "بڑے لغوی ماڈل", "معرفت کی پیداوار", "زیفِ اسنادی", "معزَّز مفسر"],
    },
    featured: true,
  },

  // البحث الجديد ـ 2026
  {
    slug: 'fatwa-digital-transformation',
    type: 'book',
    category: 'fiqh-and-fatwa',
    year: 2026,
    isoDate: '2026-05-17',
    date: { ar: 'مايو ٢٠٢٦', en: 'May 2026', es: 'Mayo de 2026', ur: 'مئی ۲۰۲۶ء' },
    title: {
      ar: 'الفتوى في زمن التَّحوّل الرَّقميّ',
      en: 'Fatwa in the Age of Digital Transformation',
      es: 'La fatwa en la era de la transformación digital',
      ur: 'ڈیجیٹل تبدیلی کے دور میں فتویٰ',
    },
    subtitle: {
      ar: 'من أَهليّة المُفتي إلى مَنظومة الإفتاء',
      en: 'From the Eligibility of the Mufti to the Fatwa Ecosystem',
      es: 'De la idoneidad del muftí al ecosistema del dictamen',
      ur: 'مفتی کی اہلیت سے فتویٰ کی منظومے تک',
    },
    abstract: {
      ar: 'بحثٌ يُطوِّر ويُوسِّع بحثاً محكَّماً قُدِّم لمؤتمر الأَئمّة الخامس عشر لمَجمع فقهاء الشَّريعة بأمريكا (AMJA) عام 2018، ليُجيب على أَسئلة عَصرنا الجَديدة: كيف نَتعامل مع الإفتاء في عَصر الفيديو القَصير والذَّكاء الاصطناعيّ التَّوليديّ؟ يَتكوَّن البحث من عَشرة فصول في ثَلاثة أَقسام (التَّأصيل، التَّحوّل، المقترحات)، يَطرح فيها المؤلّف خَمسة مَفاهيم أَصيلة لم تَكن مَعهودة: تَعريف «الفوضى الرَّقميّة»، «المؤهّلات المركّبة للمُفتي المعاصر»، «المرتبة السابعة المعاصرة (المُجتهد الجَماعيّ المؤسّسيّ)»، «فقه المآلات الرَّقميّة»، ومدوّنة استخدام الذَّكاء الاصطناعيّ للمُفتي. ويَختم البحث بـ«خارطة طريق» بعَشر مَبادرات عمليّة قابلة للتَّنفيذ مرتَّبة على ثلاثة مدَيات: عاجل، متوسط، بعيد.',
      en: 'An academic research work that develops and expands a peer-reviewed paper originally presented at the 15th Annual Imams\' Conference of the Assembly of Muslim Jurists of America (AMJA) in 2018, to address our era\'s new questions: How do we approach fatwa in the age of short-form video and generative AI? Organized in ten chapters across three sections (Foundations, Transformation, Proposals), the work introduces five original concepts not previously articulated: a definition of "digital chaos in fatwa," the "Compound Qualifications of the Contemporary Mufti," the "Seventh Contemporary Rank: The Collective Institutional Mujtahid," the "Jurisprudence of Digital Consequences," and a proposed Code of Conduct for the Mufti\'s use of AI. The work concludes with a practical roadmap of ten initiatives organized across three timelines: urgent, medium-term, and long-term.',
      es: 'Una investigación que desarrolla y amplía una ponencia arbitrada presentada en la XV Conferencia de Imames de la Asamblea de Juristas Musulmanes de América (AMJA) en 2018, para responder a las nuevas preguntas de nuestra época: ¿cómo abordamos la fatwa en la era del vídeo corto y de la inteligencia artificial generativa? La investigación consta de diez capítulos en tres partes (Fundamentación, Transformación, Propuestas), en los que el autor plantea cinco conceptos originales que hasta ahora no eran habituales: la definición del «caos digital», las «cualificaciones compuestas del muftí contemporáneo», el «séptimo rango contemporáneo (el muytahid colectivo institucional)», el «fiqh de las consecuencias digitales» y un código de uso de la inteligencia artificial para el muftí. Concluye con una «hoja de ruta» de diez iniciativas prácticas y realizables, ordenadas en tres plazos: urgente, medio y largo.',
      ur: 'ایک علمی تحقیق جو ۲۰۱۸ء میں مجمع فقہاء الشریعۃ بأمریکا (AMJA) کی پندرہویں سالانہ ائمہ کانفرنس میں پیش کردہ ہم مرتبہ جائزہ شدہ مقالے کو توسیع دیتی ہے۔ تین حصوں (تأصیل، تحول، مقترحات) میں دس ابواب پر مشتمل، یہ کاوش پانچ اصیل مفاہیم متعارف کراتی ہے: «ڈیجیٹل افراتفری»، «معاصر مفتی کی مرکّب صلاحیتیں»، «ساتواں معاصر درجہ: اجتماعی ادارہ جاتی مجتہد»، «فقہ المآلات الرقمیۃ»، اور مفتی کے لیے AI استعمال کا ضابطہ۔ دس عملی اقدامات پر مشتمل «روڈ میپ» پر ختم ہوتی ہے۔',
    },
    venue: {
      ar: 'تَطوير لبَحث محكَّم — مَجمع فقهاء الشَّريعة بأمريكا (AMJA)',
      en: 'Expansion of a peer-reviewed paper — Assembly of Muslim Jurists of America (AMJA)',
      es: 'Ampliación de una ponencia arbitrada — Asamblea de Juristas Musulmanes de América (AMJA)',
      ur: 'توسیعی تحقیق — مجمع فقہاء الشریعۃ بأمریکا (AMJA)',
    },
    publisher: {
      ar: 'مَشروع نَشر متعدّد الطَّبقات',
      en: 'Multi-layer Publication Project',
      es: 'Proyecto de publicación multicapa',
      ur: 'کثیر الطبقات اشاعتی منصوبہ',
    },
    pages: 283,
    language: 'bilingual',
    pdfUrl: {
      ar: '/research/fatwa-digital-transformation/book.pdf',
      en: '/research/fatwa-digital-transformation/book-en.pdf',
    },
    keywords: {
      ar: ['فتوى', 'فوضى الإفتاء', 'الذكاء الاصطناعي', 'فقه الأقليات', 'المنظومة الإفتائية', 'AMJA'],
      en: ['fatwa', 'religious authority', 'artificial intelligence', 'minorities fiqh', 'AMJA', 'institutional ijtihad'],
      es: ['fatwa', 'caos del dictamen', 'inteligencia artificial', 'jurisprudencia de las minorías', 'ecosistema del dictamen', 'AMJA'],
      ur: ['فتویٰ', 'افراتفری', 'مصنوعی ذہانت', 'اقلیات فقہ', 'فتویٰ منظومہ', 'AMJA'],
    },
    featured: true,
  },

  // بحث المؤتمر العالمي العاشر — القاهرة 2025
  {
    slug: 'fatwa-us-ai-2025',
    type: 'conference-paper',
    category: 'fiqh-and-fatwa',
    year: 2025,
    isoDate: '2025-08-12',
    date: { ar: 'أغسطس ٢٠٢٥', en: 'August 2025', es: 'Agosto de 2025', ur: 'اگست ۲۰۲۵ء' },
    title: {
      ar: 'واقِع الفَتوى في الوِلايات المُتَّحدة الأَمريكيّة في عَصر الذَّكاء الاصطناعيّ',
      en: 'The Reality of Fatwa in the United States in the Age of Artificial Intelligence',
      es: 'La realidad de la fatwa en los Estados Unidos en la era de la inteligencia artificial',
      ur: 'مصنوعی ذہانت کے دور میں ریاستہائے متحدہ میں فتویٰ کی واقعیت',
    },
    subtitle: {
      ar: 'إِشكاليّات وحُلول',
      en: 'Challenges and Solutions',
      es: 'Desafíos y soluciones',
      ur: 'مسائل اور حل',
    },
    abstract: {
      ar: 'بَحثٌ محكَّم قُدِّم في المؤتمر العالميّ العاشر للأَمانة العامّة لدُور وهَيئات الإفتاء في العالم — القاهرة، أغسطس 2025، تَحت عُنوان «صِناعة المُفتي الرَّشيد في عَصر الذَّكاء الاصطناعيّ». يَرسم البَحث خارطةً دَقيقة لواقِع الفَتوى الرَّقميّة في الوِلايات المُتَّحدة الأَمريكيّة، مُتتبِّعاً الإِشكاليّات التِّقنيّة واللُّغويّة والثَّقافيّة التي يُواجِهها السّائل والمُفتي على السَّواء، ومُقترِحاً إِطاراً مَنهجيّاً إِصلاحيّاً يَضمَن مُطابقة المُخرَجات الفِقهيّة لمَقاصِد الشَّريعة وسَلامة الخُصوصيّة الثَّقافيّة. يَعتَمد البَحث المَنهَج الاستِقرائيّ التَّحليليّ، ويَستَنِد إلى اثنتي عَشرة مُقابلة شِبه مُهَيكَلة مَع أَئمّة ومُفتين في الواقِع الأَمريكيّ، ويَعرِض في ثَلاثة فُصول: واقِع الفَتوى في أَمريكا، التَّحدّيات المَنهجيّة والشَّرعيّة للفَتوى الرَّقميّة، ومَعالم بِناء مَنظومةٍ إِفتائيّةٍ رَقميّةٍ راشِدة في السِّياق الأَمريكيّ.',
      en: 'A peer-reviewed paper presented at the 10th World Conference of the General Secretariat for Houses and Bodies of Iftaa Worldwide (Cairo, August 2025), held under the theme "Forming the Wise Mufti in the Age of Artificial Intelligence." The paper maps the reality of digital fatwa in the United States, tracing the technical, linguistic, and cultural challenges facing both the questioner (mustafti) and the mufti, and proposes a reformist methodological framework that secures alignment between juristic outputs, the higher objectives of Sharia, and the cultural specificity of American Muslims. Employing an inductive-analytical method grounded in twelve semi-structured interviews with imams and muftis active in the U.S. context, the paper unfolds across three chapters: the reality of fatwa in America; the methodological and Shariah-based challenges of digital fatwa; and the contours of a wise digital fatwa ecosystem for the American setting.',
      es: 'Una ponencia arbitrada presentada en la Décima Conferencia Mundial de la Secretaría General de las Casas y Organismos de Iftāʾ del Mundo (El Cairo, agosto de 2025), celebrada bajo el lema «La formación del muftí sabio en la era de la inteligencia artificial». La ponencia traza un mapa preciso de la realidad de la fatwa digital en los Estados Unidos, siguiendo los desafíos técnicos, lingüísticos y culturales que encaran tanto el consultante (mustaftī) como el muftí, y propone un marco metodológico reformista que asegure la concordancia de los resultados jurídicos con los fines superiores de la sharía y la preservación de la especificidad cultural. Emplea un método inductivo-analítico y se apoya en doce entrevistas semiestructuradas con imames y muftíes del contexto estadounidense. Se despliega en tres capítulos: la realidad de la fatwa en América; los desafíos metodológicos y jurídico-religiosos de la fatwa digital; y las líneas generales para construir un sistema de fatwa digital bien guiado en el contexto estadounidense.',
      ur: 'ایک ہم مرتبہ جائزہ شدہ مقالہ جو عالمی افتاء ہیئتوں کی دسویں عالمی کانفرنس — قاہرہ، اگست ۲۰۲۵ء — میں «مصنوعی ذہانت کے دور میں رشید مفتی کی تربیت» کے عنوان کے تحت پیش کیا گیا۔ مقالہ امریکہ میں ڈیجیٹل فتویٰ کی واقعیت کا نقشہ بناتا ہے، سائل اور مفتی دونوں کو درپیش تکنیکی، لسانی اور ثقافتی چیلنجز کا تعاقب کرتا ہے، اور ایک اصلاحاتی منہجی ڈھانچہ پیش کرتا ہے۔ تین ابواب: امریکہ میں فتویٰ کی واقعیت، ڈیجیٹل فتویٰ کے منہجی و شرعی چیلنجز، اور امریکی سیاق میں رشید ڈیجیٹل فتویٰ منظومے کی تعمیر کے خدوخال۔',
    },
    venue: {
      ar: 'المؤتمر العالميّ العاشر — الأَمانة العامّة لدُور وهَيئات الإفتاء في العالم',
      en: '10th World Conference — General Secretariat for Houses and Bodies of Iftaa Worldwide',
      es: 'Décima Conferencia Mundial — Secretaría General de las Casas y Organismos de Iftāʾ del Mundo',
      ur: 'دسویں عالمی کانفرنس — عالمی افتاء ہیئتوں کی جنرل سیکرٹریٹ',
    },
    location: {
      ar: 'القاهرة — جُمهوريّة مِصر العربيّة',
      en: 'Cairo — Arab Republic of Egypt',
      es: 'El Cairo — República Árabe de Egipto',
      ur: 'قاہرہ — جمہوریۂ عرب مصر',
    },
    publisher: {
      ar: 'الأَمانة العامّة لدُور وهَيئات الإفتاء في العالم (تابِعة لدار الإفتاء المصريّة) — أَبحاث المؤتمر، المُجلَّد الخامس، المحور الرّابع: الذَّكاء الاصطناعيّ وتَطوير العَمل المؤسَّسيّ الإفتائيّ — ص ٢٣٠٢–٢٣٤٣',
      en: 'General Secretariat for Houses and Bodies of Iftaa Worldwide (affiliated with the Egyptian Dar al-Iftaa) — Conference Proceedings, Volume 5, Track 4: AI and the Development of Institutional Fatwa Work — pp. 2302–2343',
      es: 'Secretaría General de las Casas y Organismos de Iftāʾ del Mundo (adscrita a Dar al-Iftāʾ de Egipto) — Actas de la conferencia, Volumen 5, Eje 4: La inteligencia artificial y el desarrollo del trabajo institucional del dictamen — pp. 2302–2343',
      ur: 'عالمی افتاء ہیئتوں کی جنرل سیکرٹریٹ — کانفرنس کارروائی، جلد ۵، محور ۴: AI اور ادارہ جاتی فتویٰ کاری کی ترقی — ص ۲۳۰۲–۲۳۴۳',
    },
    pages: 42,
    language: 'ar',
    isbn: '978-977-6998-61-2',
    pdfUrl: '/research/fatwa-us-ai-2025/paper.pdf',
    keywords: {
      ar: ['الفتوى الرقمية', 'الذكاء الاصطناعي', 'الولايات المتحدة', 'فقه الأقليات', 'صناعة المفتي', 'المنظومة الإفتائية', 'دار الإفتاء المصرية'],
      en: ['digital fatwa', 'artificial intelligence', 'United States', 'minorities fiqh', 'mufti formation', 'fatwa ecosystem', 'Egyptian Dar al-Iftaa'],
      es: ['fatwa digital', 'inteligencia artificial', 'Estados Unidos', 'jurisprudencia de las minorías', 'formación del muftí', 'ecosistema del dictamen', 'Dar al-Iftāʾ de Egipto'],
      ur: ['ڈیجیٹل فتویٰ', 'مصنوعی ذہانت', 'ریاستہائے متحدہ', 'اقلیات فقہ', 'مفتی کی تربیت', 'فتویٰ منظومہ', 'دارالافتاء المصریہ'],
    },
  },

  // البحث الأصلي 2018
  {
    slug: 'fatwa-mufti-eligibility-2018',
    type: 'conference-paper',
    category: 'fiqh-and-fatwa',
    year: 2018,
    isoDate: '2018-02-25',
    date: { ar: 'فبراير ٢٠١٨', en: 'February 2018', es: 'Febrero de 2018', ur: 'فروری ۲۰۱۸ء' },
    title: {
      ar: 'الفتوى بين أَهليّة المُفتي وفوضى الإفتاء',
      en: 'Fatwa Between the Mufti\'s Eligibility and the Chaos of Fatwa-Issuance',
      es: 'La fatwa entre la idoneidad del muftí y el caos de la emisión de dictámenes',
      ur: 'فتویٰ — مفتی کی اہلیت اور فتویٰ کی افراتفری کے درمیان',
    },
    abstract: {
      ar: 'بَحثٌ محكَّم قُدِّم في مؤتمر الأَئمّة الخامس عشر لمَجمع فقهاء الشَّريعة بأمريكا (AMJA) في هيوستن، فبراير 2018. يَطرح البحث تَعريفاً دَقيقاً للفتوى والمُفتي والمستفتي والأَهليّة والفَوضى، ثمّ يُعرّج على شُروط المُفتي في ثلاثة أَقسام (تَكليفيّة، عِلميّة، شَخصيّة)، ويُقدّم تَفصيلاً للصفات الشَّخصيّة الثَّمان للمُفتي. كما يُحلّل ظاهرة فَوضى الإفتاء في زَمنها (الفضائيّات والوسائط الناشئة)، ويَختم بستّ مقترحاتٍ لإصلاح المشهد الإفتائيّ.',
      en: 'A peer-reviewed paper presented at the 15th Annual Imams\' Conference of the Assembly of Muslim Jurists of America (AMJA) in Houston, February 2018. The paper offers precise definitions of fatwa, mufti, mustafti (questioner), eligibility, and chaos. It then examines the conditions of the mufti across three categories (legal capacity, scholarly, and personal), with detailed elaboration of eight personal qualities. The paper diagnoses the chaos of fatwa in its era (satellite channels and emerging media) and concludes with six proposals for reforming the fatwa landscape.',
      es: 'Ponencia arbitrada presentada en la XV Conferencia de Imames de la Asamblea de Juristas Musulmanes de América (AMJA), en Houston, en febrero de 2018. Ofrece definiciones precisas de la fatwa, el muftí, el mustaftī (consultante), la idoneidad y el caos. Luego examina las condiciones del muftí en tres grupos (de responsabilidad legal, de conocimiento y personales) y expone en detalle las ocho cualidades personales del muftí. También analiza el caos de la fatwa en su época (los canales por satélite y los nuevos medios) y termina con seis propuestas para reformar el panorama de la fatwa.',
      ur: 'ایک ہم مرتبہ جائزہ شدہ مقالہ جو مجمع فقہاء الشریعۃ بأمریکا (AMJA) کی پندرہویں سالانہ ائمہ کانفرنس — ہیوسٹن، فروری ۲۰۱۸ء — میں پیش کیا گیا۔ مقالہ فتویٰ، مفتی، مستفتی، اہلیت اور افراتفری کی دقیق تعریفات پیش کرتا ہے، پھر مفتی کی شروط کو تین اقسام (تکلیفی، علمی، شخصی) میں تقسیم کرتا ہے اور آٹھ شخصی صفات کی تفصیل دیتا ہے۔ اپنے عہد میں فتویٰ کی افراتفری کی تشخیص کے بعد چھ اصلاحی مقترحات پر ختم ہوتا ہے۔',
    },
    venue: {
      ar: 'مؤتمر الأَئمّة الخامس عشر — مَجمع فقهاء الشَّريعة بأمريكا (AMJA)',
      en: '15th Annual Imams\' Conference — Assembly of Muslim Jurists of America (AMJA)',
      es: 'Decimoquinta Conferencia Anual de Imames — Asamblea de Juristas Musulmanes de América (AMJA)',
      ur: 'پندرہویں سالانہ ائمہ کانفرنس — مجمع فقہاء الشریعۃ بأمریکا (AMJA)',
    },
    location: {
      ar: 'هيوستن، تكساس — الولايات المتّحدة الأمريكيّة',
      en: 'Houston, Texas — United States',
      es: 'Houston, Texas — Estados Unidos',
      ur: 'ہیوسٹن، ٹیکساس — ریاستہائے متحدہ امریکہ',
    },
    pages: 19, // النسخة المنقَّحة التوثيق ٢٠٢٦ (أصل المؤتمر ٣٤ صفحة محفوظ في _source-manuscripts)
    language: 'ar',
    pdfUrl: '/research/fatwa-mufti-eligibility-2018/paper.pdf',
    keywords: {
      ar: ['فتوى', 'أهلية المفتي', 'فوضى الإفتاء', 'AMJA', 'فقه الأقليات'],
      en: ['fatwa', 'mufti eligibility', 'fatwa chaos', 'AMJA', 'minority fiqh'],
      es: ['fatwa', 'idoneidad del muftí', 'caos del dictamen', 'AMJA', 'jurisprudencia de las minorías'],
      ur: ['فتویٰ', 'مفتی کی اہلیت', 'فتویٰ کی افراتفری', 'AMJA', 'اقلیات فقہ'],
    },
  },
];

/** Published research item by slug (drafts resolve to undefined — see lib/publish.ts). */
export function getResearchItem(slug: string): ResearchMeta | undefined {
  return findPublished(researchMeta, slug);
}

export function getAllResearch(): ResearchMeta[] {
  return published(researchMeta)
    .sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1));
}

export function getFeaturedResearch(): ResearchMeta[] {
  return getAllResearch().filter((r) => r.featured);
}

export function getResearchByType(type: ResearchType): ResearchMeta[] {
  return getAllResearch().filter((r) => r.type === type);
}

/**
 * Resolve the PDF URL appropriate to the requested locale.
 * - If pdfUrl is a string, returns it unchanged.
 * - If pdfUrl is an { ar, en } map, returns the requested locale; falls back to the other if missing.
 */
export function getPdfUrl(item: ResearchMeta, locale: string): string | undefined {
  const p = item.pdfUrl;
  if (!p) return undefined;
  if (typeof p === 'string') return p;
  return (p as Record<string, string | undefined>)[locale] || p.ar || p.en;
}

export const researchTypeLabels = {
  ar: {
    book: 'بحث',
    'conference-paper': 'بحث محكَّم في مؤتمر',
    'journal-paper': 'بحث محكَّم في دوريّة',
    'book-chapter': 'فصل في كتاب',
    monograph: 'دراسة',
  },
  en: {
    book: 'Academic Research',
    'conference-paper': 'Peer-Reviewed Conference Paper',
    'journal-paper': 'Peer-Reviewed Journal Article',
    'book-chapter': 'Book Chapter',
    monograph: 'Monograph',
  },
  es: {
    book: 'Investigación académica',
    'conference-paper': 'Ponencia arbitrada de conferencia',
    'journal-paper': 'Artículo arbitrado de revista',
    'book-chapter': 'Capítulo de libro',
    monograph: 'Monografía',
  },
  ur: {
    book: 'علمی تحقیق',
    'conference-paper': 'ہم مرتبہ جائزہ شدہ کانفرنس پیپر',
    'journal-paper': 'ہم مرتبہ جائزہ شدہ جرنل مضمون',
    'book-chapter': 'کتاب کا باب',
    monograph: 'مونوگراف',
  },
};

export const researchCategoryLabels = {
  ar: {
    'fiqh-and-fatwa': 'الفقه والإفتاء',
    imamship: 'الإمامة والقيادة',
    minorities: 'فقه الأقلّيّات',
    'quranic-studies': 'الدّراسات القرآنيّة',
    civilization: 'القرآن والحَضارة',
  },
  en: {
    'fiqh-and-fatwa': 'Fiqh & Fatwa',
    imamship: 'Imamship & Leadership',
    minorities: 'Minorities Fiqh',
    'quranic-studies': 'Quranic Studies',
    civilization: 'Quran & Civilization',
  },
  es: {
    'fiqh-and-fatwa': 'Jurisprudencia y dictamen',
    imamship: 'Imamato y Liderazgo',
    minorities: 'Jurisprudencia de las minorías',
    'quranic-studies': 'Estudios coránicos',
    civilization: 'El Corán y la Civilización',
  },
  ur: {
    'fiqh-and-fatwa': 'فقہ اور فتویٰ',
    imamship: 'امامت اور قیادت',
    minorities: 'اقلیتوں کا فقہ',
    'quranic-studies': 'قرآنی علوم',
    civilization: 'قرآن اور تہذیب',
  },
};
