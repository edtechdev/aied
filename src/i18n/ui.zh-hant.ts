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

const zhHant: UiStrings = {
  more: '更多',
  toolsLink: '工具與資源',
  journalLink: '研究日誌',
  newsletterLink: '電子報',
  audioLink: '播客',
  faqLink: '常見問題',
  language: '語言',
  chooseLanguage: '選擇語言',
  notTranslated: '僅英文',
  notTranslatedHint: '此頁面尚未翻譯，因此該連結會開啟對應語言的首頁。',
  translationNoticeHtml: '本頁面已譯為中文。文章頁面仍以英文撰寫。',
  originalPageLabel: '閱讀本頁的英文版本',
  chrome: {
    siteName: '教育中的人工智慧知識庫',
    siteBrand: 'AIEd 知識庫',
    lastVerified: '最後查證',
    home: '首頁',
    concepts: '概念',
    articles: '文章',
    frequentlyAskedQuestions: '常見問題',
    faqs: '問答',
    resources: '資源',
    starred: '收藏',
    starredCount: '{count} 項收藏',
    starredNone: '無',
    rss: 'RSS',
    search: '搜尋',
    searchPlaceholder: '搜尋文章、概念和常見問題……',
    chatWithAi: '與 AI 對話',
    useWithAi: '搭配 AI 使用',
    themeToggle: '切換淺色/深色模式',
    toggleNavigation: '切換導覽',
    closeNavigation: '關閉導覽',
    conceptNavigation: '概念導覽',
    collapseSidebar: '收合側邊欄',
    expandSidebar: '展開側邊欄',
    sidebarSections: '側邊欄區塊',
    knowledgeBaseTools: '知識庫工具',
    onThisPage: '本頁內容',
    recentActivity: '最近動態',
    previous: '上一篇',
    next: '下一篇',
    pageNavigation: '頁面導覽',
    starThisPage: '收藏此頁',
    metadata: '中繼資料',
    noFaqsYet: '尚無常見問題。',
    source: '來源',
    edit: '編輯',
    history: '歷史',
    embed: '嵌入',
    embedThisPage: '嵌入此頁',
    embedDesc: '複製下方的程式碼，將本頁嵌入學習管理系統或其他網站。嵌入版本只顯示頁面內容 — 網站的頁首、導覽和頁尾會被隱藏。',
    embedCode: '嵌入程式碼',
    copyCode: '複製程式碼',
    copied: '已複製',
    copyFailed: '複製失敗',
    close: '關閉',
    chat: '對話',
    install: '安裝',
    installHint: '加入主畫面，以便離線存取。',
    dismissInstall: '關閉安裝提示',
    recentlyAddedPages: '最近新增頁面',
    recentlyUpdatedConcepts: '最近更新的概念',
    viewAllPages: '檢視所有頁面 →',
    viewAllConcepts: '檢視所有概念 →',
    statsArticles: '篇文章',
    statsConcepts: '個概念',
    statsFaqs: '個常見問題',
    statsResources: '項資源',
    statsLastUpdated: '最後更新',
    statsAria: '知識庫包含的內容',
    countConcepts: '{count} 個概念',
    countFaqs: '{count} 個常見問題',
    umbrellaConcept: '教育中的人工智慧',
    disclaimer: '免責聲明：AI 生成的內容可能包含不準確或錯誤之處。',
    metadataLabels: {
      type: '類型',
      page_kind: '頁面類型',
      research_method: '研究設計',
      discipline: '學科',
      level: '層次',
      audience: '目標讀者',
      confidence: '可信度',
      resource_type: '資源類型',
      access: '取得方式',
      license: '授權',
      created: '建立',
      updated: '更新',
      sources: '來源',
      connected_faqs: '相關常見問題',
      connected_resources: '相關資源',
    },
    resourceLabels: {
      open: '開啟 {title}',
      madeBy: '製作單位',
      sourceCode: '原始碼',
      sourceCodeAvailable: '已提供',
      type: '類型',
      license: '授權',
      linkChecked: '連結查證',
    },
    /** Localized name of the public-domain dedication, shown beside the CC0 mark. */
    publicDomainLabel: '公有領域',
    footerLicenseHtml:
      '本網站由 <strong>AI 智慧代理</strong>生成，並以 <a href="{licenseUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{licenseName}</a> 授權釋出至公有領域，不保留任何權利。',
    footerIssuesHtml:
      '發現內容有問題？<br>\n          請在 <a href="{issuesUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">GitHub 上回報</a>，或聯絡網站開發者 <a href="{contactUrl}" class="footer-link" target="_blank" rel="noopener noreferrer">{editorName}</a>。',
  },
};

export default zhHant;
