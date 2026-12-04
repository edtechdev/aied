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

const am: UiStrings = {
  more: 'ተጨማሪ',
  toolsLink: 'መሣሪያዎችና ሀብቶች',
  journalLink: 'መጽሔት',
  newsletterLink: 'የዜና መጽሔት',
  audioLink: 'ፖድካስት',
  faqLink: 'ተደጋጋሚ ጥያቄዎች',
  language: 'ቋንቋ',
  chooseLanguage: 'ቋንቋ ይምረጡ',
  notTranslated: 'በእንግሊዝኛ ብቻ',
  notTranslatedHint:
    'ይህ ገጽ እስካሁን አልተተረጎመም፣ ስለዚህ አገናኙ የዚያ ቋንቋ መነሻ ገጽን ይከፍታል።',
  translationNoticeHtml: '',
  originalPageLabel: 'ይህን ገጽ በእንግሊዝኛ ያንብቡ',
  chrome: {
    siteName: 'በትምህርት ውስጥ AI የእውቀት መሠረት',
    siteBrand: 'የ AIEd የእውቀት መሠረት',
    lastVerified: 'መጨረሻ የተረጋገጠው',
    home: 'መነሻ',
    concepts: 'ጽንሰ-ሐሳቦች',
    articles: 'ጽሑፎች',
    frequentlyAskedQuestions: 'ተደጋጋሚ ጥያቄዎች',
    faqs: 'ተደጋጋሚ ጥያቄዎች',
    resources: 'ሀብቶች',
    starred: 'ኮከብ የተሰጣቸው',
    starredCount: '{count} ኮከብ የተሰጣቸው',
    starredNone: 'ምንም',
    rss: 'RSS',
    search: 'ፍለጋ',
    searchPlaceholder: 'ጽሑፎችን፣ ጽንሰ-ሐሳቦችንና ተደጋጋሚ ጥያቄዎችን ይፈልጉ...',
    chatWithAi: 'ከ AI ጋር ይወያዩ',
    useWithAi: 'ከ AI ጋር ይጠቀሙ',
    themeToggle: 'የብርሃን/ጨለማ ሁነታን ይቀያይሩ',
    toggleNavigation: 'ዳሰሳን ይቀያይሩ',
    closeNavigation: 'ዳሰሳን ዝጋ',
    conceptNavigation: 'የጽንሰ-ሐሳብ ዳሰሳ',
    collapseSidebar: 'የጎን አሞሌን ሰብስብ',
    expandSidebar: 'የጎን አሞሌን ዘርጋ',
    sidebarSections: 'የጎን አሞሌ ክፍሎች',
    knowledgeBaseTools: 'የእውቀት መሠረት መሣሪያዎች',
    onThisPage: 'በዚህ ገጽ ላይ',
    recentActivity: 'የቅርብ ጊዜ እንቅስቃሴ',
    previous: 'ቀዳሚ',
    next: 'ቀጣይ',
    pageNavigation: 'የገጽ ዳሰሳ',
    starThisPage: 'ይህን ገጽ ኮከብ ይስጡት',
    metadata: 'ሜታዳታ',
    noFaqsYet: 'እስካሁን ተደጋጋሚ ጥያቄዎች የሉም።',
    source: 'ምንጭ',
    edit: 'አርትዕ',
    history: 'ታሪክ',
    embed: 'አካትት',
    embedThisPage: 'ይህን ገጽ አካትት',
    embedDesc: 'ይህን ገጽ በትምህርት አስተዳደር ሥርዓት ወይም በሌላ ድረ-ገጽ ላይ ለማካተት ከታች ያለውን ኮድ ይቅዱ። የተካተተው ቅጂ የገጹን ይዘት ብቻ ያሳያል — የጣቢያውን አርዕስት፣ ዳሰሳና ግርጌ ይደብቃል።',
    embedCode: 'የማካተቻ ኮድ',
    copyCode: 'ኮድ ቅዳ',
    copied: 'ተቀድቷል!',
    copyFailed: 'መቅዳት አልተሳካም',
    close: 'ዝጋ',
    chat: 'ውይይት',
    install: 'ጫን',
    installHint: 'ከመስመር ውጭ ለመጠቀም ወደ መነሻ ማያ ገጽዎ ያክሉት።',
    dismissInstall: 'የመጫኛ ጥያቄን አሰናብት',
    recentlyAddedPages: 'በቅርብ ጊዜ የተጨመሩ ገጾች',
    recentlyUpdatedConcepts: 'በቅርብ ጊዜ የተዘመኑ ጽንሰ-ሐሳቦች',
    viewAllPages: 'ሁሉንም ገጾች ይመልከቱ →',
    viewAllConcepts: 'ሁሉንም ጽንሰ-ሐሳቦች ይመልከቱ →',
    statsArticles: 'ጽሑፎች',
    statsConcepts: 'ጽንሰ-ሐሳቦች',
    statsFaqs: 'ተደጋጋሚ ጥያቄዎች',
    statsResources: 'ሀብቶች',
    statsLastUpdated: 'መጨረሻ የተዘመነው',
    statsAria: 'የእውቀት መሠረቱ የያዘው ይዘት',
    countConcepts: '{count} ጽንሰ-ሐሳቦች',
    countFaqs: '{count} ተደጋጋሚ ጥያቄዎች',
    umbrellaConcept: 'በትምህርት ውስጥ AI',
    disclaimer: 'የኃላፊነት ማስተባበያ፦ በ AI የተፈጠረ ይዘት ስህተቶች ወይም ልክ ያልሆኑ መረጃዎች ሊኖሩት ይችላል።',
    metadataLabels: {
      type: 'ዓይነት',
      page_kind: 'የገጽ ዓይነት',
      research_method: 'የጥናት ንድፍ',
      discipline: 'የትምህርት ዘርፍ',
      level: 'ደረጃ',
      audience: 'የታለመ ታዳሚ',
      confidence: 'የእምነት ደረጃ',
      resource_type: 'የሀብት ዓይነት',
      access: 'መዳረሻ',
      license: 'ፈቃድ',
      created: 'የተፈጠረው',
      updated: 'የተዘመነው',
      sources: 'ምንጮች',
      connected_faqs: 'ተያያዥ ተደጋጋሚ ጥያቄዎች',
      connected_resources: 'ተያያዥ ሀብቶች',
    },
    resourceLabels: {
      open: '{title} ክፈት',
      madeBy: 'የተሠራው በ',
      sourceCode: 'ምንጭ ኮድ',
      sourceCodeAvailable: 'ይገኛል',
      type: 'ዓይነት',
      license: 'ፈቃድ',
      linkChecked: 'አገናኝ ተረጋግጧል',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'የሕዝብ ጎራ',
    footerLicenseHtml:
      'ይህ ድረ-ገጽ በ<strong>AI ወኪል</strong> የተፈጠረ ሲሆን በ<a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a> ፈቃድ መሠረት ለሕዝብ ጎራ የተሰጠ ነው። ሁሉም መብቶች አልተጠበቁም።',
    footerIssuesHtml:
      'በይዘቱ ላይ ችግር አግኝተዋል?<br>\n          እባክዎ <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">በ GitHub ላይ ያሳውቁ</a>፣ ወይም የጣቢያውን ገንቢ <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a> ያግኙ።',
  },
};

export default am;