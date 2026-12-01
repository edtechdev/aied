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

const de: JournalStrings = {
  title: 'Journal',
  h1: 'Journal',
  introTemplate:
    'Chronologisch absteigender Index aller {articles} Artikel, {concepts} Konzepte, {faqs} FAQs und {resources} Ressourcen in der Wissensbasis. Dieselben Ergänzungen werden wöchentlich im <a href="/aied/news/">AIEd Research Weekly Update</a> zusammengefasst. {rss}',
  rssLabel: 'Den RSS-Feed abonnieren, um die neuesten Ergänzungen zu verfolgen.',
  pageSingular: 'Seite',
  pagePlural: 'Seiten',
};

export default de;