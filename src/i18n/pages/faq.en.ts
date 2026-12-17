/**
 * Copy for the FAQ index page (`/aied/faq`). The questions themselves come from
 * the `faqs` collection.
 */
export interface FaqStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraph. May contain inline HTML and links. */
  introHtml: string;
  /** Second intro paragraph, pointing at the bring-your-own-assistant page. */
  assistantHtml: string;
  /** Shown when the collection is empty. */
  empty: string;
  /** Labels for the searchable, filterable FAQ index. Other locales fall back to shared chrome strings. */
  listUi?: {
    search: string;
    browseCategory: string;
    all: string;
    sort: string;
    sortImportance: string;
    sortAudience: string;
    sortTitle: string;
    sortRecent: string;
    showing: string;
    noResults: string;
    clear: string;
    moreQuestions: string;
  };
  /**
   * Optional localized labels for the FAQ index sections, keyed by the English
   * heading from src/data/faqIndex.ts. A locale without an entry falls back to the
   * English heading, which is the site's usual rule for an untranslated heading.
   */
  sectionHeadings?: Record<string, string>;
  /** Optional localized section blurbs, keyed the same way. */
  sectionBlurbs?: Record<string, string>;
}

const en: FaqStrings = {
  title: 'FAQ',
  h1: 'Frequently Asked Questions',
  introHtml:
    'Common questions about <strong>AI in education</strong>: what the research says, and how educators can put that evidence into practice. Each answer connects to the relevant <a href="/aied/concepts/">concepts</a> and articles for deeper reading.',
  assistantHtml:
    'Have another question? Use the <a href="/aied/ai">Use This Knowledge Base with Your Own AI Assistant</a> page to ask an AI assistant grounded in the full catalog.',
  empty: 'No FAQs yet.',
  listUi: {
    search: 'Search questions',
    browseCategory: 'Filter by category',
    all: 'All',
    sort: 'Sort by',
    sortImportance: 'Importance',
    sortAudience: 'Audience',
    sortTitle: 'Title (A–Z)',
    sortRecent: 'Recently added',
    showing: 'Showing {shown} of {total}',
    noResults: 'No questions found.',
    clear: 'Clear filters',
    moreQuestions: 'More questions',
  },
};

export default en;