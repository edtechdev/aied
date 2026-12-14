/**
 * Home page copy, per locale. Each locale module exports the same keys, so the
 * page component (`src/components/pages/HomePage.astro`) renders any language with
 * no branching. HTML is allowed; internal links are authored exactly as in English
 * and are moved into the active locale by `localizeHtml` only for the routes that
 * actually have a translation.
 */
export interface HomeStrings {
  title: string;
  h1: string;
  introHtml: string;
  navHeading: string;
  navHtml: string;
  chatHeading: string;
  chatHtml: string;
  startingHeading: string;
  startingIntro: string;
  groups: Array<{ id: string; heading: string; html: string }>;
  statsHeading: string;
  statsIntro: string;
  /** One line under the starting-points heading, linking the takeaways FAQ. */
  takeawaysHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
  /** Home page concept map: node labels are looked up by concept slug. */
  conceptMap: {
    title: string;
    desc: string;
    navLabel: string;
    center: string;
    nodes: Record<string, string>;
  };
}

const zhHant: HomeStrings = {
  title: '首頁',
  h1: '教育中的人工智慧知識庫',
  introHtml: `歡迎來到教育中的人工智慧知識庫，這是一個關於<a href="/aied/concepts/ai-education/">教育中的人工智慧</a>的免費公共領域資源，面向從事教學、學習、設計或管理工作的人。它彙整並綜合了近期的開放取用教育研究。頁面由 AI 代理撰寫與更新，並由網站開發者提供編輯指導。`,
  navHeading: '在站內瀏覽',
  navHtml: `在左側邊欄瀏覽依主題分組的索引，開啟<a href="/aied/concepts/">概念索引</a>，或<a href="/aied/search">搜尋</a>某個主題。文章頁面把一篇論文濃縮為研究目的、方法與發現；概念頁面彙整研究對某個概念的論述，並連結到其依據的研究。若想從問題著手，<a href="/aied/faq">常見問題</a>涵蓋訪客最先提出的問題，例如課程的人工智慧政策或是否該使用 AI 偵測工具。若想從工具著手，<a href="/aied/resources">資源頁面</a>列出免費工具與資料集，並標明每一項的製作者與費用。上方的概念圖把這個領域分為十二個主題，並以<a href="/aied/concepts/ai-education/">教育中的人工智慧</a>為中心節點。`,
  chatHeading: '與知識庫對話',
  chatHtml: `整個知識庫也以機器可讀的檔案發布，因此你可以把 AI 聊天機器人或代理指向它，得到引用相關頁面的答案。<a href="/aied/ai">prompt 在這裡</a>。新增頁面會進入<a href="/aied/journal">日誌</a>，其中有 <a href="/aied/rss.xml">RSS 訂閱</a>。每週電子報<a href="/aied/news/">AIEd Research Weekly Update</a>說明這些新增內容對教師、開發者、研究者與管理者意味著什麼。離線閱讀可下載 <a href="/aied/aied.epub">EPUB</a> 或 <a href="/aied/aied.pdf">PDF</a>。`,
  startingHeading: '依讀者推薦的入門概念',
  startingIntro: '請從符合你角色的分組開始。',
  groups: [
    {
      id: 'essential-concepts',
      heading: '核心概念',
      html: `<a href="/aied/concepts/ai-literacy/">人工智慧素養</a>、<a href="/aied/concepts/misconceptions/">關於 AI 的常見誤解</a>、<a href="/aied/concepts/agentic-ai/">代理式 AI</a>、<a href="/aied/concepts/cognitive-offloading/">認知卸載</a>，以及<a href="/aied/concepts/interpreting-and-applying-aied-research/">如何解讀與應用這些研究</a>，包括為什麼單一研究很少能為一個問題下定論。<a href="/aied/concepts/">完整清單</a>涵蓋所有主題。`,
    },
    {
      id: 'instructors',
      heading: '授課教師',
      html: `<a href="/aied/concepts/teacher-role/">教師角色的轉變</a>、<a href="/aied/concepts/learning-design/">學習設計</a>、<a href="/aied/concepts/assessment/">評量</a>、<a href="/aied/concepts/feedback/">回饋</a>、<a href="/aied/concepts/academic-integrity/">學術倫理</a>、<a href="/aied/concepts/framing-ai-use-for-students/">如何向學生說明 AI 的使用</a>以及<a href="/aied/concepts/reducing-ai-misuse/">減少誤用</a>。若要了解特定學科的工具與案例，見<a href="/aied/concepts/discipline-specific-aied/">你所在學科中的人工智慧</a>。`,
    },
    {
      id: 'developers',
      heading: '開發者',
      html: `<a href="/aied/concepts/educational-technology-developers/">為教育而開發</a>、<a href="/aied/concepts/ai-technologies/">底層技術</a>、<a href="/aied/concepts/intelligent-tutoring/">智慧型輔導</a>、<a href="/aied/concepts/multimodal/">多模態 AI</a>、<a href="/aied/concepts/student-modeling/">學習者建模</a>，以及<a href="/aied/concepts/llm-training-and-fine-tuning/">為教學訓練與調整模型</a>。`,
    },
    {
      id: 'administrators',
      heading: '管理者',
      html: `<a href="/aied/concepts/administrator/">管理者的角色</a>、<a href="/aied/concepts/governance/">AI 治理</a>、<a href="/aied/concepts/educational-policy-ai/">機構政策</a>、<a href="/aied/concepts/legal-issues-and-risks/">法律問題與風險</a>，以及<a href="/aied/concepts/change-management/">變革管理</a>。`,
    },
    {
      id: 'researchers',
      heading: '研究者',
      html: `<a href="/aied/concepts/research-methods-aied/">AIED 研究方法</a>、<a href="/aied/concepts/theories-and-frameworks/">理論與架構</a>、<a href="/aied/concepts/ai-ed-evaluation/">如何評鑑一項教育中的人工智慧介入</a>、<a href="/aied/concepts/educational-measurement/">教育測量</a>、<a href="/aied/concepts/learning-gains/">學習增益的測量</a>，以及<a href="/aied/concepts/limitations-in-aied-research/">這套證據基礎普遍存在的限制</a>。`,
    },
  ],
  statsHeading: '知識庫包含什麼',
  statsIntro:
    '每個頁面都標有日期，下方的計數反映目前發布的內容；清單末尾的「最後更新」日期是最近一次編輯。',
  conceptMap: {
    title: '教育中的人工智慧概念圖',
    desc:
      '一張以教育中的人工智慧為中心的輻射狀概念圖，連接十二個頂層概念：' +
      '建模、學習、公平性、回饋、AI 素養、評量、學科、教學法、' +
      '倫理、技術、評鑑與研究。',
    navLabel: '教育中的人工智慧概念',
    center: '教育中的人工智慧',
    nodes: {
      'student-modeling': '建模',
      'learning-theories': '學習',
      'equity-in-ai-education': '公平性',
      feedback: '回饋',
      'ai-literacy': 'AI 素養',
      assessment: '評量',
      'discipline-specific-aied': '學科',
      pedagogy: '教學法',
      ethics: '倫理',
      'ai-technologies': '技術',
      'ai-ed-evaluation': '評鑑',
      'research-methods-aied': '研究',
    },
  },
  takeawaysHtml:
    `最快入口：<a href="/aied/faqs/takeaways/">研究帶來的主要心得</a>——依你的角色，該做些什麼不同的事。`,
  toc: [
    { text: '在站內瀏覽', slug: 'navigating-the-site', depth: 2 },
    { text: '與知識庫對話', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: '依讀者推薦的入門概念', slug: 'starting-points', depth: 2 },
    { text: '核心概念', slug: 'essential-concepts', depth: 3 },
    { text: '授課教師', slug: 'instructors', depth: 3 },
    { text: '開發者', slug: 'developers', depth: 3 },
    { text: '管理者', slug: 'administrators', depth: 3 },
    { text: '研究者', slug: 'researchers', depth: 3 },
    { text: '知識庫包含什麼', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default zhHant;
