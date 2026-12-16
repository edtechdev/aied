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

const hr: ResourcesStrings = {
  title: 'Resursi',
  h1: 'Besplatni alati i resursi',
  introHtml: [
    'Kurirani skup besplatnih alata, zbirki, instrumenata i formata za AI u edukaciji: stvari koje možete odmah početi koristiti, umjesto istraživanja koje prvo treba pročitati. Njih su uglavnom izradili nastavnici, dizajneri nastave, knjižničari i istraživači, a mnogi su napravljeni uz pomoć AI-a od strane ljudi koji nisu profesionalni programeri.',
  ],
  empty: 'Još nema resursa.',
  groupLabels: {
    application: 'Aplikacije',
    'ai tutor': 'AI tutori',
    'custom app builder': 'Alati za izradu AI aplikacija i obrazovnih materijala (s RAG-om)',
    'agent skill': 'Vještine agenta',
    'developer tool': 'Alati za razvijatelje i poslužitelje',
    'prompt or gem library': 'Knjižnice prompta',
    'collection of tools': 'Zbirke alata',
    'app gallery': 'Galerije razrednih aplikacija',
    'collection of activities': 'Zbirke aktivnosti',
    'assessment instrument': 'Alati za ocjenjivanje i povratne informacije',
    'open format or specification': 'Otvoreni formati i specifikacije',
    'research collection': 'Istraživanje i dokazi',
    'ebook or guide': 'E-knjige i vodiči',
    'case study collection': 'Zbirke studija slučaja',
    'dataset or benchmark': 'Skupovi podataka i benchmarkovi',
  },
  listUi: {
    search: 'Pretraži resurse',
    browseCategory: 'Kategorije',
    all: 'Sve',
    cost: 'Trošak',
    free: 'Besplatno',
    freeAccount: 'Besplatno s računom',
    freemium: 'Freemium',
    openness: 'Otvorenost',
    open: 'Otvoreni kod ili otvorena licenca',
    notOpen: 'Nije otvoreno',
    openSource: 'Otvoreni kod',
    openLicensed: 'Otvorena licenca',

    sort: 'Sortiraj po',

    sortAdded: 'Nedavno dodano',
    sortName: 'Naziv (A–Z)',
    sortUpdated: 'Nedavno ažurirano',
    showing: 'Prikazano {shown} od {total}',
    noResults: 'Nije pronađen nijedan resurs.',
    clear: 'Očisti filtre',
  },
};

export default hr;
