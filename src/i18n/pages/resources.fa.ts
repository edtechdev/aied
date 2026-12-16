/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
export interface ResourcesStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraphs, in order. May contain inline HTML. */
  introHtml: string[];
  /** Shown when the collection is empty. */
  empty: string;
  /** Group heading per `resource_type` slug. */
  groupLabels: Record<string, string>;
  /** Labels for the searchable, sortable resource list. */
  listUi: {
    search: string;
    all: string;
    cost: string;
    free: string;
    freeAccount: string;
    freemium: string;
    openness: string;
    open: string;
    notOpen: string;
    openSource: string;
    openLicensed: string;
    sort: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const fa: ResourcesStrings = {
  title: 'منابع',
  h1: 'ابزارها و منابع رایگان',
  introHtml: [
    'مجموعه‌ای گزیده از ابزارها، مجموعه‌ها، ابزارهای سنجش و قالب‌های رایگان برای هوش مصنوعی در آموزش: چیزهایی که می‌توانید همین امروز به کار ببرید، نه پژوهش‌هایی که نخست باید بخوانید. بیشتر آن‌ها را مدرسان، طراحان آموزشی، کتابداران و پژوهشگران ساخته‌اند و بسیاری با کمک هوش مصنوعی و به دست کسانی ساخته شده‌اند که توسعه‌دهندهٔ حرفه‌ای نیستند.',
    'همهٔ آنچه اینجا هست تعاملی نیست. در کنار ابزارهای مرورگر و آموزشگرهای هوش مصنوعی، کتابخانه‌هایی از پرسمان‌های آماده، مجموعه‌هایی از فعالیت‌های کلاسی، اسناد توجیهی و سیاستی، ابزارهای ارزیابی و قالب‌های پروندهٔ باز نیز وجود دارد. هر مدخل به صفحه‌ای دربارهٔ آن ابزار پیوند می‌دهد: سازندهٔ آن، گونهٔ آن، باز بودن یا نبودن کد منبع، هزینهٔ آن، و زمان آخرین بررسی پیوند آن.',
    'هر مدخل به سایتی بیرونی پیوند می‌دهد که این پایگاه دانش بر آن نظارتی ندارد، و پیوندها به‌طور دوره‌ای بررسی می‌شوند؛ هر صفحه تاریخ آخرین تأیید پیوند خود را نشان می‌دهد. اگر ابزاری جابه‌جا شده، بسته شده یا در اینجا نیست و باید باشد، <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">یک مورد را در مخزن باز کنید</a>.',
  ],
  empty: 'هنوز منبعی وجود ندارد.',
  groupLabels: {
    application: 'برنامه‌ها',
    'ai tutor': 'آموزشگرهای هوش مصنوعی',
    'custom app builder': 'سازندگان برنامه و مواد آموزشی هوش مصنوعی (با RAG)',
    'agent skill': 'مهارت‌های عامل',
    'developer tool': 'ابزارهای توسعه و سرور',
    'prompt or gem library': 'کتابخانه‌های پرسمان',
    'collection of tools': 'مجموعه‌های ابزار',
    'app gallery': 'گالری‌های برنامه‌های کلاسی',
    'collection of activities': 'مجموعه‌های فعالیت',
    'assessment instrument': 'ابزارهای ارزشیابی و بازخورد',
    'open format or specification': 'قالب‌ها و مشخصات باز',
    'research collection': 'پژوهش و شواهد',
    'ebook or guide': 'کتاب‌های الکترونیکی و راهنماها',
    'case study collection': 'مجموعه‌های مطالعهٔ موردی',
    'dataset or benchmark': 'مجموعه‌داده‌ها و معیارهای سنجش',
  },
  listUi: {
    search: 'جستجوی منابع',
    all: 'همه',
    cost: 'هزینه',
    free: 'رایگان',
    freeAccount: 'رایگان با حساب',
    freemium: 'رایگان محدود',
    openness: 'بازبودن',
    open: 'متن‌باز یا دارای مجوز باز',
    notOpen: 'باز نیست',
    openSource: 'متن‌باز',
    openLicensed: 'مجوز باز',

    sort: 'مرتب‌سازی بر اساس',
    sortName: 'نام (A–Z)',
    sortUpdated: 'اخیراً به‌روزرسانی‌شده',
    showing: 'نمایش {shown} از {total}',
    noResults: 'هیچ منبعی یافت نشد.',
    clear: 'پاک‌کردن فیلترها',
  },
};

export default fa;
