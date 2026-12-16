/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
export interface ResourcesStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraphs, in order. May contain inline HTML. */
  introHtml: string[];
  /** Shown when the collection is empty. */
  empty: string;
  /** Group heading per `resource_type` slug. */
  groupLabels: Record<string, string>;
  /** Labels for the searchable, sortable resource list. */
  listUi: {
    search: string;
    all: string;
    cost: string;
    free: string;
    freeAccount: string;
    freemium: string;
    openness: string;
    open: string;
    notOpen: string;
    openSource: string;
    openLicensed: string;
    sort: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const zhHant: ResourcesStrings = {
  title: '資源',
  h1: '免費工具與資源',
  introHtml: [
    '這裡匯集了一組精心挑選、面向教育中人工智慧的免費工具、資料集、評量工具與檔案格式：都是今天就能使用的東西，而不是需要先讀一遍的研究。它們大多由教育工作者、教學設計者、圖書館員與研究者製作，其中許多是由並非專業開發者的人借助 AI 完成。',
    '這裡的內容並非全都是互動式的。除了瀏覽器工具與 AI 輔導工具，還有現成的 prompt 庫、課堂活動集、簡報與政策文件、評量工具，以及開放的檔案格式。每一筆項目都連結到介紹該工具的頁面：它由誰製作、屬於哪一類東西、原始碼是否開放、費用是多少，以及連結最後一次查核的時間。',
    '每一筆項目都會連結到本站無法控制的外部網站，這些連結會定期查核；每個頁面都會顯示連結最後確認的日期。如果某個工具已經遷移、已經關閉，或者本該在這裡卻遺漏了，請在程式碼儲存庫上<a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">提出一個 issue</a>。',
  ],
  empty: '尚無資源。',
  groupLabels: {
    application: '應用',
    'ai tutor': 'AI 輔導工具',
    'custom app builder': 'AI 應用與教學資源產生工具（支援 RAG）',
    'agent skill': '代理技能',
    'developer tool': '開發者與伺服器工具',
    'prompt or gem library': 'prompt 資源庫',
    'collection of tools': '工具合集',
    'app gallery': '課堂應用展示',
    'collection of activities': '活動合集',
    'assessment instrument': '評量與回饋工具',
    'open format or specification': '開放格式與規範',
    'research collection': '研究與證據',
    'ebook or guide': '電子書與指南',
    'case study collection': '案例合集',
    'dataset or benchmark': '資料集與基準',
  },
  listUi: {
    search: '搜尋資源',
    all: '全部',
    cost: '費用',
    free: '免費',
    freeAccount: '有帳戶時免費',
    freemium: '免費增值',
    openness: '開放程度',
    open: '開源或開放授權',
    notOpen: '不開放',
    openSource: '開源',
    openLicensed: '開放授權',

    sort: '排序方式',
    sortName: '名稱 (A–Z)',
    sortUpdated: '最近更新',
    showing: '顯示 {shown}／{total}',
    noResults: '找不到資源。',
    clear: '清除篩選',
  },
};

export default zhHant;
