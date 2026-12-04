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

const mr: UiStrings = {
  more: 'अधिक',
  toolsLink: 'साधने आणि संसाधने',
  journalLink: 'जर्नल',
  newsletterLink: 'वृत्तपत्रिका',
  audioLink: 'पॉडकास्ट',
  faqLink: 'सामान्य प्रश्न',
  language: 'भाषा',
  chooseLanguage: 'भाषा निवडा',
  notTranslated: 'फक्त इंग्रजीत',
  notTranslatedHint:
    'हे पृष्ठ अद्याप भाषांतरित केलेले नाही, म्हणून दुवा त्या भाषेचे मुखपृष्ठ उघडतो.',
  translationNoticeHtml: '',
  originalPageLabel: 'हे पृष्ठ इंग्रजीत वाचा',
  chrome: {
    siteName: 'शिक्षणातील AI ज्ञानकोश',
    siteBrand: 'AIEd ज्ञानकोश',
    lastVerified: 'शेवटचे सत्यापन',
    home: 'मुखपृष्ठ',
    concepts: 'संकल्पना',
    articles: 'लेख',
    frequentlyAskedQuestions: 'वारंवार विचारले जाणारे प्रश्न',
    faqs: 'सामान्य प्रश्न',
    resources: 'संसाधने',
    starred: 'तारांकित',
    starredCount: '{count} तारांकित',
    starredNone: 'काहीही नाही',
    rss: 'RSS',
    search: 'शोधा',
    searchPlaceholder: 'लेख, संकल्पना आणि सामान्य प्रश्न शोधा...',
    chatWithAi: 'AI सोबत संवाद साधा',
    useWithAi: 'AI सोबत वापरा',
    themeToggle: 'फिकट किंवा गडद मोड बदला',
    toggleNavigation: 'नेव्हिगेशन दाखवा किंवा लपवा',
    closeNavigation: 'नेव्हिगेशन बंद करा',
    conceptNavigation: 'संकल्पना नेव्हिगेशन',
    collapseSidebar: 'साइडबार संकुचित करा',
    expandSidebar: 'साइडबार विस्तारित करा',
    sidebarSections: 'साइडबार विभाग',
    knowledgeBaseTools: 'ज्ञानकोश साधने',
    onThisPage: 'या पृष्ठावर',
    recentActivity: 'अलीकडील हालचाल',
    previous: 'मागील',
    next: 'पुढील',
    pageNavigation: 'पृष्ठ नेव्हिगेशन',
    starThisPage: 'हे पृष्ठ तारांकित करा',
    metadata: 'मेटाडेटा',
    noFaqsYet: 'अद्याप सामान्य प्रश्न नाहीत.',
    source: 'स्रोत',
    edit: 'संपादित करा',
    history: 'इतिहास',
    embed: 'एम्बेड',
    embedThisPage: 'हे पृष्ठ एम्बेड करा',
    embedDesc: 'हे पृष्ठ शिक्षण व्यवस्थापन प्रणालीत किंवा इतर संकेतस्थळावर एम्बेड करण्यासाठी खालील कोड कॉपी करा. एम्बेड केलेली आवृत्ती केवळ पृष्ठाचा मजकूर दाखवते — ती संकेतस्थळाचे शीर्षलेख, नेव्हिगेशन आणि तळटीप लपवते.',
    embedCode: 'एम्बेड कोड',
    copyCode: 'कोड कॉपी करा',
    copied: 'कॉपी झाले!',
    copyFailed: 'कॉपी अयशस्वी',
    close: 'बंद करा',
    chat: 'संवाद',
    install: 'इन्स्टॉल करा',
    installHint: 'ऑफलाइन प्रवेशासाठी हे तुमच्या होम स्क्रीनवर जोडा.',
    dismissInstall: 'इन्स्टॉल सूचना बंद करा',
    recentlyAddedPages: 'अलीकडे जोडलेली पृष्ठे',
    recentlyUpdatedConcepts: 'अलीकडे अद्ययावत केलेल्या संकल्पना',
    viewAllPages: 'सर्व पृष्ठे पहा →',
    viewAllConcepts: 'सर्व संकल्पना पहा →',
    statsArticles: 'लेख',
    statsConcepts: 'संकल्पना',
    statsFaqs: 'सामान्य प्रश्न',
    statsResources: 'संसाधने',
    statsLastUpdated: 'शेवटचे अद्ययावत',
    statsAria: 'ज्ञानकोशात काय समाविष्ट आहे',
    countConcepts: '{count} संकल्पना',
    countFaqs: '{count} सामान्य प्रश्न',
    umbrellaConcept: 'शिक्षणातील AI',
    disclaimer: 'अस्वीकरण: AI ने तयार केलेल्या मजकुरात अचूकताभंग किंवा त्रुटी असू शकतात.',
    metadataLabels: {
      type: 'प्रकार',
      page_kind: 'पृष्ठाचा प्रकार',
      research_method: 'अभ्यास रचना',
      discipline: 'विषयक्षेत्र',
      level: 'स्तर',
      audience: 'लक्षित वाचक',
      confidence: 'विश्वासार्हता',
      resource_type: 'संसाधनाचा प्रकार',
      access: 'प्रवेश',
      license: 'परवाना',
      created: 'तयार केले',
      updated: 'अद्ययावत',
      sources: 'स्रोत',
      connected_faqs: 'संबंधित सामान्य प्रश्न',
      connected_resources: 'संबंधित संसाधने',
    },
    resourceLabels: {
      open: '{title} उघडा',
      madeBy: 'निर्माता',
      sourceCode: 'स्रोत कोड',
      sourceCodeAvailable: 'उपलब्ध',
      type: 'प्रकार',
      license: 'परवाना',
      linkChecked: 'दुवा तपासला',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'सार्वजनिक अधिकारक्षेत्र',
    footerLicenseHtml:
      'हे संकेतस्थळ एका <strong>AI एजंटने</strong> तयार केले आहे आणि <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a> परवान्यानुसार सार्वजनिक अधिकारक्षेत्रास समर्पित केले आहे. सर्व हक्क सोडले.',
    footerIssuesHtml:
      'मजकुरात समस्या आढळली?<br>\n          कृपया <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">GitHub वर ती नोंदवा</a>, किंवा संकेतस्थळाचे विकसक <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a> यांच्याशी संपर्क साधा.',
  },
};

export default mr;
