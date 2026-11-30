/**
 * Copy for the concept index page (`/aied/concepts/`). The concepts themselves
 * come from src/data/conceptIndex.ts, and the strand headings and blurbs are
 * generated from concepts.registry.yaml, so none of that list is repeated here.
 */
export interface ConceptsStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** What this page is and what a concept page holds. May contain inline HTML. */
  introHtml: string;
  /** Other ways into the knowledge base, and the offline editions. */
  browseHtml: string;
  /** Count line above the sections. `{count}` and `{strands}` are substituted. */
  countTemplate: string;
  /**
   * The one-sentence description under each section heading, keyed by the
   * section's English heading as it appears in src/data/conceptIndex.ts.
   * Sections with no blurb are omitted.
   */
  strandBlurbs: Record<string, string>;
  /** Shown when the registry yields no concepts. */
  empty: string;
}

const fa: ConceptsStrings = {
  title: 'مفاهیم',
  h1: 'مفاهیم',
  introHtml:
    'همهٔ صفحه‌های مفهوم این سایت، در همان بخش‌هایی که در نوار کناری دیده می‌شوند. هر صفحه می‌گوید یک ایده در هوش مصنوعی و آموزش چه معنایی دارد، پژوهش دربارهٔ آن چه یافته است، و بر کدام پژوهش‌ها تکیه دارد. <a href="/aied/concepts/ai-education/">هوش مصنوعی در آموزش</a> چتری است که آن‌ها را به هم پیوند می‌دهد.',
  browseHtml:
    'صفحه‌های مفهوم به‌صورت <a href="/aied/aied.epub">EPUB</a> یا <a href="/aied/aied.pdf">PDF</a> نیز برای خواندن آفلاین در دسترس‌اند. اگر می‌خواهید از یک پرسش، یک مقاله، یک ابزار، جست‌وجو یا دستیار خودتان آغاز کنید، به <a href="/aied/faq">پرسش‌های متداول</a>، <a href="/aied/journal">ژورنال</a>، <a href="/aied/resources">منابع</a>، <a href="/aied/search">جست‌وجو</a> یا <a href="/aied/ai">صفحهٔ هوش مصنوعی</a> نگاه کنید.',
  countTemplate: '{count} صفحهٔ مفهوم، دسته‌بندی‌شده در {strands} بخش.',
  strandBlurbs: {
    'Foundations of AI in education':
      'نمای چتری خود حوزه: اینکه هوش مصنوعی در آموزش چیست، چگونه تکامل یافته، و کدام مضامین فراگیر (سواد هوش مصنوعی، همکاری انسان و هوش مصنوعی، عاملیت) هر رشتهٔ دیگر را شکل می‌دهند.',
    'Learning and instruction':
      'اینکه هوش مصنوعی چگونه از آموزش و یادگیری پشتیبانی می‌کند، از راه آموزش‌شناسی‌ها، نظریه‌های یادگیری و فرایندهای یادگیرنده‌محوری که هوش مصنوعی در آن‌ها عمل می‌کند.',
    'Technologies and techniques':
      'لایهٔ فنی: مدل‌ها و روش‌های هوش مصنوعی که فناوری آموزشی را نیرو می‌بخشند، و سامانه‌های مدل‌سازی یادگیرنده و آموزش هوشمند که بر آن‌ها ساخته شده‌اند.',
    'AI in the disciplines':
      'اینکه هوش مصنوعی چگونه در رشته‌های دانشگاهی و سطوح آموزشی به کار می‌رود: گسترهٔ پوشش موضوعی این حوزه.',
    'Assessment and measurement':
      'اینکه هوش مصنوعی هم یادگیرندگان را ارزیابی می‌کند و هم شیوهٔ ارزشیابی ما از سامانه‌های هوش مصنوعی و اثر آن‌ها را دگرگون می‌سازد.',
    'Equity, ethics, and responsible use':
      'برابری، دسترسی و مسئولیت‌پذیری در هوش مصنوعی در آموزش جایگاهی محوری دارند.',
  },
  empty: 'هنوز صفحهٔ مفهومی وجود ندارد.',
};

export default fa;
