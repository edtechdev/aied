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

const da: ResourcesStrings = {
  title: 'Ressourcer',
  h1: 'Gratis værktøjer og ressourcer',
  introHtml: [
    'En kurateret samling af gratis værktøjer, samlinger, instrumenter og formater til AI i uddannelse: ting, du kan bruge i dag, frem for forskning, du skal læse først. De fleste er lavet af pædagoger, instruktionsdesignere, bibliotekarer og forskere, og mange er bygget med AI-hjælp af mennesker, der ikke er professionelle udviklere.',
  ],
  empty: 'Ingen ressourcer endnu.',
  groupLabels: {
    application: 'Applikationer',
    'ai tutor': 'AI-vejledere',
    'custom app builder': 'AI-app- og læringsmaterialebyggere (med RAG)',
    'agent skill': 'Agentfærdigheder',
    'developer tool': 'Udvikler- og serverværktøjer',
    'prompt or gem library': 'Promptbiblioteker',
    'collection of tools': 'Værktøjssamlinger',
    'app gallery': 'Gallerier med undervisningsapps',
    'collection of activities': 'Aktivitetssamlinger',
    'assessment instrument': 'Værktøjer til vurdering og feedback',
    'open format or specification': 'Åbne formater og specifikationer',
    'research collection': 'Forskning og evidens',
    'ebook or guide': 'E-bøger og guider',
    'case study collection': 'Case-samlinger',
    'dataset or benchmark': 'Datasæt og benchmarks',
  },
  listUi: {
    search: 'Søg i ressourcer',
    browseCategory: 'Kategorier',
    all: 'Alle',
    cost: 'Pris',
    free: 'Gratis',
    freeAccount: 'Gratis med konto',
    freemium: 'Freemium',
    openness: 'Åbenhed',
    open: 'Open source eller åben licens',
    notOpen: 'Ikke åben',
    openSource: 'Open source',
    openLicensed: 'Åben licens',

    sort: 'Sortér efter',

    sortAdded: 'Nyeste',
    sortName: 'Navn (A–Z)',
    sortUpdated: 'Senest opdateret',
    showing: 'Viser {shown} af {total}',
    noResults: 'Ingen ressourcer fundet.',
    clear: 'Ryd filtre',
  },
};

export default da;
