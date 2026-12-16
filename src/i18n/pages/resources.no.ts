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

const no: ResourcesStrings = {
  title: 'Ressurser',
  h1: 'Gratis verktøy og ressurser',
  introHtml: [
    'Et kuratert utvalg gratis verktøy, samlinger, instrumenter og formater for AI i utdanning: ting du kan ta i bruk i dag, i stedet for forskning du må lese først. De er laget stort sett av lærere, instruksjonsdesignere, bibliotekarer og forskere, og mange er bygd med hjelp av AI av personer som ikke er profesjonelle utviklere.',
  ],
  empty: 'Ingen ressurser ennå.',
  groupLabels: {
    application: 'Applikasjoner',
    'ai tutor': 'AI-veiledere',
    'custom app builder': 'AI-app- og læringsmaterialebyggere (med RAG)',
    'agent skill': 'Agentferdigheter',
    'developer tool': 'Utvikler- og serververktøy',
    'prompt or gem library': 'Promptbiblioteker',
    'collection of tools': 'Verktøysamlinger',
    'app gallery': 'Gallerier med undervisningsapper',
    'collection of activities': 'Aktivitetssamlinger',
    'assessment instrument': 'Verktøy for vurdering og tilbakemelding',
    'open format or specification': 'Åpne formater og spesifikasjoner',
    'research collection': 'Forskning og evidens',
    'ebook or guide': 'E-bøker og guider',
    'case study collection': 'Samlinger av casestudier',
    'dataset or benchmark': 'Datasett og benchmarker',
  },
  listUi: {
    search: 'Søk i ressurser',
    browseCategory: 'Kategorier',
    all: 'Alle',
    cost: 'Pris',
    free: 'Gratis',
    freeAccount: 'Gratis med konto',
    freemium: 'Freemium',
    openness: 'Åpenhet',
    open: 'Åpen kildekode eller åpen lisens',
    notOpen: 'Ikke åpen',
    openSource: 'Åpen kildekode',
    openLicensed: 'Åpen lisens',

    sort: 'Sorter etter',

    sortAdded: 'Nylig lagt til',
    sortName: 'Navn (A–Z)',
    sortUpdated: 'Nylig oppdatert',
    showing: 'Viser {shown} av {total}',
    noResults: 'Ingen ressurser funnet.',
    clear: 'Fjern filtre',
  },
};

export default no;
