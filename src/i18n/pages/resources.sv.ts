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
    browseCategory: string;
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
    sortAdded: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const sv: ResourcesStrings = {
  title: 'Resurser',
  h1: 'Kostnadsfria verktyg och resurser',
  introHtml: [
    'Ett utvalt set av kostnadsfria verktyg, samlingar, instrument och format för AI i utbildningen: saker du kan använda redan i dag, snarare än forskning du måste läsa först. De är tillverkade mest av lärare, utbildningsdesigners, bibliotekarier och forskare, och många byggdes med AI-stöd av personer som inte är professionella utvecklare.',
  ],
  empty: 'Inga resurser ännu.',
  groupLabels: {
    application: 'Applikationer',
    'ai tutor': 'AI-handledare',
    'custom app builder': 'AI-app- och lärmaterialbyggare (med RAG)',
    'agent skill': 'Agentfärdigheter',
    'developer tool': 'Utvecklar- och serververktyg',
    'prompt or gem library': 'Promptbibliotek',
    'collection of tools': 'Samlingar av verktyg',
    'app gallery': 'Gallerier med klassrumsappar',
    'collection of activities': 'Samlingar av aktiviteter',
    'assessment instrument': 'Verktyg för bedömning och återkoppling',
    'open format or specification': 'Öppna format och specifikationer',
    'research collection': 'Forskning och evidens',
    'ebook or guide': 'E-böcker och guider',
    'case study collection': 'Samlingar av fallstudier',
    'dataset or benchmark': 'Datamängder och riktmärken',
  },
  listUi: {
    search: 'Sök resurser',
    browseCategory: 'Kategorier',
    all: 'Alla',
    cost: 'Kostnad',
    free: 'Gratis',
    freeAccount: 'Gratis med konto',
    freemium: 'Freemium',
    openness: 'Öppenhet',
    open: 'Öppen källkod eller öppen licens',
    notOpen: 'Inte öppen',
    openSource: 'Öppen källkod',
    openLicensed: 'Öppen licens',

    sort: 'Sortera efter',

    sortAdded: 'Nyligen tillagda',
    sortName: 'Namn (A–Z)',
    sortUpdated: 'Senast uppdaterade',
    showing: 'Visar {shown} av {total}',
    noResults: 'Inga resurser hittades.',
    clear: 'Rensa filter',
  },
};

export default sv;
