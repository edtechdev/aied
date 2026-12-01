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

const sw: JournalStrings = {
  title: 'Jarida',
  h1: 'Jarida',
  introTemplate:
    'Fahirisi ya makala {articles}, dhana {concepts}, FAQ {faqs} na rasilimali {resources} katika hifadhi ya maarifa, zilizopangwa kuanzia jipya hadi ya zamani. Nyongeza hizo hizo hufupishwa kila wiki katika <a href=\"/aied/news/\">AIEd Research Weekly Update</a>. {rss}',
  rssLabel: 'Jisajili kwenye mlisho wa RSS kupata nyongeza mpya.',
  pageSingular: 'ukurasa',
  pagePlural: 'kurasa',
};

export default sw;
