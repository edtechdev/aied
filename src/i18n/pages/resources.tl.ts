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

const tl: ResourcesStrings = {
  title: 'Mga Mapagkukunan',
  h1: 'Mga Libreng Tool at Mapagkukunan',
  introHtml: [
    'Isang piniling set ng mga libreng tool, koleksyon, instrumento at format para sa AI sa edukasyon: mga bagay na magagamit mo ngayon sa halip na pananaliksik na kailangan mo pang basahin. Karamihan ay gawa ng mga guro, instructional designer, librarian at mananaliksik, at marami ang binuo sa tulong ng AI ng mga taong hindi propesyonal na developer.',
  ],
  empty: 'Wala pang mapagkukunan.',
  groupLabels: {
    application: 'Mga aplikasyon',
    'ai tutor': 'Mga AI tutor',
    'custom app builder': 'Mga gumagawa ng AI app at materyales sa pag-aaral (may RAG)',
    'agent skill': 'Mga kasanayan ng agent',
    'developer tool': 'Mga tool para sa developer at server',
    'prompt or gem library': 'Mga aklatan ng prompt',
    'collection of tools': 'Mga koleksyon ng tool',
    'app gallery': 'Mga gallery ng app sa klase',
    'collection of activities': 'Mga koleksyon ng gawain',
    'assessment instrument': 'Mga tool sa pagtatasa at feedback',
    'open format or specification': 'Mga bukas na format at ispesipikasyon',
    'research collection': 'Pananaliksik at ebidensya',
    'ebook or guide': 'Mga ebook at gabay',
    'case study collection': 'Mga koleksyon ng case study',
    'dataset or benchmark': 'Mga dataset at benchmark',
  },
  listUi: {
    search: 'Maghanap ng mapagkukunan',
    browseCategory: 'Mga Kategorya',
    all: 'Lahat',
    cost: 'Gastos',
    free: 'Libre',
    freeAccount: 'Libre na may account',
    freemium: 'Freemium',
    openness: 'Pagiging bukas',
    open: 'Open source o bukas na lisensya',
    notOpen: 'Hindi bukas',
    openSource: 'Open source',
    openLicensed: 'Bukas na lisensya',

    sort: 'Iyakin ayon sa',

    sortAdded: 'Kamakailang idinagdag',
    sortName: 'Pangalan (A–Z)',
    sortUpdated: 'Kamakailang na-update',
    showing: 'Ipinapakita ang {shown} sa {total}',
    noResults: 'Walang nahanap na mapagkukunan.',
    clear: 'I-clear ang mga filter',
  },
};

export default tl;
