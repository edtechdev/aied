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

const ta: UiStrings = {
  more: 'மேலும்',
  toolsLink: 'கருவிகள் மற்றும் வளங்கள்',
  journalLink: 'இதழ்',
  newsletterLink: 'செய்திமடல்',
  audioLink: 'போட்காஸ்ட்',
  faqLink: 'கேள்விகள்',
  language: 'மொழி',
  chooseLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
  notTranslated: 'ஆங்கிலத்தில் மட்டும்',
  notTranslatedHint:
    'இந்தப் பக்கம் இன்னும் மொழிபெயர்க்கப்படவில்லை, எனவே இணைப்பு அந்த மொழியின் முகப்புப் பக்கத்தைத் திறக்கும்.',
  translationNoticeHtml: '',
  originalPageLabel: 'இந்தப் பக்கத்தை ஆங்கிலத்தில் படிக்கவும்',
  chrome: {
    siteName: 'கல்வியில் செயற்கை நுண்ணறிவு அறிவுத் தளம்',
    siteBrand: 'AIEd அறிவுத் தளம்',
    lastVerified: 'கடைசியாகச் சரிபார்க்கப்பட்டது',
    home: 'முகப்பு',
    concepts: 'கருத்துகள்',
    articles: 'கட்டுரைகள்',
    frequentlyAskedQuestions: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    faqs: 'கேள்விகள்',
    resources: 'வளங்கள்',
    starred: 'நட்சத்திரமிட்டவை',
    starredCount: '{count} நட்சத்திரமிட்டவை',
    starredNone: 'எதுவுமில்லை',
    rss: 'RSS',
    search: 'தேடு',
    searchPlaceholder: 'கட்டுரைகள், கருத்துகள் மற்றும் கேள்விகளைத் தேடுங்கள்...',
    chatWithAi: 'AI உடன் உரையாடுங்கள்',
    useWithAi: 'AI உடன் பயன்படுத்துங்கள்',
    themeToggle: 'ஒளி/இருள் பயன்முறையை மாற்றுங்கள்',
    toggleNavigation: 'வழிசெலுத்தலைக் காட்டு அல்லது மறை',
    closeNavigation: 'வழிசெலுத்தலை மூடு',
    conceptNavigation: 'கருத்து வழிசெலுத்தல்',
    collapseSidebar: 'பக்கப்பட்டியைச் சுருக்கு',
    expandSidebar: 'பக்கப்பட்டியை விரிவாக்கு',
    sidebarSections: 'பக்கப்பட்டிப் பிரிவுகள்',
    knowledgeBaseTools: 'அறிவுத் தளக் கருவிகள்',
    onThisPage: 'இந்தப் பக்கத்தில்',
    recentActivity: 'சமீபத்திய செயல்பாடு',
    previous: 'முந்தைய',
    next: 'அடுத்தது',
    pageNavigation: 'பக்க வழிசெலுத்தல்',
    starThisPage: 'இந்தப் பக்கத்தை நட்சத்திரமிடுங்கள்',
    metadata: 'மெட்டாடேட்டா',
    noFaqsYet: 'இன்னும் கேள்விகள் இல்லை.',
    source: 'மூலம்',
    edit: 'திருத்து',
    history: 'வரலாறு',
    embed: 'எம்பெட்',
    embedThisPage: 'இந்தப் பக்கத்தை எம்பெட் செய்யுங்கள்',
    embedDesc: 'இந்தப் பக்கத்தை ஒரு கற்றல் மேலாண்மை அமைப்பிலோ வேறு இணையதளத்திலோ எம்பெட் செய்ய கீழே உள்ள குறியீட்டை நகலெடுக்கவும். எம்பெட் செய்யப்பட்ட பதிப்பு பக்கத்தின் உள்ளடக்கத்தை மட்டுமே காட்டும் — தளத்தின் தலைப்பு, வழிசெலுத்தல் மற்றும் அடிக்குறிப்பை மறைக்கும்.',
    embedCode: 'எம்பெட் குறியீடு',
    copyCode: 'குறியீட்டை நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது!',
    copyFailed: 'நகலெடுக்க முடியவில்லை',
    close: 'மூடு',
    chat: 'உரையாடல்',
    install: 'நிறுவு',
    installHint: 'ஆஃப்லைன் அணுகலுக்காக இதை உங்கள் முகப்புத் திரையில் சேர்க்கவும்.',
    dismissInstall: 'நிறுவல் குறிப்பை நிராகரி',
    recentlyAddedPages: 'சமீபத்தில் சேர்க்கப்பட்ட பக்கங்கள்',
    recentlyUpdatedConcepts: 'சமீபத்தில் புதுப்பிக்கப்பட்ட கருத்துகள்',
    viewAllPages: 'அனைத்துப் பக்கங்களையும் காண்க →',
    viewAllConcepts: 'அனைத்துக் கருத்துகளையும் காண்க →',
    statsArticles: 'கட்டுரைகள்',
    statsConcepts: 'கருத்துகள்',
    statsFaqs: 'கேள்விகள்',
    statsResources: 'வளங்கள்',
    statsLastUpdated: 'கடைசியாகப் புதுப்பிக்கப்பட்டது',
    statsAria: 'அறிவுத் தளத்தில் என்ன உள்ளது',
    countConcepts: '{count} கருத்துகள்',
    countFaqs: '{count} கேள்விகள்',
    umbrellaConcept: 'கல்வியில் செயற்கை நுண்ணறிவு',
    disclaimer: 'பொறுப்புத் துறப்பு: AI உருவாக்கிய உள்ளடக்கத்தில் தவறுகள் அல்லது பிழைகள் இருக்கலாம்.',
    metadataLabels: {
      type: 'வகை',
      page_kind: 'பக்க வகை',
      research_method: 'ஆய்வு வடிவமைப்பு',
      discipline: 'துறை',
      level: 'நிலை',
      audience: 'இலக்குப் பார்வையாளர்',
      confidence: 'நம்பகத்தன்மை',
      resource_type: 'வள வகை',
      access: 'அணுகல்',
      license: 'உரிமம்',
      created: 'உருவாக்கப்பட்டது',
      updated: 'புதுப்பிக்கப்பட்டது',
      sources: 'மூலங்கள்',
      connected_faqs: 'இணைக்கப்பட்ட கேள்விகள்',
      connected_resources: 'இணைக்கப்பட்ட வளங்கள்',
    },
    resourceLabels: {
      open: '{title} திறக்கவும்',
      madeBy: 'உருவாக்கியவர்',
      sourceCode: 'மூலக் குறியீடு',
      sourceCodeAvailable: 'கிடைக்கிறது',
      type: 'வகை',
      license: 'உரிமம்',
      linkChecked: 'இணைப்பு சரிபார்க்கப்பட்டது',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'பொது உரிமைப் பரப்பு',
    footerLicenseHtml:
      'இந்த இணையதளம் ஒரு <strong>AI முகவரால்</strong> உருவாக்கப்பட்டது, மேலும் <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a> உரிமத்தின் கீழ் பொது உரிமைப் பரப்புக்கு அர்ப்பணிக்கப்பட்டது. எந்த உரிமையும் பாதுகாக்கப்படவில்லை.',
    footerIssuesHtml:
      'உள்ளடக்கத்தில் சிக்கல் உள்ளதா?<br>\n          தயவுசெய்து <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">GitHub இல் புகாரளிக்கவும்</a>, அல்லது தள உருவாக்குநரை, <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a>, தொடர்பு கொள்ளவும்.',
  },
};

export default ta;
