/**
 * Copy for the concept index page (`/aied/concepts/`). The concepts themselves
 * come from src/data/conceptIndex.ts, and the strand headings and blurbs are
 * generated from concepts.registry.yaml, so none of that list is repeated here.
 */
export interface ConceptsStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** What this page is and what a concept page holds. May contain inline HTML. */
  introHtml: string;
  /** Other ways into the knowledge base, and the offline editions. */
  browseHtml: string;
  /** Count line above the sections. `{count}` and `{strands}` are substituted. */
  countTemplate: string;
  /**
   * The one-sentence description under each section heading, keyed by the
   * section's English heading as it appears in src/data/conceptIndex.ts.
   * Sections with no blurb are omitted.
   */
  strandBlurbs: Record<string, string>;
  /** Shown when the registry yields no concepts. */
  empty: string;
}

const zhHant: ConceptsStrings = {
  title: '概念',
  h1: '概念',
  introHtml:
    '本站所有概念頁面，依左側邊欄的相同主題排列。每個頁面說明 AI 與教育中的一個概念是什麼意思、研究發現了什麼，以及依據哪些研究。<a href="/aied/concepts/ai-education/">教育中的人工智慧</a>是把它們串連起來的總主題。',
  browseHtml:
    '概念頁面也提供 <a href="/aied/aied.epub">EPUB</a> 或 <a href="/aied/aied.pdf">PDF</a> 版本，便於離線閱讀。若想從一個問題、一篇論文、一項工具、一次搜尋或你自己的助理著手，請改看<a href="/aied/faq">常見問題</a>、<a href="/aied/journal">日誌</a>、<a href="/aied/resources">資源</a>、<a href="/aied/search">搜尋</a>或<a href="/aied/ai">AI 頁面</a>。',
  countTemplate: '{count} 個概念頁面，分為 {strands} 個主題。',
  strandBlurbs: {
    'Foundations of AI in education':
      '對整個領域的總體概覽：教育中的人工智慧是什麼、它如何演變，以及形塑其餘每個主題的貫穿性議題（人工智慧素養、人機協作、能動性）。',
    'Learning and instruction':
      '人工智慧如何支援學習與教學，透過它所處的教學法、學習理論與面向學習者的歷程來發揮作用。',
    'Technologies and techniques':
      '技術層面：支撐教育技術的人工智慧模型與方法，以及建立在其上的學習者建模與輔導系統。',
    'AI in the disciplines':
      '人工智慧如何應用於各學科與各教育階段：本領域的學科涵蓋範圍。',
    'Assessment and measurement':
      '人工智慧既評量學習者，也重塑我們評鑑人工智慧系統及其影響的方式。',
    'Equity, ethics, and responsible use':
      '公平、近用與責任是教育中人工智慧的核心。',
  },
  empty: '尚無概念頁面。',
};

export default zhHant;
