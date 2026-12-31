/**
 * Q&A (Questions & Answers / Fatwa archive) metadata — safe to import in client components.
 * For file content loading (uses fs), see lib/qa-server.ts.
 * Answer bodies live in markdown files under `qa/<slug>.{ar,en,es}.md`.
 */

import { type Loc, type LocalizedText, localize } from './localize';
import { findPublished, published } from './publish';

export type { Loc, LocalizedText };
export { localize };

export type QACategory =
  | 'worship'
  | 'family'
  | 'transactions'
  | 'creed'
  | 'west-nawazil'
  | 'general';

export interface QAMeta {
  slug: string;
  category: QACategory;
  isoDate: string; // YYYY-MM-DD
  date: LocalizedText;
  /** The question itself (used as the card title and page H1). */
  question: LocalizedText;
  /** Optional: the full original wording of the question, shown in a box above the answer. */
  questionFull?: LocalizedText;
  /** A short summary of the answer, shown on cards and in search. */
  summary: LocalizedText;
  /** Optional: questioner's country/city, displayed discreetly. */
  origin?: LocalizedText;
  /** Optional keywords to improve search. */
  tags?: string[];
  draft?: boolean;
}

export const qaMeta: QAMeta[] = [
  {
    "slug": "contraceptive-implant-istihada",
    "category": "worship",
    "isoDate": "2026-12-10",
    "date": {
      "ar": "ديسمبر ٢٠٢٦",
      "en": "December 2026",
      "es": "Diciembre de 2026",
      "ur": "دسمبر ۲۰۲۶ء"
    },
    "question": {
      "ar": "هل يمنع النزيفُ المتقطّع بسبب شريحة منع الحمل الصلاةَ والصوم؟",
      "en": "Does irregular bleeding caused by a contraceptive implant prevent prayer and fasting?",
      "es": "¿El sangrado irregular causado por un implante anticonceptivo impide rezar y ayunar?",
      "ur": "کیا مانع حمل امپلانٹ کی وجہ سے بے قاعدہ خون آنے سے نماز اور روزہ منع ہوجاتے ہیں؟"
    },
    "questionFull": {
      "ar": "السلام عليكم\nبحال تركيب شريحة منع الحمل الأصل فيها أنها تمنع الدورة الشهرية، لكن ببعض الحالات يصير في تغيّر بالهرمونات بسببها، مع أخذ حبوب تنظيم هرمونات يوميًّا للسيطرة على التبقيع. والأطباء كلهم بيحكوا إنه ممكن تكون دورة شهرية وممكن تكون تغيّر هرمونات، لأنه خصائص النزيف مختلفة جدًّا، أقرب للتنقيط وليس للدورة، ولا يوجد وقت محدد، النزيف عشوائي وعدد الأيام في كل مرة مختلف. الآن ما الأصح: الصلاة والصوم واعتبار أي نزيف استحاضة، أو الانقطاع عن العبادات واعتباره عذرًا شرعيًّا؟\nوإذا كان يُعتبر استحاضة والمرأة انقطعت عن الصلاة بظنّها أنه عذر شرعي، تأثم؟\nما الأصح بهذه الحالة، خاصة مع اقتراب شهر رمضان؟",
      "en": "Peace be upon you. A contraceptive implant normally prevents menstruation, but in some cases it causes hormonal changes. I take daily hormone-regulating pills to control spotting. All the doctors say the bleeding could be menstruation or a hormonal change; its characteristics are very different from my period, it is more like spotting, it has no fixed time, and its duration varies. Should I pray and fast, treating the bleeding as istiḥāḍah (non-menstrual bleeding), or stop these acts of worship and consider it a religious excuse? If it is istiḥāḍah and a woman has missed prayers believing she was excused, is she sinful? What is correct in this situation, especially with Ramadan approaching?"
    },
    "summary": {
      "ar": "تعتبر المرأة أيام عادتها حيضًا، وما سوى ذلك من النزيف العشوائي استحاضةً لا تمنع الصلاة ولا الصوم، مع بيان حكم قضاء العبادات.",
      "en": "The woman counts the days of her usual period as menstruation; other irregular bleeding is istiḥāḍah (non-menstrual bleeding) and does not prevent prayer or fasting. The answer also discusses making up missed worship.",
      "es": "La mujer sigue su hábito menstrual establecido; el resto del sangrado irregular es istiḥāḍah y no impide rezar ni ayunar. La respuesta aclara también el dictamen sobre recuperar los actos de adoración.",
      "ur": "عورت اپنی عادت کے ایام کو حیض شمار کرے، اور اس کے علاوہ بے قاعدہ خون استحاضہ ہے جو نماز اور روزے سے نہیں روکتا؛ ساتھ ہی چھوٹی ہوئی عبادات کی قضا کا حکم بھی بیان کیا گیا ہے۔"
    },
    "tags": [
      "استحاضة",
      "حيض",
      "شريحة منع الحمل",
      "صلاة",
      "صوم",
      "رمضان",
      "menstruation",
      "implant"
    ]
  },
  {
    slug: 'quran-from-phone',
    category: 'worship',
    isoDate: '2026-06-19',
    date: { ar: "يونيو ٢٠٢٦", en: "June 2026", es: "Junio de 2026", ur: "جون ۲۰۲۶ء" },
    question: {
      ar: "هل يجوز قراءة القرآن من الهاتف بدل المصحف الورقيّ؟",
      en: "Is it permissible to read the Qur’an from a phone instead of a printed muṣḥaf?",
      es: "¿Es lícito leer el Corán desde el teléfono en lugar de un ejemplar impreso (muṣḥaf)?",
      ur: "کیا مطبوع مصحف کی بجائے فون سے قرآن پڑھنا جائز ہے؟",
    },
    summary: {
      ar: "القراءة من تطبيقات الهاتف جائزةٌ ويُؤجَر عليها القارئ، وللمصحف الورقيّ فضلُ مسِّ الطهارة وجمعِ القلب.",
      en: "Reading from phone apps is permissible and rewarded; the printed muṣḥaf (copy of the Qur’an) keeps its own merit: it is touched in ritual purity and helps the heart focus.",
      es: "Leer desde aplicaciones del teléfono es lícito y recompensado; el muṣḥaf impreso conserva el mérito de tocarlo en estado de pureza ritual y de la concentración del corazón.",
      ur: "فون ایپ سے پڑھنا جائز ہے اور پڑھنے والے کو ثواب ملتا ہے؛ البتہ مطبوع مصحف کو یہ فضیلت حاصل رہتی ہے کہ اسے طہارت کے ساتھ چھوا جاتا ہے اور اس سے دل زیادہ یکسو رہتا ہے۔",
    },
    tags: ["قرآن", "هاتف", "مصحف", "تلاوة"],
  },
  {
    slug: 'children-love-prayer-west',
    category: 'family',
    isoDate: '2026-06-19',
    date: { ar: 'يونيو ٢٠٢٦', en: 'June 2026', es: 'Junio de 2026', ur: 'جون ۲۰۲۶ء' },
    question: {
      ar: 'كيف أُحبّب الصلاة إلى أبنائي وأنا أربّيهم في بيئة الغرب؟',
      en: 'How can I help my children love prayer while raising them in the West?',
      es: '¿Cómo hago que mis hijos amen la oración mientras los crío en Occidente?',
      ur: 'مغرب میں پرورش کرتے ہوئے بچوں کے دل میں نماز کی محبت کیسے ڈالوں؟',
    },
    summary: {
      ar: 'بالقدوة والرفق والتدرّج وربطِ الصلاة بالفرح لا بالعقاب، وجعلِ البيت بيئةً حاضنةً للعبادة.',
      en: 'Through example, gentleness, a step-by-step approach, linking prayer to joy rather than punishment, and making the home a place that nurtures worship.',
      es: 'Mediante el ejemplo, la suavidad, la habituación gradual y vinculando la oración con la alegría, no con el castigo, y haciendo del hogar un entorno que acoja la adoración.',
      ur: 'اچھے نمونے، نرمی اور تدریج سے، نماز کو سزا کے بجائے خوشی سے جوڑ کر، اور گھر کو ایسا ماحول بنا کر جس میں عبادت پروان چڑھے۔',
    },
    tags: ['تربية', 'أبناء', 'صلاة', 'الغرب'],
  },
  {
    slug: 'zakat-al-fitr-money',
    category: 'worship',
    isoDate: '2026-06-19',
    date: { ar: 'يونيو ٢٠٢٦', en: 'June 2026', es: 'Junio de 2026', ur: 'جون ۲۰۲۶ء' },
    question: {
      ar: 'هل يجوز إخراج زكاة الفطر نقدًا في بلاد الغرب؟',
      en: 'Is it permissible to give zakāt al-fiṭr as money in Western countries?',
      es: '¿Es lícito dar el zakāt al-fiṭr en dinero en los países occidentales?',
      ur: 'کیا مغربی ممالک میں زکاۃ الفطر نقد رقم میں دینا جائز ہے؟',
    },
    summary: {
      ar: 'المسألة من مواضع الخلاف المعتبر؛ والأصل إخراجها طعامًا، ويُرخَّص في النقد عند الحاجة والمصلحة كما هو الحال غالبًا في الغرب.',
      en: 'A recognized point of scholarly difference; the default is food, with money permitted where need and benefit call for it — often the case in the West.',
      es: 'Un punto reconocido de diferencia entre los sabios; la norma de base es darlo en alimento, y se permite el dinero cuando la necesidad y el beneficio lo requieren, como suele ocurrir en Occidente.',
      ur: 'یہ ایک معتبر اختلافی مسئلہ ہے؛ اصل یہ ہے کہ اسے کھانے کی صورت میں دیا جائے، اور ضرورت و مصلحت ہو تو نقد دینے کی رخصت ہے، جیسا کہ مغرب میں اکثر ہوتا ہے۔',
    },
    tags: ['زكاة الفطر', 'فقه', 'الغرب', 'نقد'],
  },
  {
    slug: 'widow-iddah-leaving-home',
    category: 'family',
    isoDate: '2026-06-22',
    date: { ar: "يونيو ٢٠٢٦", en: "June 2026", es: "Junio de 2026", ur: "جون ۲۰۲۶ء" },
    question: {
      ar: "ما حدود الخروج وممنوعات العدّة للمرأة المتوفّى عنها زوجها؟",
      en: "When may a widow leave the house during her ʿiddah, and what must she avoid?",
      es: "¿Cuáles son los límites de salir y las restricciones de la ʿidda para una viuda?",
      ur: "بیوہ عورت کے لیے عدت میں نکلنے کی حدود اور ممنوعات کیا ہیں؟",
    },
    questionFull: {
      ar: "السلام عليكم شيخ أحمد. أسأل عن ممنوعات وقت العدّة، فكلُّ شيخٍ — بحسب اجتهاده وعلمه — يقول نعم أو لا في أشياء مختلفة، حتى احترتُ. هل يجوز أن أبيت عند ابنتي، وهي على بُعد ساعتين إلا ربعًا من بيتي؟ وهل أسافر للعمرة مع شريف؟ وهل أزور المقبرة؟ ولو كنتُ عند ابنتي فخرجت هي وأولادها إلى مطعم، هل أذهب معهم؟ ولستُ أدري ما المسموح وغير المسموح على وجه التحديد، وهل لفقه المغتربين خصوصيةٌ في ذلك؟ جزاكم الله خيرًا، وإن كان ثَمّ ما يُفيدني في الباب فأرجو إضافته.",
      en: "Peace be upon you, Shaykh Ahmed. I am asking about what is prohibited during the ʿiddah. Every shaykh — according to his own reasoning and knowledge — says yes or no to different things, until I have become confused. May I spend the night at my daughter’s home, which is about an hour and forty-five minutes from my house? May I travel for ʿumrah with Sharif? May I visit the cemetery? And if I am at my daughter’s and she goes out with her children to a restaurant, may I go with them? I honestly do not know exactly what is permitted and what is not, and whether the fiqh of those living abroad has any particularity in this. May God reward you, and if there is anything else of benefit in this matter, please add it.",
      es: "La paz sea contigo, Shaykh Ahmed. Pregunto sobre lo que está prohibido durante la ʿidda. Cada shaykh —según su propio razonamiento y conocimiento— dice sí o no a cosas distintas, hasta el punto de que me he confundido. ¿Puedo pernoctar en casa de mi hija, que está a una hora y cuarenta y cinco minutos de mi casa? ¿Puedo viajar para la ʿumra con Sharif? ¿Puedo visitar el cementerio? Y si estoy en casa de mi hija y ella sale con sus hijos a un restaurante, ¿puedo ir con ellos? Sinceramente no sé exactamente qué está permitido y qué no, y si el fiqh de quienes viven en el extranjero tiene alguna particularidad en esto. Que Dios te recompense, y si hay algo más de beneficio en este asunto, por favor añádelo.",
      ur: "السلام علیکم شیخ احمد۔ میں عدت کے دوران ممنوع چیزوں کے بارے میں پوچھ رہی ہوں۔ ہر شیخ اپنے اجتہاد اور علم کے مطابق مختلف چیزوں میں ہاں یا نہ کہتا ہے، یہاں تک کہ میں پریشان ہوگئی ہوں۔ کیا میں اپنی بیٹی کے پاس رات گزار سکتی ہوں جو میرے گھر سے پونے دو گھنٹے کی دوری پر ہے؟ کیا میں شریف کے ساتھ عمرہ کے لیے سفر کر سکتی ہوں؟ کیا میں قبرستان جا سکتی ہوں؟ اور اگر میں اپنی بیٹی کے پاس ہوں اور وہ بچوں کے ساتھ ریستوران جائے تو کیا میں بھی جا سکتی ہوں؟ مجھے ٹھیک سے نہیں معلوم کہ کیا جائز ہے اور کیا نہیں، اور کیا بیرونِ ملک مقیم لوگوں کی فقہ میں اس بارے میں کوئی خصوصیت ہے؟ اللہ آپ کو جزائے خیر دے، اور اگر اس باب میں کوئی مفید بات ہو تو براہ کرم اضافہ فرمائیں۔",
    },
    summary: {
      ar: "العدّة وفاءٌ وسكينةٌ لا حبسٌ ولا تهمة؛ فيُمنع خروج الزينة والتبرّج، ويُباح الخروج نهارًا للحاجة وما يُؤنس القلب مع المبيت في البيت.",
      en: "The ʿiddah is fidelity and tranquility, not confinement or suspicion; going out adorned and on display is forbidden, while leaving by day for need and comfort is permitted, with the night spent at home.",
      es: "La ʿidda es fidelidad y serenidad, no encierro ni sospecha; se prohíbe salir con adorno y ostentación, y se permite salir de día para la necesidad y el consuelo, pernoctando en casa.",
      ur: "عدت وفاداری اور سکون ہے نہ کہ قید یا الزام؛ زیب و زینت کے ساتھ نکلنا ممنوع ہے، دن میں ضرورت اور دل کو اطمینان دینے والے کام کے لیے نکلنا جائز ہے جبکہ رات گھر میں گزارنی ہے۔",
    },
    tags: ['العدة', 'الإحداد', 'المتوفى عنها زوجها', 'مقاصد', 'الغرب', 'فقه الأسرة'],
  },
  {
    slug: 'contraceptive-implant-spotting',
    category: 'worship',
    isoDate: '2026-12-10',
    date: { ar: "ديسمبر ٢٠٢٦", en: "December 2026", es: "Diciembre de 2026", ur: "دسمبر ۲۰۲۶ء" },
    // Draft: hidden everywhere until Dr. Ahmed approves the answer word for word.
    draft: true,
    question: {
      ar: "هل النزيف غير المنتظم بعد تركيب شريحة منع الحمل حيضٌ يمنع الصلاة والصوم أم استحاضة؟",
      en: "Is irregular bleeding after a contraceptive implant menstruation that stops prayer and fasting, or istiḥāḍah?",
    },
    questionFull: {
      ar: "السلام عليكم. بحال تركيب شريحة منع الحمل، الأصل فيها أنها تمنع الدورة الشهرية، لكن ببعض الحالات يصير في تغيّر بالهرمونات بسببها، مع أخذ حبوب تنظيم هرمونات يوميًّا للسيطرة على التبقيع. والأطباء كلهم بحكوا إنه ممكن تكون دورة شهرية وممكن تكون تغيّر هرمونات، لأنه خصائص النزيف مختلفة جدًّا، أقرب للتنقيط وليس للدورة. ولا يوجد وقت محدد؛ النزيف عشوائي، وعدد الأيام في كل مرة مختلف. الآن ما الأصح: الصلاة والصوم واعتبار أي نزيف استحاضة، أو الانقطاع عن العبادات واعتباره عذرًا شرعيًّا؟ وإذا كان يُعتبر استحاضة والمرأة انقطعت عن الصلاة بظنّها أنه عذر شرعي، تأثم؟ ما الأصح بهذه الحالة، خاصة مع اقتراب شهر رمضان؟",
      en: "Peace be upon you. With a contraceptive implant, the norm is that it stops the monthly period, but in some cases it causes hormonal changes, along with taking hormone-regulating pills every day to control the spotting. All the doctors say it may be a period or it may be a hormonal change, because the bleeding is very different: closer to spotting than to a period. There is no set time; the bleeding is random, and the number of days differs each time. So what is more correct: to pray and fast and treat any bleeding as istiḥāḍah, or to stop acts of worship and treat it as a valid excuse? And if it counts as istiḥāḍah and the woman stopped praying thinking it was a valid excuse, is she sinful? What is more correct in this case, especially with Ramadan approaching?",
    },
    summary: {
      ar: "تحسب المرأة أيام عادتها من الشهر حيضًا، وما سواها من التبقيع والنزيف العشوائي استحاضةٌ تصلّي معها وتصوم.",
      en: "[To be written after the answer is approved]",
    },
    tags: ['الحيض', 'الاستحاضة', 'التبقيع', 'موانع الحمل', 'الطهارة', 'الصلاة', 'الصيام', 'رمضان'],
  },
];

export function getAllQA(): QAMeta[] {
  return published(qaMeta);
}

/** Published Q&A by slug (drafts resolve to undefined — see lib/publish.ts). */
export function getQAMeta(slug: string): QAMeta | undefined {
  return findPublished(qaMeta, slug);
}

export const qaCategoryLabels: Record<Loc, Record<QACategory, string>> = {
  ar: {
    worship: 'العبادات',
    family: 'الأسرة والتربية',
    transactions: 'المعاملات',
    creed: 'العقيدة',
    'west-nawazil': 'نوازل الغرب',
    general: 'عامّ',
  },
  en: {
    worship: 'Worship',
    family: 'Family & Parenting',
    transactions: 'Transactions',
    creed: 'Creed',
    'west-nawazil': 'New Issues in the West',
    general: 'General',
  },
  es: {
    worship: 'Adoración',
    family: 'Familia y crianza',
    transactions: 'Transacciones',
    creed: 'Credo',
    'west-nawazil': 'Cuestiones de Occidente',
    general: 'General',
  },
  ur: {
    worship: 'عبادات',
    family: 'خاندان اور تربیت',
    transactions: 'معاملات',
    creed: 'عقیدہ',
    'west-nawazil': 'مغرب کے نئے مسائل',
    general: 'عام',
  },
};
