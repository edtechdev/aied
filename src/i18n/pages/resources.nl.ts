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

const nl: ResourcesStrings = {
  title: 'Bronnen',
  h1: 'Gratis tools en bronnen',
  introHtml: [
    'Een samengestelde verzameling gratis tools, collecties, instrumenten en formaten voor AI in het onderwijs: dingen die je vandaag kunt gebruiken, in plaats van onderzoek dat je eerst moet lezen. Ze zijn grotendeels gemaakt door docenten, ontwerpers van onderwijs, bibliothecarissen en onderzoekers, en veel ervan zijn met hulp van AI gebouwd door mensen die geen professionele ontwikkelaars zijn.',
  ],
  empty: 'Nog geen bronnen.',
  groupLabels: {
    application: 'Applicaties',
    'ai tutor': 'AI-tutoren',
    'custom app builder': 'AI-app- en lesmateriaal-builders (met RAG)',
    'agent skill': 'Agentvaardigheden',
    'developer tool': 'Ontwikkelaars- en servertools',
    'prompt or gem library': 'Promptbibliotheken',
    'collection of tools': 'Collecties met tools',
    'app gallery': 'Galerijen met klasapplicaties',
    'collection of activities': 'Collecties met activiteiten',
    'assessment instrument': 'Instrumenten voor beoordeling en feedback',
    'open format or specification': 'Open formaten en specificaties',
    'research collection': 'Onderzoek en bewijs',
    'ebook or guide': 'E-books en gidsen',
    'case study collection': 'Collecties met casestudy\'s',
    'dataset or benchmark': 'Datasets en benchmarks',
  },
  listUi: {
    search: 'Bronnen zoeken',
    browseCategory: 'Categorieën',
    all: 'Alle',
    cost: 'Kosten',
    free: 'Gratis',
    freeAccount: 'Gratis met account',
    freemium: 'Freemium',
    openness: 'Openheid',
    open: 'Open source of open licentie',
    notOpen: 'Niet open',
    openSource: 'Open source',
    openLicensed: 'Open licentie',

    sort: 'Sorteren op',

    sortAdded: 'Nieuw toegevoegd',
    sortName: 'Naam (A–Z)',
    sortUpdated: 'Onlangs bijgewerkt',
    showing: '{shown} van {total} weergegeven',
    noResults: 'Geen bronnen gevonden.',
    clear: 'Filters wissen',
  },
};

export default nl;
