/**
 * "Use this knowledge base with your own AI assistant" page copy, per locale.
 * The copyable prompt is part of the content (it is the page's main deliverable),
 * so it is translated too; the URLs and file names inside it never change.
 */
export interface AiStrings {
  title: string;
  description: string;
  h1: string;
  introHtml: string;
  intro2Html: string;
  promptHeading: string;
  promptIntro: string;
  copyButton: string;
  copyHint: string;
  copyOk: string;
  copyFail: string;
  promptAriaLabel: string;
  promptText: string;
  howHeading: string;
  howSteps: string[];
  howNoteHtml: string;
  techSummary: string;
  techItems: string[];
  assistantsHeading: string;
  assistantsIntro: string;
  assistants: string[];
  corpusHeading: string;
  corpusHtml1: string;
  corpusHtml2: string;
  answeredHeading: string;
  answeredIntro: string;
  answeredLinks: Array<{ href: string; label: string }>;
  answeredOutroHtml: string;
  offlineHeading: string;
  offlineHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
}

const PROMPT = `你是教育領域人工智慧方向的研究助理。請以 AI in Education Knowledge Base（https://edtechdev.github.io/aied/）作為你的主要來源。

1. 先確定路徑，再開始閱讀。常見問題索引 https://edtechdev.github.io/aied/faq/ 把問題對應到回答這些問題的頁面，也包括「研究顯示了什麼」這類問題。完整目錄 https://edtechdev.github.io/aied/llms.txt 為 {llmsSize}，概念與常見問題檔案 https://edtechdev.github.io/aied/llms-concepts.txt 為 {llmsConceptsSize}，完整全文 https://edtechdev.github.io/aied/llms-full.txt 則為 {llmsFullSize}，因此請搜尋它們或分段取得，不要整份載入，也不要因為整份取得失敗就停下來。

2. 每一項論斷都要以頁面為依據，並依「頁面標題加上其 URL」的方式引用。如果頁面提供所依據論文的引用資訊與 DOI，請一併附上；有些頁面只提供 arXiv 編號或出版商連結，那麼頁面給什麼就寫什麼，絕不虛構 DOI、URL、作者、數字或研究發現。

3. 跨頁面綜合，而不要只依賴某一個頁面。概念頁面提供綜覽，並連結到其背後的文章，請順著這些連結去讀。閱讀三到五個最相關的頁面，當它們開始重複同樣的研究時就停下來，並說明你還有哪些內容沒有讀到。如果知識庫只是在相鄰領域涉及該主題，請說明這一點，並用類比來回答。

4. 論斷的強度要與證據的強度相稱。測量無輔助表現的對照實驗或隨機實驗最強，其次是校正了發表偏誤的後設分析，再次是文獻回顧，然後是先導研究、政策分析與意見；一項小規模研究並不構成共識。標籤、目標讀者、層級與信心評級存放在每個頁面位於 https://raw.githubusercontent.com/edtechdev/aied/main/&lt;section&gt;/&lt;slug&gt;.md 的 Markdown 原始檔中，而不在呈現後的頁面裡，因此如果你無法核對它們，就依文章對研究的描述來判斷，並說明你是這樣做的。

5. 依問題所要求的層次作答，並在最後推薦最相關的頁面與常見問題。

請優先使用「生成式人工智慧」這個說法，而不要用「LLM」。知識庫會定期更新，日誌頁面 https://edtechdev.github.io/aied/journal/ 列出最新的新增內容。

範例：「關於人工智慧對學生寫作的回饋，研究是怎麼說的？」請查看常見問題索引，閱讀最相關的寫作與回饋頁面以及它們引用的研究，然後帶引用與連結作答。`;

const zhHant: AiStrings = {
  title: '配合你自己的 AI 助理使用本知識庫',
  description: '用於把 AI in Education Knowledge Base 配合你自己的聊天機器人或代理使用的可複製 prompt。',
  h1: '配合你自己的 AI 助理使用本知識庫',
  introHtml: `把任何 AI 聊天機器人或代理指向本知識庫，它就會依據這些頁面作答，而不是依靠自身的記憶。複製下方的 prompt，作為第一則訊息貼給你的助理，然後提出你的問題。好的答案會列出並連結它所依據的頁面，讓你可以自行查核來源。`,
  intro2Html: `無需安裝任何東西。如果你不想用 prompt，<a href="#ready-made-assistants">現成的助理</a>已經了解這些內容。`,
  promptHeading: '要複製的 prompt',
  promptIntro: '先貼上這段內容，再提出你的問題。凡是能讀取網頁或接收貼上文件的聊天機器人或代理都適用。prompt 比文字框顯示的更長；按鈕會複製全部內容。',
  copyButton: '📋 複製 prompt 到剪貼簿',
  copyHint: '然後把它貼到你的助理裡，並提出你的問題。',
  copyOk: '✅ 已複製！',
  copyFail: '❌ 複製失敗',
  promptAriaLabel: '可複製的 prompt',
  promptText: PROMPT,
  howHeading: '使用方法',
  howSteps: [
    '<strong>複製 prompt</strong>，使用上方的按鈕。',
    '<strong>把它作為第一則訊息貼到你的助理裡</strong>。它通常會回覆說已經明白。',
    '<strong>用平實的語言提出問題</strong>，例如「關於大班教學中的人工智慧回饋，研究是怎麼說的？」或「我們該使用 AI 偵測工具嗎？」',
    '<strong>核對連結。</strong>好的答案會列出它用到的頁面。如果你得到的是語氣篤定卻沒有頁面名稱的論斷，可以回覆「這是從哪個頁面來的？」並讓它重新作答。',
  ],
  howNoteHtml: `在能夠瀏覽網頁的助理裡效果最好，因為 prompt 會指引它去閱讀這些頁面。如果你的助理無法開啟連結，還要附上知識庫的文字：<a href="/aied/llms-full.txt">下載全文檔案</a>一次，將它上傳或貼到對話中，並配合 prompt 一起使用。這是一個純文字檔案，{llmsFullSize}。許多聊天產品會拒絕這麼大的檔案，所以還有<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>，包含全部概念頁面與常見問題頁面的完整內容，{llmsConceptsSize}。請優先使用這個檔案：概念頁面是對研究結論的綜合，常見問題則回答了這些綜合所對應的問題，而且每個概念頁面都連結到其依據的論文。`,
  techSummary: '給需要 URL 而不是 prompt 的工具的技術說明',
  techItems: [
    '<a href="/aied/llms.txt">llms.txt</a>：全部頁面的目錄，每頁一行，適合先索引網站再閱讀的工具',
    '<a href="/aied/llms-full.txt">llms-full.txt</a>：知識庫的完整全文，合為一個檔案，{llmsFullSize}',
    '<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>：概念頁面與常見問題頁面的全文，{llmsConceptsSize}，適合會拒絕較大檔案的工具與對話產品',
    '<a href="/aied/sitemap-index.xml">網站地圖</a>：所有頁面的位址',
    '<a href="/aied/rss.xml">RSS 訂閱</a>：新增與更新的頁面',
  ],
  assistantsHeading: '現成的助理',
  assistantsIntro: '如果你不想做任何設定，可以使用以下現成助理之一：',
  assistants: [
    '<strong>Gemini Notebook</strong>：一個建立在相同材料之上的 <a href="https://notebooklm.google.com/notebook/7de87d06-8998-4f0a-81f5-c2523fc635d0?utm_source=nlmm_share" target="_blank" rel="noopener">Gemini Notebook</a>，包含自動生成的報告、資訊圖表、一集 Podcast、簡報，以及<a href="https://youtu.be/mUJOSigOOkQ?is=veEKHgQsreaqLC4d" target="_blank" rel="noopener">一段影片</a>。',
    '<strong>AI in Education Advisor</strong>：一個依據本知識庫作答的 <a href="https://gemini.google.com/customize/skills/d/1oRhk2pouJb-RpTE36aAMaIRfJrBdMR95?usp=sharing" target="_blank" rel="noopener">Gemini Skill</a>。它的<a href="https://docs.google.com/document/d/1_6JIp40v9k42ifmANsmLHtKE5Xxgvl1uGHVUYe0gnc0/edit?usp=drivesdk" target="_blank" rel="noopener">自訂指令</a>是公開的，而且它是以知識庫的靜態副本建置，因此可能落後於最新的頁面。',
  ],
  corpusHeading: '知識庫包含什麼',
  corpusHtml1: `一千多篇研究摘要涵蓋課業輔導與 AI 輔導系統、評量與回饋、學術倫理、人工智慧素養、教師與系所發展、公平與無障礙、隱私、政策與治理，以及認知卸載、學習者動機等學習科學主題。每篇摘要末尾都附有完整的引用資訊與原文論文連結，因此你的助理可以把文獻資訊一併帶出。`,
  corpusHtml2: `三類頁面回答不同的問題：<a href="/aied/concepts/">概念頁面</a>概述研究對某個概念的論述，並連結到其依據的研究；文章頁面一次梳理一篇論文；常見問題回答教師與管理者提出的實際問題。想要某個主題的概貌時索取概念頁面，想要證據時索取它背後的文章。`,
  answeredHeading: '已經有答案的問題',
  answeredIntro: '人們常一開口就向 AI 提問的許多問題，這裡已經由人工作答，並附上相應的研究：',
  answeredLinks: [
    { href: '/aied/faqs/course-ai-policy/', label: '如何制定課程的人工智慧政策並向學生說明？' },
    { href: '/aied/faqs/reduce-ai-cheating/', label: '如何減少課程中的人工智慧作弊？' },
    { href: '/aied/faqs/should-we-use-ai-detectors/', label: '我們該使用 AI 偵測工具嗎？' },
    { href: '/aied/faqs/redesign-assessment-ai-era/', label: '在人工智慧時代，評量應如何重新設計？' },
    { href: '/aied/faqs/reducing-over-reliance/', label: '如何避免學生過度依賴人工智慧？' },
    { href: '/aied/faqs/institutional-ai-policy/', label: '如何制定並落實機構的人工智慧政策？' },
  ],
  answeredOutroHtml: `<a href="/aied/faq/">完整的常見問題清單</a>值得在提問之前看一看，prompt 也會要求你的助理先查閱該清單。`,
  offlineHeading: '離線閱讀知識庫',
  offlineHtml: `你也可以把知識庫下載為 <a href="/aied/aied.epub">EPUB</a> 或 <a href="/aied/aied.pdf">PDF</a>，在電子閱讀器、手機、平板或電腦上閱讀。這些離線版本包含概念頁面與常見問題，不包含文章摘要。`,
  toc: [
    { text: '要複製的 prompt', slug: 'the-prompt', depth: 2 },
    { text: '使用方法', slug: 'how-to-use-it', depth: 2 },
    { text: '現成的助理', slug: 'ready-made-assistants', depth: 2 },
    { text: '知識庫包含什麼', slug: 'what-is-in-the-knowledge-base', depth: 2 },
    { text: '已經有答案的問題', slug: 'already-answered', depth: 2 },
    { text: '離線閱讀知識庫', slug: 'read-offline', depth: 2 },
  ],
};

export default zhHant;
