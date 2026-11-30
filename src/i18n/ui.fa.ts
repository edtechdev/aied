/**
 * Interface strings (chrome) per locale: the header's more menu, the language
 * switcher and the notice shown on a translated page. Docs-site generators ship
 * translated UI packs for their own chrome; this is the equivalent for the pages
 * translated here.
 */
export interface UiStrings {
  /** Accessible name of the overflow ("more") button in the header. */
  more: string;
  /** Label of the tools and resources entry in the overflow menu. */
  toolsLink: string;
  /** Label of the journal entry in the overflow menu. */
  journalLink: string;
  newsletterLink: string;
  audioLink: string;
  /** Label of the FAQ entry in the overflow menu. */
  faqLink: string;
  /** Label and accessible name of the language switcher button. */
  language: string;
  /** Heading inside the switcher popover. */
  chooseLanguage: string;
  /** Suffix shown for a locale that has no translation of the current page. */
  notTranslated: string;
  /** Tooltip on the entry that is not translated. */
  notTranslatedHint: string;
  /** HTML notice shown at the top of a translated page. */
  translationNoticeHtml: string;
  /** Link text that points back at the English page a translation came from. */
  originalPageLabel: string;
  /**
   * Site chrome: everything around the page content — sidebar section names, header
   * labels, the table of contents heading, the statistics labels, the previous/next
   * navigation, the source buttons and the footer. English by default; a locale that
   * translates these strings renders a fully localized shell.
   */
  chrome: {
    siteName: string;
    /** Header brand text: the site name with the AIEd acronym, localized. */
    siteBrand: string;
    /** Prefix for a resource page's verification date. */
    lastVerified: string;
    home: string;
    concepts: string;
    articles: string;
    frequentlyAskedQuestions: string;
    faqs: string;
    resources: string;
    starred: string;
    starredCount: string;
    starredNone: string;
    rss: string;
    search: string;
    searchPlaceholder: string;
    chatWithAi: string;
    useWithAi: string;
    themeToggle: string;
    toggleNavigation: string;
    closeNavigation: string;
    conceptNavigation: string;
    collapseSidebar: string;
    expandSidebar: string;
    sidebarSections: string;
    knowledgeBaseTools: string;
    onThisPage: string;
    recentActivity: string;
    previous: string;
    next: string;
    pageNavigation: string;
    starThisPage: string;
    metadata: string;
    noFaqsYet: string;
    source: string;
    edit: string;
    history: string;
    embed: string;
    embedThisPage: string;
    embedDesc: string;
    embedCode: string;
    copyCode: string;
    /** Transient copy-button feedback, after a successful / failed clipboard write. */
    copied: string;
    copyFailed: string;
    close: string;
    chat: string;
    install: string;
    installHint: string;
    dismissInstall: string;
    recentlyAddedPages: string;
    recentlyUpdatedConcepts: string;
    viewAllPages: string;
    /** Optional: locales without this string use the localized "Concepts" label and arrow. */
    viewAllConcepts?: string;
    statsArticles: string;
    statsConcepts: string;
    statsFaqs: string;
    statsResources: string;
    statsLastUpdated: string;
    statsAria: string;
    countConcepts: string;
    countFaqs: string;
    umbrellaConcept: string;
    disclaimer: string;
    metadataLabels: Record<string, string>;
    /** Labels of the resource page's metadata block (Open / Made by / Type / ...). */
    resourceLabels: {
      /** Visit-link text; `{title}` is replaced with the resource title. */
      open: string;
      madeBy: string;
      sourceCode: string;
      /** Link text of the "source code available" link. */
      sourceCodeAvailable: string;
      type: string;
      license: string;
      linkChecked: string;
    };
    /**
     * Name of the public-domain dedication, shown beside the CC0 mark in the
     * footer (the mark is an inline SVG and carries no text of its own). The
     * visible label is the link's accessible name, so it replaces the fixed
     * English alt text the footer's raster badge used to carry.
     */
    publicDomainLabel: string;
    /** Footer sentences with links; {licenseUrl}, {licenseName}, {issuesUrl}, {contactUrl}, {editorName} are substituted at render. */
    footerLicenseHtml: string;
    footerIssuesHtml: string;
  };
}

const fa: UiStrings = {
  more: 'بیشتر',
  toolsLink: 'ابزارها و منابع',
  journalLink: 'ژورنال',
  newsletterLink: 'خبرنامه',
  audioLink: 'پادکست',
  faqLink: 'پرسش‌های متداول',
  language: 'زبان',
  chooseLanguage: 'انتخاب زبان',
  notTranslated: 'فقط به انگلیسی',
  notTranslatedHint:
    'این صفحه هنوز ترجمه نشده است، بنابراین پیوند صفحهٔ اصلی همان زبان را باز می‌کند.',
  translationNoticeHtml: '',
  originalPageLabel: 'این صفحه را به انگلیسی بخوانید',
  chrome: {
    siteName: 'پایگاه دانش هوش مصنوعی در آموزش',
    siteBrand: 'پایگاه دانش AIEd',
    lastVerified: 'آخرین بررسی',
    home: 'خانه',
    concepts: 'مفاهیم',
    articles: 'مقاله‌ها',
    frequentlyAskedQuestions: 'پرسش‌های متداول',
    faqs: 'پرسش‌های متداول',
    resources: 'منابع',
    starred: 'نشان‌شده‌ها',
    starredCount: '{count} مورد نشان‌شده',
    starredNone: 'هیچ',
    rss: 'RSS',
    search: 'جست‌وجو',
    searchPlaceholder: 'جست‌وجو در مقاله‌ها، مفاهیم و پرسش‌های متداول...',
    chatWithAi: 'گفت‌وگو با AI',
    useWithAi: 'استفاده با AI',
    themeToggle: 'تغییر حالت روشن/تیره',
    toggleNavigation: 'نمایش یا پنهان‌کردن ناوبری',
    closeNavigation: 'بستن ناوبری',
    conceptNavigation: 'ناوبری مفاهیم',
    collapseSidebar: 'جمع‌کردن نوار کناری',
    expandSidebar: 'بازکردن نوار کناری',
    sidebarSections: 'بخش‌های نوار کناری',
    knowledgeBaseTools: 'ابزارهای پایگاه دانش',
    onThisPage: 'در این صفحه',
    recentActivity: 'فعالیت اخیر',
    previous: 'قبلی',
    next: 'بعدی',
    pageNavigation: 'ناوبری صفحه',
    starThisPage: 'نشان‌کردن این صفحه',
    metadata: 'فراداده',
    noFaqsYet: 'هنوز پرسش متداولی وجود ندارد.',
    source: 'منبع',
    edit: 'ویرایش',
    history: 'تاریخچه',
    embed: 'جاسازی',
    embedThisPage: 'جاسازی این صفحه',
    embedDesc: 'کد زیر را کپی کنید تا این صفحه را در یک سامانهٔ مدیریت یادگیری یا وبگاه دیگری جاسازی کنید. نسخهٔ جاسازی‌شده فقط محتوای صفحه را نشان می‌دهد — سرصفحه، ناوبری و پانویس سایت را پنهان می‌کند.',
    embedCode: 'کد جاسازی',
    copyCode: 'کپی کد',
    copied: 'کپی شد!',
    copyFailed: 'کپی ناموفق بود',
    close: 'بستن',
    chat: 'گفت‌وگو',
    install: 'نصب',
    installHint: 'برای دسترسی آفلاین، آن را به صفحهٔ اصلی دستگاه خود بیفزایید.',
    dismissInstall: 'بستن پیشنهاد نصب',
    recentlyAddedPages: 'صفحه‌های تازه‌افزوده',
    recentlyUpdatedConcepts: 'مفاهیم به‌روزشدهٔ اخیر',
    viewAllPages: 'مشاهدهٔ همهٔ صفحه‌ها ←',
    viewAllConcepts: 'مشاهدهٔ همهٔ مفاهیم ←',
    statsArticles: 'مقاله',
    statsConcepts: 'مفهوم',
    statsFaqs: 'پرسش متداول',
    statsResources: 'منبع',
    statsLastUpdated: 'آخرین به‌روزرسانی',
    statsAria: 'آنچه پایگاه دانش دربر دارد',
    countConcepts: '{count} مفهوم',
    countFaqs: '{count} پرسش متداول',
    umbrellaConcept: 'هوش مصنوعی در آموزش',
    disclaimer: 'سلب مسئولیت: خروجی تولیدشده با هوش مصنوعی ممکن است نادرست یا آمیخته با خطا باشد.',
    metadataLabels: {
      type: 'نوع',
      page_kind: 'نوع صفحه',
      research_method: 'طرح پژوهش',
      discipline: 'رشته',
      level: 'سطح',
      audience: 'مخاطب هدف',
      confidence: 'میزان اطمینان',
      resource_type: 'نوع منبع',
      access: 'دسترسی',
      license: 'مجوز',
      created: 'تاریخ ایجاد',
      updated: 'تاریخ به‌روزرسانی',
      sources: 'منابع',
      connected_faqs: 'پرسش‌های متداول مرتبط',
      connected_resources: 'منابع مرتبط',
    },
    resourceLabels: {
      open: 'بازکردن {title}',
      madeBy: 'ساختهٔ',
      sourceCode: 'کد منبع',
      sourceCodeAvailable: 'موجود',
      type: 'نوع',
      license: 'مجوز',
      linkChecked: 'آخرین بررسی پیوند',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'مالکیت عمومی',
    footerLicenseHtml:
      'این وبگاه با یک <strong>عامل هوش مصنوعی</strong> تولید شده و تحت مجوز <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a> به مالکیت عمومی اهدا شده است. هیچ حقی محفوظ نیست.',
    footerIssuesHtml:
      'مشکلی در محتوا یافته‌اید؟<br>\n          لطفاً آن را <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">در GitHub گزارش کنید</a>، یا با توسعه‌دهندهٔ سایت، <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a>، تماس بگیرید.',
  },
};

export default fa;
