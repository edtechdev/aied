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

const sr: UiStrings = {
  more: 'Више',
  toolsLink: 'Алатке и ресурси',
  journalLink: 'Дневник',
  newsletterLink: 'Билтен',
  audioLink: 'Подкаст',
  faqLink: 'FAQ',
  language: 'Језик',
  chooseLanguage: 'Изаберите језик',
  notTranslated: 'Само на енглеском',
  notTranslatedHint:
    'Ова страница још није преведена, па веза отвара почетну страницу тог језика.',
  translationNoticeHtml: '',
  originalPageLabel: 'Прочитајте ову страницу на енглеском',
  chrome: {
    siteName: 'База знања о вештачкој интелигенцији у образовању',
    siteBrand: 'AIEd база знања',
    lastVerified: 'последњи пут проверено',
    home: 'Почетна',
    concepts: 'Појмови',
    articles: 'Чланци',
    frequentlyAskedQuestions: 'Често постављана питања',
    faqs: 'FAQ',
    resources: 'Ресурси',
    starred: 'Обележено',
    starredCount: '{count} обележених',
    starredNone: 'Ништа',
    rss: 'RSS',
    search: 'Претрага',
    searchPlaceholder: 'Претражите чланке, појмове и FAQ...',
    chatWithAi: 'Разговор с AI',
    useWithAi: 'Користите с AI',
    themeToggle: 'Пребаците светли или тамни режим',
    toggleNavigation: 'Прикажите или сакријте навигацију',
    closeNavigation: 'Затворите навигацију',
    conceptNavigation: 'Навигација по појмовима',
    collapseSidebar: 'Скупите бочну траку',
    expandSidebar: 'Проширите бочну траку',
    sidebarSections: 'Одељци бочне траке',
    knowledgeBaseTools: 'Алатке базе знања',
    onThisPage: 'На овој страници',
    recentActivity: 'Недавне измене',
    previous: 'Претходно',
    next: 'Следеће',
    pageNavigation: 'Навигација по страници',
    starThisPage: 'Обележите ову страницу',
    metadata: 'Метаподаци',
    noFaqsYet: 'Још нема FAQ.',
    source: 'Извор',
    edit: 'Уреди',
    history: 'Историја',
    embed: 'Угради',
    embedThisPage: 'Уградите ову страницу',
    embedDesc:
      'Копирајте код испод да бисте уградили ову страницу у систем за управљање учењем или на неки други сајт. Уграђена верзија приказује само садржај странице — заглавље сајта, навигацију и подножје не приказује.',
    embedCode: 'Код за уграђивање',
    copyCode: 'Копирајте код',
    copied: 'Копирано!',
    copyFailed: 'Копирање није успело',
    close: 'Затвори',
    chat: 'Разговор',
    install: 'Инсталирај',
    installHint: 'Додајте на почетни екран за приступ без интернета.',
    dismissInstall: 'Одбаците предлог за инсталацију',
    recentlyAddedPages: 'Недавно додате странице',
    recentlyUpdatedConcepts: 'Недавно ажурирани појмови',
    viewAllPages: 'Све странице →',
    viewAllConcepts: 'Сви појмови →',
    statsArticles: 'чланака',
    statsConcepts: 'појмова',
    statsFaqs: 'FAQ',
    statsResources: 'ресурса',
    statsLastUpdated: 'последње ажурирање',
    statsAria: 'Шта база знања садржи',
    countConcepts: '{count} појмова',
    countFaqs: '{count} FAQ',
    umbrellaConcept: 'Вештачка интелигенција у образовању',
    disclaimer: 'Одрицање од одговорности: резултати које генерише AI могу садржати нетачности или грешке.',
    metadataLabels: {
      type: 'Тип',
      page_kind: 'Врста странице',
      research_method: 'Дизајн истраживања',
      discipline: 'Дисциплина',
      level: 'Ниво',
      audience: 'Циљна публика',
      confidence: 'Поузданост',
      resource_type: 'Тип ресурса',
      access: 'Приступ',
      license: 'Лиценца',
      created: 'Настало',
      updated: 'Ажурирано',
      sources: 'Извори',
      connected_faqs: 'Повезана FAQ',
      connected_resources: 'Повезани ресурси',
    },
    resourceLabels: {
      open: 'Отворите {title}',
      madeBy: 'Аутор',
      sourceCode: 'Изворни код',
      sourceCodeAvailable: 'доступан',
      type: 'Тип',
      license: 'Лиценца',
      linkChecked: 'Веза проверена',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'Јавно добро',
    footerLicenseHtml:
      'Овај веб-сајт генерисао је <strong>AI агент</strong> и посвећен је јавном добру под лиценцом <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a>. Никаква права нису задржана.',
    footerIssuesHtml:
      'Нашли сте грешку у садржају?<br>\n          Молимо <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">пријавите је на GitHub-у</a> или се обратите програмеру сајта, <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a>.',
  },
};

export default sr;
