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

const tl: UiStrings = {
  more: 'Higit pa',
  toolsLink: 'Mga tool at mapagkukunan',
  journalLink: 'Talaan',
  newsletterLink: 'Newsletter',
  audioLink: 'Podcast',
  faqLink: 'FAQ',
  language: 'Wika',
  chooseLanguage: 'Pumili ng wika',
  notTranslated: 'Ingles lamang',
  notTranslatedHint:
    'Hindi pa isinalin ang pahinang ito, kaya bubuksan ng link ang pangunahing pahina sa wikang iyon.',
  translationNoticeHtml: '',
  originalPageLabel: 'Basahin ang pahinang ito sa Ingles',
  chrome: {
    siteName: 'Base ng Kaalaman sa AI sa Edukasyon',
    siteBrand: 'Base ng Kaalaman sa AIEd',
    lastVerified: 'huling nasuri',
    home: 'Simula',
    concepts: 'Mga konsepto',
    articles: 'Mga artikulo',
    frequentlyAskedQuestions: 'Mga madalas itanong',
    faqs: 'Mga FAQ',
    resources: 'Mga mapagkukunan',
    starred: 'Mga paborito',
    starredCount: '{count} paborito',
    starredNone: 'Wala',
    rss: 'RSS',
    search: 'Maghanap',
    searchPlaceholder: 'Maghanap ng mga artikulo, konsepto, at FAQ...',
    chatWithAi: 'Makipag-chat sa AI',
    useWithAi: 'Gamitin sa AI',
    themeToggle: 'Palitan ang light at dark mode',
    toggleNavigation: 'Ipakita o itago ang nabigasyon',
    closeNavigation: 'Isara ang nabigasyon',
    conceptNavigation: 'Nabigasyon ng mga konsepto',
    collapseSidebar: 'Paliitin ang sidebar',
    expandSidebar: 'Palakihin ang sidebar',
    sidebarSections: 'Mga seksyon ng sidebar',
    knowledgeBaseTools: 'Mga tool ng base ng kaalaman',
    onThisPage: 'Sa pahinang ito',
    recentActivity: 'Kamakailang aktibidad',
    previous: 'Nakaraan',
    next: 'Susunod',
    pageNavigation: 'Nabigasyon ng pahina',
    starThisPage: 'Idagdag ang pahinang ito sa mga paborito',
    metadata: 'Metadatos',
    noFaqsYet: 'Wala pang FAQ.',
    source: 'Pinagmulan',
    edit: 'I-edit',
    history: 'Kasaysayan',
    embed: 'I-embed',
    embedThisPage: 'I-embed ang pahinang ito',
    embedDesc:
      'Kopyahin ang code sa ibaba para i-embed ang pahinang ito sa isang learning management system o sa ibang website. Ang naka-embed na bersyon ay nagpapakita lamang ng nilalaman ng pahina — itinatago nito ang header, nabigasyon, at footer ng site.',
    embedCode: 'Code para sa embed',
    copyCode: 'Kopyahin ang code',
    copied: 'Nakopya!',
    copyFailed: 'Nabigo ang pagkopya',
    close: 'Isara',
    chat: 'Chat',
    install: 'I-install',
    installHint: 'Idagdag sa iyong home screen para makapasok kahit offline.',
    dismissInstall: 'Isara ang prompt na i-install',
    recentlyAddedPages: 'Mga kamakailang naidagdag na pahina',
    recentlyUpdatedConcepts: 'Mga kamakailang na-update na konsepto',
    viewAllPages: 'Tingnan ang lahat ng pahina →',
    viewAllConcepts: 'Tingnan ang lahat ng konsepto →',
    statsArticles: 'artikulo',
    statsConcepts: 'konsepto',
    statsFaqs: 'FAQ',
    statsResources: 'mapagkukunan',
    statsLastUpdated: 'huling na-update',
    statsAria: 'Ano ang laman ng base ng kaalaman',
    countConcepts: '{count} konsepto',
    countFaqs: '{count} FAQ',
    umbrellaConcept: 'AI sa Edukasyon',
    disclaimer:
      'Disclaimer: ang output na nalikha ng AI ay maaaring maglaman ng mga kamalian o error.',
    metadataLabels: {
      type: 'Uri',
      page_kind: 'Uri ng pahina',
      research_method: 'Disenyo ng pag-aaral',
      discipline: 'Disiplina',
      level: 'Antas',
      audience: 'Inaasahang mambabasa',
      confidence: 'Antas ng kumpiyansa',
      resource_type: 'Uri ng mapagkukunan',
      access: 'Paraan ng pag-access',
      license: 'Lisensya',
      created: 'Nalikha',
      updated: 'Na-update',
      sources: 'Mga pinagmulan',
      connected_faqs: 'Kaugnay na FAQ',
      connected_resources: 'Kaugnay na mapagkukunan',
    },
    resourceLabels: {
      open: 'Buksan ang {title}',
      madeBy: 'Ginawa ni',
      sourceCode: 'Source code',
      sourceCodeAvailable: 'makukuha',
      type: 'Uri',
      license: 'Lisensya',
      linkChecked: 'Nasuri ang link',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'Pampublikong Dominyo',
    footerLicenseHtml:
      'Ang website na ito ay nilikha ng isang <strong>AI agent</strong> at inialay sa pampublikong dominyo sa ilalim ng lisensyang <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a>. Walang nakalaang karapatan.',
    footerIssuesHtml:
      'May nakita kang isyu sa nilalaman?<br>\n          Mangyaring <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">iulat ito sa GitHub</a>, o makipag-ugnayan sa developer ng site, <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a>.',
  },
};

export default tl;
