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

const fa: JournalStrings = {
  title: 'ژورنال',
  h1: 'ژورنال',
  introTemplate:
    'نمایهٔ معکوس زمانی همهٔ {articles} مقاله، {concepts} مفهوم، {faqs} پرسش متداول و {resources} منبع در پایگاه دانش. همین افزوده‌ها هر هفته در <a href="/aied/news/">به‌روزرسانی هفتگی پژوهش‌های AIEd</a> خلاصه می‌شوند. {rss}',
  rssLabel: 'برای دریافت تازه‌ترین افزوده‌ها در خوراک RSS مشترک شوید.',
  pageSingular: 'صفحه',
  pagePlural: 'صفحه',
};

export default fa;
