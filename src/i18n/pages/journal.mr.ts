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

const mr: JournalStrings = {
  title: 'जर्नल',
  h1: 'जर्नल',
  introTemplate:
    'ज्ञानकोशातील सर्व {articles} लेख, {concepts} संकल्पना, {faqs} सामान्य प्रश्न व {resources} संसाधने यांची उलट-कालक्रमानुसार अनुक्रमणिका. याच नवीन भर घालण्याचा साप्ताहिक सारांश <a href="/aied/news/">AIEd Research Weekly Update</a> मध्ये दिला जातो. {rss}',
  rssLabel: 'नवीनतम भर घालण्यासाठी RSS फीडची सदस्यता घ्या.',
  pageSingular: 'पान',
  pagePlural: 'पाने',
};

export default mr;
