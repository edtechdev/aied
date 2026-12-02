/**
 * Copy for the journal page (`/aied/journal`): a reverse-chronological index of
 * everything added to the knowledge base. The entries come from the content
 * collections; the counts, labels and RSS line are here.
 */
export interface JournalStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /**
   * Intro sentence. `{articles}`, `{concepts}`, `{faqs}` and `{resources}` are
   * replaced with the current counts and `{rss}` with the feed link, so a
   * translation can put them in its own word order.
   */
  introTemplate: string;
  /** Text of the link to the RSS feed. */
  rssLabel: string;
  /** Word after a count of 1, e.g. "1 page". */
  pageSingular: string;
  /** Word after any other count, e.g. "12 pages". */
  pagePlural: string;
}

const zhHant: JournalStrings = {
  title: '日誌',
  h1: '日誌',
  introTemplate:
    '本知識庫全部 {articles} 篇文章、{concepts} 個概念、{faqs} 條常見問題與 {resources} 項資源，由新到舊排列的索引。同樣的新增內容每週在<a href="/aied/news/">AIEd Research Weekly Update</a>中彙整。{rss}',
  rssLabel: '訂閱 RSS，取得最新新增內容。',
  pageSingular: '個頁面',
  pagePlural: '個頁面',
};

export default zhHant;
