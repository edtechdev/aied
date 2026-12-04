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

const ta: JournalStrings = {
  title: 'இதழ்',
  h1: 'இதழ்',
  introTemplate:
    'அறிவுத் தளத்தில் உள்ள அனைத்து {articles} கட்டுரைகள், {concepts} கருத்துகள், {faqs} அடிக்கடி கேட்கப்படும் கேள்விகள் மற்றும் {resources} வளங்களின் தலைகீழ் காலவரிசைப் பட்டியல். இதே சேர்ப்புகள் ஒவ்வொரு வாரமும் <a href="/aied/news/">AIEd Research Weekly Update</a> செய்திமடலில் சுருக்கமாக வழங்கப்படுகின்றன. {rss}',
  rssLabel: 'சமீபத்திய சேர்ப்புகளுக்கான RSS ஊட்டத்திற்குச் சந்தா சேருங்கள்.',
  pageSingular: 'பக்கம்',
  pagePlural: 'பக்கங்கள்',
};

export default ta;
