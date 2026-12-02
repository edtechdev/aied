/**
 * Search page copy, per locale. The filter-bar labels are translated; the facet
 * values that come from the content (disciplines, levels, concept slugs) are
 * content, not chrome, so they stay as authored on the (English) page they
 * describe — the convention for untranslated content.
 */
export interface SearchStrings {
  title: string;
  h1: string;
  intro: string;
  corpusIntro: string;
  placeholder: string;
  filterLabels: {
    page_type: string;
    discipline: string;
    level: string;
    audience: string;
    research_method: string;
    page_kind: string;
  };
}

const zhHant: SearchStrings = {
  title: '搜尋',
  h1: '搜尋',
  intro: '在文章與概念中搜尋。用篩選器縮小結果範圍。',
  corpusIntro:
    '知識庫中的所有內容都可以搜尋，包括常見問題頁面與免費工具與資源頁面。它目前包含：',
  placeholder: '搜尋文章、概念與常見問題……',
  filterLabels: {
    page_type: '類型',
    discipline: '學科',
    level: '階段',
    audience: '目標讀者',
    research_method: '研究設計',
    page_kind: '頁面類別',
  },
};

export default zhHant;
