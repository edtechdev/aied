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
    viewAllConcepts: string;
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

const ms: UiStrings = {
  more: 'Lagi',
  toolsLink: 'Alat dan sumber',
  journalLink: 'Jurnal',
  newsletterLink: 'Surat Berita',
  audioLink: 'Podcast',
  faqLink: 'Soalan Lazim',
  language: 'Bahasa',
  chooseLanguage: 'Pilih bahasa',
  notTranslated: 'Bahasa Inggeris sahaja',
  notTranslatedHint:
    'Halaman ini belum diterjemahkan, jadi pautannya membuka laman utama dalam bahasa tersebut.',
  translationNoticeHtml: '',
  originalPageLabel: 'Baca halaman ini dalam bahasa Inggeris',
  chrome: {
    siteName: 'Pangkalan Pengetahuan AI dalam Pendidikan',
    siteBrand: 'Pangkalan Pengetahuan AIEd',
    lastVerified: 'terakhir disahkan',
    home: 'Laman Utama',
    concepts: 'Konsep',
    articles: 'Artikel',
    frequentlyAskedQuestions: 'Soalan yang Kerap Ditanya',
    faqs: 'Soalan Lazim',
    resources: 'Sumber',
    starred: 'Berbintang',
    starredCount: '{count} berbintang',
    starredNone: 'Tiada',
    rss: 'RSS',
    search: 'Carian',
    searchPlaceholder: 'Cari artikel, konsep dan soalan lazim...',
    chatWithAi: 'Berbual dengan AI',
    useWithAi: 'Guna dengan AI',
    themeToggle: 'Tukar mod cerah/gelap',
    toggleNavigation: 'Togol navigasi',
    closeNavigation: 'Tutup navigasi',
    conceptNavigation: 'Navigasi konsep',
    collapseSidebar: 'Kuncupkan bar sisi',
    expandSidebar: 'Kembangkan bar sisi',
    sidebarSections: 'Bahagian bar sisi',
    knowledgeBaseTools: 'Alat pangkalan pengetahuan',
    onThisPage: 'Pada halaman ini',
    recentActivity: 'Aktiviti terkini',
    previous: 'Sebelumnya',
    next: 'Seterusnya',
    pageNavigation: 'Navigasi halaman',
    starThisPage: 'Beri bintang pada halaman ini',
    metadata: 'Metadata',
    noFaqsYet: 'Belum ada soalan lazim.',
    source: 'Sumber',
    edit: 'Sunting',
    history: 'Sejarah',
    embed: 'Benam',
    embedThisPage: 'Benamkan halaman ini',
    embedDesc: 'Salin kod di bawah untuk membenamkan halaman ini dalam sistem pengurusan pembelajaran atau laman web lain. Versi yang dibenamkan hanya memaparkan kandungan halaman — pengepala, navigasi dan pengaki laman disembunyikan.',
    embedCode: 'Kod benam',
    copyCode: 'Salin kod',
    copied: 'Disalin!',
    copyFailed: 'Salinan gagal',
    close: 'Tutup',
    chat: 'Sembang',
    install: 'Pasang',
    installHint: 'Tambahkan ke skrin utama anda untuk akses luar talian.',
    dismissInstall: 'Tutup gesaan pemasangan',
    recentlyAddedPages: 'Halaman Baru Ditambah',
    recentlyUpdatedConcepts: 'Konsep Baru Dikemas Kini',
    viewAllPages: 'Lihat semua halaman →',
    viewAllConcepts: 'Lihat semua konsep →',
    statsArticles: 'artikel',
    statsConcepts: 'konsep',
    statsFaqs: 'soalan lazim',
    statsResources: 'sumber',
    statsLastUpdated: 'terakhir dikemas kini',
    statsAria: 'Kandungan pangkalan pengetahuan',
    countConcepts: '{count} konsep',
    countFaqs: '{count} soalan lazim',
    umbrellaConcept: 'AI dalam Pendidikan',
    disclaimer: 'Penafian: output yang dijana oleh AI mungkin mengandungi ketidaktepatan atau kesilapan.',
    metadataLabels: {
      type: 'Jenis',
      page_kind: 'Jenis halaman',
      research_method: 'Reka bentuk kajian',
      discipline: 'Disiplin',
      level: 'Tahap',
      audience: 'Audiens sasaran',
      confidence: 'Tahap keyakinan',
      resource_type: 'Jenis sumber',
      access: 'Akses',
      license: 'Lesen',
      created: 'Dicipta',
      updated: 'Dikemas kini',
      sources: 'Sumber',
      connected_faqs: 'Soalan lazim berkaitan',
      connected_resources: 'Sumber berkaitan',
    },
    resourceLabels: {
      open: 'Buka {title}',
      madeBy: 'Dibuat oleh',
      sourceCode: 'Kod sumber',
      sourceCodeAvailable: 'tersedia',
      type: 'Jenis',
      license: 'Lesen',
      linkChecked: 'Pautan disemak',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'Domain Awam',
    footerLicenseHtml:
      'Laman web ini dijana oleh <strong>ejen AI</strong> dan didedikasikan kepada domain awam di bawah lesen <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a>. Tiada hak terpelihara.',
    footerIssuesHtml:
      'Menemui masalah dengan kandungan?<br>\n          Sila <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">laporkan di GitHub</a>, atau hubungi pembangun laman, <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a>.',
  },
};

export default ms;
