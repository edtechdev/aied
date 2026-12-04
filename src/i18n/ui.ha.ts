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

const ha: UiStrings = {
  more: 'Ƙari',
  toolsLink: 'Kayan aiki da albarkatu',
  journalLink: 'Jarida',
  newsletterLink: 'Wasiƙar labarai',
  audioLink: 'Shirin sauti',
  faqLink: 'Tambayoyi',
  language: 'Harshe',
  chooseLanguage: 'Zaɓi harshe',
  notTranslated: 'Turanci kaɗai',
  notTranslatedHint:
    'Ba a fassara wannan shafi ba tukuna, don haka hanyar haɗi za ta buɗe shafin farko na wannan harshe.',
  translationNoticeHtml: '',
  originalPageLabel: 'Karanta wannan shafi cikin Turanci',
  chrome: {
    siteName: 'Rijiyar Ilimi: AI a Fannin Ilimi',
    siteBrand: 'Rijiyar Ilimi ta AIEd',
    lastVerified: 'an tabbatar da ƙarshe',
    home: 'Gida',
    concepts: 'Raʼayoyi',
    articles: 'Muƙaloli',
    frequentlyAskedQuestions: 'Tambayoyin da ake yawan yi',
    faqs: 'Tambayoyi',
    resources: 'Albarkatu',
    starred: 'Waɗanda aka yi wa alama',
    starredCount: 'An yi wa {count} alama',
    starredNone: 'Babu',
    rss: 'RSS',
    search: 'Bincike',
    searchPlaceholder: 'Nemo muƙaloli, raʼayoyi, da tambayoyi...',
    chatWithAi: 'Tattauna da AI',
    useWithAi: 'Yi amfani da AI',
    themeToggle: 'Canza yanayin haske/duhu',
    toggleNavigation: 'Buɗe ko rufe kewayawa',
    closeNavigation: 'Rufe kewayawa',
    conceptNavigation: 'Kewayawar raʼayoyi',
    collapseSidebar: 'Naɗe sandunan gefe',
    expandSidebar: 'Buɗe sandunan gefe',
    sidebarSections: 'Sassan sandunan gefe',
    knowledgeBaseTools: 'Kayan aikin rijiyoyin ilimi',
    onThisPage: 'A wannan shafi',
    recentActivity: 'Ayyukan kwanan nan',
    previous: 'Na baya',
    next: 'Na gaba',
    pageNavigation: 'Kewayawar shafi',
    starThisPage: 'Yi wa wannan shafi alama',
    metadata: 'Bayanan meta',
    noFaqsYet: 'Babu tambayoyi tukuna.',
    source: 'Madogara',
    edit: 'Gyara',
    history: 'Tarihi',
    embed: 'Saka',
    embedThisPage: 'Saka wannan shafi',
    embedDesc: 'Kwafi lambar da ke ƙasa don saka wannan shafi a cikin tsarin kula da koyo ko wata yanar gizo. Sigar da aka saka tana nuna abin da ke cikin shafi ne kawai — tana ɓoye kan yanar gizon, kewayawa, da ƙasan shafi.',
    embedCode: 'Lambar saka',
    copyCode: 'Kwafi lambar',
    copied: 'An kwafa!',
    copyFailed: 'Kwafin ya kasa',
    close: 'Rufe',
    chat: 'Tattaunawa',
    install: 'Shigar',
    installHint: 'Ƙara zuwa allon gidanka don amfani ba tare da intanet ba.',
    dismissInstall: 'Rufe shawarar shigarwa',
    recentlyAddedPages: 'Shafukan da aka ƙara kwanan nan',
    recentlyUpdatedConcepts: 'Raʼayoyin da aka sabunta kwanan nan',
    viewAllPages: 'Duba dukkan shafuka →',
    viewAllConcepts: 'Duba dukkan raʼayoyi →',
    statsArticles: 'muƙaloli',
    statsConcepts: 'raʼayoyi',
    statsFaqs: 'tambayoyi',
    statsResources: 'albarkatu',
    statsLastUpdated: 'an sabunta ƙarshe',
    statsAria: 'Abin da rijiyoyin ilimi ke ƙunsa',
    countConcepts: 'Raʼayoyi {count}',
    countFaqs: 'Tambayoyi {count}',
    umbrellaConcept: 'AI a Ilimi',
    disclaimer: 'Sanarwa: abin da AI ta samar yana iya ƙunsar kuskure.',
    metadataLabels: {
      type: 'Nauʼi',
      page_kind: 'Nauʼin shafi',
      research_method: 'Tsarin nazari',
      discipline: 'Fanni',
      level: 'Mataki',
      audience: 'Masu saurare da aka yi niyya',
      confidence: 'Tabbaci',
      resource_type: 'Nauʼin albarkatu',
      access: 'Damar shiga',
      license: 'Lasisi',
      created: 'An ƙirƙira',
      updated: 'An sabunta',
      sources: 'Madogarori',
      connected_faqs: 'Tambayoyin da ke da alaƙa',
      connected_resources: 'Albarkatun da ke da alaƙa',
    },
    resourceLabels: {
      open: 'Buɗe {title}',
      madeBy: 'Wanda ya ƙirƙira',
      sourceCode: 'Lambar tushe',
      sourceCodeAvailable: 'akwai',
      type: 'Nauʼi',
      license: 'Lasisi',
      linkChecked: 'An duba hanyar haɗi',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'Yankin jamaʼa',
    footerLicenseHtml:
      'An ƙirƙira wannan yanar gizon da <strong>wakilin AI</strong> kuma an sadaukar da shi ga yankin jamaʼa a ƙarƙashin lasisin <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a>. Babu wani haƙƙi da aka tanadi.',
    footerIssuesHtml:
      'Ka sami matsala a cikin abin da ke ciki?<br>\n          Don Allah <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">ba da rahoto a GitHub</a>, ko tuntuɓi mai haɓaka shafin, <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a>.',
  },
};

export default ha;
