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

const th: UiStrings = {
  more: 'เพิ่มเติม',
  toolsLink: 'เครื่องมือและแหล่งข้อมูล',
  journalLink: 'บันทึกกิจกรรม',
  newsletterLink: 'จดหมายข่าว',
  audioLink: 'พอดแคสต์',
  faqLink: 'FAQ',
  language: 'ภาษา',
  chooseLanguage: 'เลือกภาษา',
  notTranslated: 'มีเฉพาะภาษาอังกฤษ',
  notTranslatedHint:
    'หน้านี้ยังไม่ได้แปล ลิงก์จึงเปิดหน้าหลักของภาษานั้น',
  translationNoticeHtml: '',
  originalPageLabel: 'อ่านหน้านี้เป็นภาษาอังกฤษ',
  chrome: {
    siteName: 'ฐานความรู้เรื่อง AI ในการศึกษา',
    siteBrand: 'ฐานความรู้ AIEd',
    lastVerified: 'ตรวจสอบล่าสุด',
    home: 'หน้าหลัก',
    concepts: 'แนวคิด',
    articles: 'บทความ',
    frequentlyAskedQuestions: 'คำถามที่พบบ่อย',
    faqs: 'FAQ',
    resources: 'แหล่งข้อมูล',
    starred: 'รายการโปรด',
    starredCount: 'บันทึกไว้ {count} รายการ',
    starredNone: 'ไม่มี',
    rss: 'RSS',
    search: 'ค้นหา',
    searchPlaceholder: 'ค้นหาบทความ แนวคิด และ FAQ...',
    chatWithAi: 'สนทนากับ AI',
    useWithAi: 'ใช้งานกับ AI',
    themeToggle: 'สลับโหมดสว่างและมืด',
    toggleNavigation: 'เปิดหรือปิดการนำทาง',
    closeNavigation: 'ปิดการนำทาง',
    conceptNavigation: 'การนำทางตามแนวคิด',
    collapseSidebar: 'ย่อแถบด้านข้าง',
    expandSidebar: 'ขยายแถบด้านข้าง',
    sidebarSections: 'ส่วนประกอบของแถบด้านข้าง',
    knowledgeBaseTools: 'เครื่องมือของฐานความรู้',
    onThisPage: 'ในหน้านี้',
    recentActivity: 'ความเคลื่อนไหวล่าสุด',
    previous: 'ก่อนหน้า',
    next: 'ถัดไป',
    pageNavigation: 'การนำทางในหน้า',
    starThisPage: 'บันทึกหน้านี้ไว้ในรายการโปรด',
    metadata: 'ข้อมูลเมตา',
    noFaqsYet: 'ยังไม่มี FAQ',
    source: 'แหล่งที่มา',
    edit: 'แก้ไข',
    history: 'ประวัติการแก้ไข',
    embed: 'ฝัง',
    embedThisPage: 'ฝังหน้านี้',
    embedDesc: 'คัดลอกโค้ดด้านล่างเพื่อฝังหน้านี้ในระบบจัดการเรียนรู้หรือเว็บไซต์อื่น ฉบับที่ฝังจะแสดงเฉพาะเนื้อหาของหน้า โดยซ่อนส่วนหัว การนำทาง และส่วนท้ายของเว็บไซต์',
    embedCode: 'โค้ดสำหรับฝัง',
    copyCode: 'คัดลอกโค้ด',
    copied: 'คัดลอกแล้ว!',
    copyFailed: 'คัดลอกไม่สำเร็จ',
    close: 'ปิด',
    chat: 'สนทนา',
    install: 'ติดตั้ง',
    installHint: 'เพิ่มไปยังหน้าจอหลักเพื่อใช้งานแบบออฟไลน์',
    dismissInstall: 'ปิดข้อความชวนติดตั้ง',
    recentlyAddedPages: 'หน้าที่เพิ่มล่าสุด',
    recentlyUpdatedConcepts: 'แนวคิดที่ปรับปรุงล่าสุด',
    viewAllPages: 'ดูหน้าทั้งหมด →',
    viewAllConcepts: 'ดูแนวคิดทั้งหมด →',
    statsArticles: 'บทความ',
    statsConcepts: 'แนวคิด',
    statsFaqs: 'FAQ',
    statsResources: 'แหล่งข้อมูล',
    statsLastUpdated: 'ปรับปรุงล่าสุด',
    statsAria: 'เนื้อหาที่ฐานความรู้รวบรวมไว้',
    countConcepts: '{count} แนวคิด',
    countFaqs: '{count} FAQ',
    umbrellaConcept: 'AI ในการศึกษา',
    disclaimer: 'ข้อจำกัดความรับผิดชอบ: ผลลัพธ์ที่สร้างโดย AI อาจมีความคลาดเคลื่อนหรือข้อผิดพลาด',
    metadataLabels: {
      type: 'ประเภท',
      page_kind: 'ประเภทหน้า',
      research_method: 'รูปแบบการศึกษา',
      discipline: 'สาขาวิชา',
      level: 'ระดับ',
      audience: 'กลุ่มเป้าหมาย',
      confidence: 'ระดับความเชื่อมั่น',
      resource_type: 'ประเภทแหล่งข้อมูล',
      access: 'การเข้าถึง',
      license: 'สัญญาอนุญาต',
      created: 'สร้างเมื่อ',
      updated: 'ปรับปรุงเมื่อ',
      sources: 'แหล่งอ้างอิง',
      connected_faqs: 'FAQ ที่เชื่อมโยง',
      connected_resources: 'แหล่งข้อมูลที่เชื่อมโยง',
    },
    resourceLabels: {
      open: 'เปิด {title}',
      madeBy: 'จัดทำโดย',
      sourceCode: 'ซอร์สโค้ด',
      sourceCodeAvailable: 'มีให้ใช้งาน',
      type: 'ประเภท',
      license: 'สัญญาอนุญาต',
      linkChecked: 'ตรวจสอบลิงก์เมื่อ',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: 'สาธารณสมบัติ',
    footerLicenseHtml:
      'เว็บไซต์นี้สร้างขึ้นโดย <strong>เอเจนต์ AI</strong> และอุทิศให้เป็นสาธารณสมบัติภายใต้สัญญาอนุญาต <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a> โดยไม่สงวนลิขสิทธิ์',
    footerIssuesHtml:
      'พบปัญหากับเนื้อหาหรือไม่?<br>\\n          โปรด <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">รายงานบน GitHub</a> หรือติดต่อผู้พัฒนาเว็บไซต์ <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a>',
  },
};

export default th;
