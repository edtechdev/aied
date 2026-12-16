/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
export interface ResourcesStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraphs, in order. May contain inline HTML. */
  introHtml: string[];
  /** Shown when the collection is empty. */
  empty: string;
  /** Group heading per `resource_type` slug. */
  groupLabels: Record<string, string>;
  /** Labels for the searchable, sortable resource list. */
  listUi: {
    search: string;
    all: string;
    cost: string;
    free: string;
    freeAccount: string;
    freemium: string;
    openness: string;
    open: string;
    notOpen: string;
    openSource: string;
    openLicensed: string;
    sort: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const en: ResourcesStrings = {
  title: 'Resources',
  h1: 'Free Tools and Resources',
  introHtml: [
    'A curated set of free tools, collections, instruments and formats for AI in education: practical things you can use today, alongside research collections, evidence maps and benchmarks for educational researchers. Most are made by educators, instructional designers, librarians and researchers, and many were built with AI help by people who are not professional developers.',
    'Not everything here is interactive. Alongside browser tools and AI tutors there are libraries of ready-made prompts, collections of classroom activities, briefing and policy documents, assessment instruments, and open file formats. Each entry links to a page about the tool: who made it, what kind of thing it is, whether the source code is open, what it costs, and when its link was last checked.',
    'Every entry links to an external site this knowledge base does not control, and the links are checked periodically; each page shows the date its link was last confirmed. If a tool has moved, closed down, or is missing and should be here, <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">open an issue</a> on the repository.',
  ],
  empty: 'No resources yet.',
  groupLabels: {
    application: 'Applications',
    'ai tutor': 'AI tutors',
    'custom app builder': 'AI app and learning-material builders (with RAG)',
    'agent skill': 'Agent skills',
    'developer tool': 'Developer and server tools',
    'prompt or gem library': 'Prompt libraries',
    'collection of tools': 'Collections of tools',
    'app gallery': 'Classroom app galleries',
    'collection of activities': 'Collections of activities',
    'assessment instrument': 'Assessment and feedback tools',
    'open format or specification': 'Open formats and specifications',
    'research collection': 'Research and evidence',
    'ebook or guide': 'Ebooks and guides',
    'case study collection': 'Case study collections',
    'dataset or benchmark': 'Datasets and benchmarks',
  },
  listUi: {
    search: 'Search resources',
    all: 'All',
    cost: 'Cost',
    free: 'Free',
    freeAccount: 'Free with account',
    freemium: 'Freemium',
    openness: 'Openness',
    open: 'Open source or openly licensed',
    notOpen: 'Not open',
    openSource: 'Open source',
    openLicensed: 'Openly licensed',

    sort: 'Sort by',
    sortName: 'Name (A–Z)',
    sortUpdated: 'Recently updated',
    showing: 'Showing {shown} of {total}',
    noResults: 'No resources found.',
    clear: 'Clear filters',
  },
};

export default en;