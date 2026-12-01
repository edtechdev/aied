/**
 * feeds.ts - labels for the "feeds" block that lists the site's three RSS feeds on
 * the home and journal pages.
 *
 * Kept out of the per-page copy modules on purpose: `check-locale-modules.py`
 * requires every locale module to carry the same key set as its English sibling, so
 * adding a heading here to `home.en.ts` would fail the gate in thirty-two locales
 * until each one was edited. A small self-contained map with an English fallback
 * lets this block ship now and be translated later without breaking a build.
 *
 * The three names are the site's own: articles, the weekly update, the podcast.
 */
export interface FeedStrings {
  /** Heading over the list. */
  heading: string;
  /** The feed of every new knowledge-base page. */
  articles: string;
  /** The weekly newsletter feed. */
  newsletter: string;
  /** The podcast feed. */
  podcast: string;
  /**
   * How to follow the feeds, as HTML (it carries the feed-to-email link). Kept in
   * this map rather than in each locale's home copy so it can ship untranslated and
   * fall back to English without failing the locale-module key-set gate.
   */
  followHtml: string;
}

const en: FeedStrings = {
  heading: 'Follow the knowledge base',
  articles: 'New articles and pages',
  newsletter: 'AIEd Research Weekly Update',
  podcast: 'AIEd Audio podcast',
  followHtml:
    'Follow any of these feeds in an RSS reader, in a podcast app for the audio, or by email with <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
};

const LABELS: Record<string, Partial<FeedStrings>> = {
  en,
  es: {
    heading: 'Sigue la base de conocimiento',
    articles: 'Artículos y páginas nuevas',
    newsletter: 'Actualización semanal de investigación en IA educativa',
    podcast: 'Pódcast AIEd Audio',
    followHtml: 'Sigue cualquiera de estos canales en un lector de RSS, en una app de pódcast para el audio, o por correo electrónico con <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  fr: {
    heading: 'Suivre la base de connaissances',
    articles: 'Nouveaux articles et pages',
    newsletter: 'Mise à jour hebdomadaire de la recherche en IA éducative',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Suivez l\'un de ces flux dans un lecteur RSS, dans une application de podcast pour l\'audio, ou par e-mail avec <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  zh: {
    heading: '关注知识库',
    articles: '新文章与新页面',
    newsletter: 'AI 教育研究每周更新',
    podcast: 'AIEd Audio 播客',
    followHtml: '你可以在 RSS 阅读器中订阅这些源，在播客应用中收听音频，也可以通过 <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a> 用电子邮件接收。',
  },
  de: {
    heading: 'Der Wissensbasis folgen',
    articles: 'Neue Artikel und Seiten',
    newsletter: 'Wöchentliches Update zur KI-Bildungsforschung',
    podcast: 'AIEd Audio Podcast',
    followHtml: 'Abonnieren Sie einen dieser Feeds in einem RSS-Reader, hören Sie das Audio in einer Podcast-App, oder lassen Sie sich alles per E-Mail mit <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a> zustellen.',
  },
  ja: {
    heading: 'ナレッジベースをフォロー',
    articles: '新しい記事とページ',
    newsletter: 'AI教育研究 週次アップデート',
    podcast: 'AIEd Audio ポッドキャスト',
    followHtml: 'これらのフィードは、RSSリーダーでも、音声はポッドキャストアプリでも、メールは<a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>でもフォローできます。',
  },
  ko: {
    heading: '지식 기반 팔로우',
    articles: '새 기사와 페이지',
    newsletter: 'AI 교육 연구 주간 업데이트',
    podcast: 'AIEd Audio 팟캐스트',
    followHtml: '이 피드 중 아무거나 RSS 리더에서, 오디오는 팟캐스트 앱에서, 이메일은 <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>로 팔로우할 수 있습니다.',
  },
  pt: {
    heading: 'Acompanhe a base de conhecimento',
    articles: 'Novos artigos e páginas',
    newsletter: 'Atualização semanal de pesquisa em IA na educação',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Siga qualquer um destes feeds num leitor de RSS, numa aplicação de podcasts para o áudio, ou por e-mail com <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  ar: {
    heading: 'تابع قاعدة المعرفة',
    articles: 'مقالات وصفحات جديدة',
    newsletter: 'تحديث أبحاث الذكاء الاصطناعي في التعليم الأسبوعي',
    podcast: 'بودكاست AIEd Audio',
    followHtml: 'تابع أيًّا من هذه التغذيات في قارئ RSS، أو في تطبيق بودكاست للصوت، أو عبر البريد الإلكتروني باستخدام <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  he: {
    heading: 'מעקב אחר בסיס הידע',
    articles: 'מאמרים ועמודים חדשים',
    newsletter: 'עדכון שבועי של מחקר בינה מלאכותית בחינוך',
    podcast: 'פודקאסט AIEd Audio',
    followHtml: 'אפשר לעקוב אחר כל אחד מהפידים האלה בקורא RSS, באפליקציית פודקאסטים לאודיו, או בדואר האלקטרוני עם <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  hi: {
    heading: 'ज्ञानकोश का अनुसरण करें',
    articles: 'नए लेख और पृष्ठ',
    newsletter: 'एआई शिक्षा अनुसंधान साप्ताहिक अद्यतन',
    podcast: 'AIEd Audio पॉडकास्ट',
    followHtml: 'इनमें से किसी भी फ़ीड का RSS रीडर में, ऑडियो के लिए पॉडकास्ट ऐप में, या <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a> के ज़रिए ईमेल से अनुसरण करें।',
  },
  ru: {
    heading: 'Следить за базой знаний',
    articles: 'Новые статьи и страницы',
    newsletter: 'Еженедельное обновление исследований ИИ в образовании',
    podcast: 'Подкаст AIEd Audio',
    followHtml: 'Следите за любым из этих каналов в RSS-читалке, в приложении для подкастов, если вам нужен звук, или по электронной почте через <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  uk: {
    heading: 'Стежити за базою знань',
    articles: 'Нові статті та сторінки',
    newsletter: 'Щотижневе оновлення досліджень ШІ в освіті',
    podcast: 'Подкаст AIEd Audio',
    followHtml: 'Стежте за будь-якою з цих стрічок у програмі для читання RSS, у застосунку для подкастів, щоб слухати аудіо, або електронною поштою через <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  it: {
    heading: 'Segui la base di conoscenza',
    articles: 'Nuovi articoli e pagine',
    newsletter: 'Aggiornamento settimanale sulla ricerca in IA educativa',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Segui uno qualsiasi di questi feed in un lettore RSS, in un’app di podcast per l’audio, o via email con <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  bn: {
    heading: 'জ্ঞানভিত্তিক সাইট অনুসরণ করুন',
    articles: 'নতুন নিবন্ধ ও পৃষ্ঠা',
    newsletter: 'এআই শিক্ষা গবেষণা সাপ্তাহিক হালনাগাদ',
    podcast: 'AIEd Audio পডকাস্ট',
    followHtml: 'এই ফিডগুলোর যেকোনোটি একটি RSS রিডারে, অডিওর জন্য একটি পডকাস্ট অ্যাপে, অথবা <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a> দিয়ে ইমেইলে অনুসরণ করুন।',
  },
  ur: {
    heading: 'علمی مرکز کی پیروی کریں',
    articles: 'نئے مضامین اور صفحات',
    newsletter: 'اے آئی تعلیم تحقیق ہفتہ وار اپ ڈیٹ',
    podcast: 'AIEd Audio پوڈکاسٹ',
    followHtml: 'اِن میں سے کوئی بھی فیڈ RSS ریڈر میں، آڈیو کے لیے پوڈکاسٹ ایپ میں، یا ای میل کے ذریعے <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a> کے ساتھ فالو کریں۔',
  },
  id: {
    heading: 'Ikuti basis pengetahuan',
    articles: 'Artikel dan halaman baru',
    newsletter: 'Pembaruan riset AI dalam pendidikan mingguan',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Ikuti salah satu feed ini di pembaca RSS, di aplikasi podcast untuk audio, atau lewat email dengan <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  vi: {
    heading: 'Theo dõi cơ sở tri thức',
    articles: 'Bài viết và trang mới',
    newsletter: 'Cập nhật nghiên cứu AI trong giáo dục hằng tuần',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Theo dõi bất kỳ nguồn cấp nào trong số này bằng trình đọc RSS, bằng ứng dụng podcast để nghe âm thanh, hoặc qua email với <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  nl: {
    heading: 'Volg de kennisbank',
    articles: 'Nieuwe artikelen en pagina’s',
    newsletter: 'Wekelijkse update over AI-onderzoek in het onderwijs',
    podcast: 'AIEd Audio-podcast',
    followHtml: 'Volg een van deze feeds in een RSS-lezer, in een podcastapp voor de audio, of per e-mail met <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  sv: {
    heading: 'Följ kunskapsbasen',
    articles: 'Nya artiklar och sidor',
    newsletter: 'Veckovis uppdatering om AI-forskning i utbildning',
    podcast: 'AIEd Audio-podden',
    followHtml: 'Följ något av dessa flöden i en RSS-läsare, i en poddapp för ljudet, eller via e-post med <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  da: {
    heading: 'Følg vidensbasen',
    articles: 'Nye artikler og sider',
    newsletter: 'Ugentlig opdatering om AI-forskning i uddannelse',
    podcast: 'AIEd Audio-podcast',
    followHtml: 'Følg en af disse feeds i en RSS-læser, i en podcast-app til lyden, eller via e-mail med <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  fi: {
    heading: 'Seuraa tietopohjaa',
    articles: 'Uudet artikkelit ja sivut',
    newsletter: 'Viikoittainen katsaus tekoälytutkimukseen koulutuksessa',
    podcast: 'AIEd Audio -podcast',
    followHtml: 'Seuraa mitä tahansa näistä syötteistä RSS-lukijassa, podcast-sovelluksessa äänen kuunteluun tai sähköpostitse <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>-palvelun kautta.',
  },
  no: {
    heading: 'Følg kunnskapsbasen',
    articles: 'Nye artikler og sider',
    newsletter: 'Ukentlig oppdatering om AI-forskning i utdanning',
    podcast: 'AIEd Audio-podkast',
    followHtml: 'Følg en av disse strømmene i en RSS-leser, i en podkastapp for lyden, eller på e-post med <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  ro: {
    heading: 'Urmărește baza de cunoștințe',
    articles: 'Articole și pagini noi',
    newsletter: 'Actualizare săptămânală despre cercetarea IA în educație',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Urmărește oricare dintre aceste fluxuri într-un cititor RSS, într-o aplicație de podcast pentru audio sau prin e-mail cu <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  hu: {
    heading: 'Kövesd a tudásbázist',
    articles: 'Új cikkek és oldalak',
    newsletter: 'Heti frissítés az oktatási AI-kutatásról',
    podcast: 'AIEd Audio podcast',
    followHtml: 'Kövesd bármelyik hírcsatornát RSS-olvasóban, a hanganyaghoz podcastalkalmazásban, vagy e-mailben a <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a> segítségével.',
  },
  cs: {
    heading: 'Sledujte znalostní bázi',
    articles: 'Nové články a stránky',
    newsletter: 'Týdenní přehled výzkumu AI ve vzdělávání',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Sledujte kterýkoli z těchto kanálů v RSS čtečce, audio v podcastové aplikaci, nebo e-mailem přes <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  bg: {
    heading: 'Следете базата от знания',
    articles: 'Нови статии и страници',
    newsletter: 'Седмична актуализация за изследванията на ИИ в образованието',
    podcast: 'Подкаст AIEd Audio',
    followHtml: 'Следете някоя от тези RSS емисии в четец за емисии, в приложение за подкасти за аудиото, или по имейл с <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  sk: {
    heading: 'Sledujte znalostnú bázu',
    articles: 'Nové články a stránky',
    newsletter: 'Týždenný prehľad výskumu AI vo vzdelávaní',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Sledujte ktorýkoľvek z týchto kanálov v RSS čítačke, v podcastovej aplikácii pre audio alebo e-mailom cez <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  hr: {
    heading: 'Pratite bazu znanja',
    articles: 'Novi članci i stranice',
    newsletter: 'Tjedni pregled istraživanja AI u obrazovanju',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Pratite bilo koji od ovih feedova u čitaču RSS-a, u podcast aplikaciji za audio ili e-poštom uz <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  el: {
    heading: 'Ακολουθήστε τη βάση γνώσης',
    articles: 'Νέα άρθρα και σελίδες',
    newsletter: 'Εβδομαδιαία ενημέρωση για την έρευνα AI στην εκπαίδευση',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Ακολουθήστε οποιαδήποτε από αυτές τις ροές σε ένα πρόγραμμα ανάγνωσης RSS, σε μια εφαρμογή podcast για τον ήχο, ή μέσω email με το <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  pl: {
    heading: 'Śledź bazę wiedzy',
    articles: 'Nowe artykuły i strony',
    newsletter: 'Tygodniowy przegląd badań nad AI w edukacji',
    podcast: 'Podcast AIEd Audio',
    followHtml: 'Śledź dowolny z tych kanałów w czytniku RSS, w aplikacji do podcastów, aby posłuchać audio, lub przez e-mail za pomocą <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  sw: {
    heading: 'Fuatilia hifadhi ya maarifa',
    articles: 'Makala na kurasa mpya',
    newsletter: 'Taarifa ya kila wiki kuhusu utafiti wa AI katika elimu',
    podcast: 'Podkasti ya AIEd Audio',
    followHtml: 'Fuatilia mlisho wowote kati ya milisho hii katika msomaji wa RSS, katika programu ya podikasti kwa sauti, au kwa barua pepe ukitumia <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  tr: {
    heading: 'Bilgi tabanını takip edin',
    articles: 'Yeni makaleler ve sayfalar',
    newsletter: 'Eğitimde yapay zekâ araştırmaları haftalık güncellemesi',
    podcast: 'AIEd Audio podcast',
    followHtml: 'Bu beslemelerden herhangi birini bir RSS okuyucuda, ses için bir podcast uygulamasında ya da e-postayla <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a> üzerinden takip edin.',
  },
  fa: {
    heading: 'پایگاه دانش را دنبال کنید',
    articles: 'مقاله‌ها و صفحه‌های تازه',
    newsletter: 'به‌روزرسانی هفتگی پژوهش‌های هوش مصنوعی در آموزش',
    podcast: 'پادکست AIEd Audio',
    followHtml: 'هر یک از این خوراک‌ها را در یک خوانندهٔ RSS، برای صدا در یک برنامهٔ پادکست، یا با ایمیل از طریق <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a> دنبال کنید.',
  },
  sr: {
    heading: 'Пратите базу знања',
    articles: 'Нови чланци и странице',
    newsletter: 'Недељно ажурирање истраживања о AI у образовању',
    podcast: 'AIEd Audio подкаст',
    followHtml: 'Пратите било који од ових извора у RSS читачу, у апликацији за подкасте за звук или имејлом преко <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
  th: {
    heading: 'ติดตามฐานความรู้',
    articles: 'บทความและหน้าใหม่',
    newsletter: 'จดหมายข่าว AIEd Research Weekly Update',
    podcast: 'พอดแคสต์ AIEd Audio',
    followHtml: 'ติดตามฟีดเหล่านี้ได้ในโปรแกรมอ่าน RSS ในแอปพอดแคสต์สำหรับฟังเสียง หรือรับทางอีเมลด้วย <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>',
  },
  tl: {
    heading: 'Sundan ang base ng kaalaman',
    articles: 'Mga bagong artikulo at pahina',
    newsletter: 'Newsletter na AIEd Research Weekly Update',
    podcast: 'Podcast na AIEd Audio',
    followHtml: 'Sundan ang alinman sa mga feed na ito sa isang RSS reader, sa isang podcast app para sa audio, o sa pamamagitan ng email gamit ang <a href="https://blogtrottr.com/" rel="noopener">Blogtrottr</a>.',
  },
};

/** Labels for `locale`, falling back to English for anything not yet translated. */
export function feedStrings(locale: string): FeedStrings {
  return { ...en, ...(LABELS[locale] ?? {}) };
}
