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

const ro: ResourcesStrings = {
  title: 'Resurse',
  h1: 'Instrumente și resurse gratuite',
  introHtml: [
    'Un set selectat de instrumente, colecții, instrumente de măsurare și formate gratuite pentru inteligența artificială în educație: lucruri pe care le poți folosi imediat, în loc să fie cercetare pe care trebuie s-o citești mai întâi. Majoritatea sunt realizate de educatori, designeri instrucționali, bibliotecari și cercetători, iar multe au fost construite cu ajutorul AI de către persoane care nu sunt dezvoltatori profesioniști.',
    'Nu tot ce se află aici este interactiv. Alături de instrumente pentru browser și tutorii AI există biblioteci de prompturi gata făcute, colecții de activități de clasă, documente de informare și de politică, instrumente de evaluare și formate de fișiere deschise. Fiecare intrare leagă o pagină despre instrument, care spune cine l-a realizat, ce fel de lucru este, dacă codul sursă este deschis, ce costă și când a fost verificat ultima dată linkul.',
    'Fiecare intrare leagă un site extern pe care această bază de cunoștințe nu îl controlează, iar linkurile sunt verificate periodic; fiecare pagină arată data la care linkul său a fost confirmat ultima dată. Dacă un instrument s-a mutat, a fost închis sau lipsește și ar trebui să fie aici, <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">deschide o problemă</a> în depozitul de cod.',
  ],
  empty: 'Nicio resursă încă.',
  groupLabels: {
    application: 'Aplicații',
    'ai tutor': 'Tutorii AI',
    'custom app builder': 'Creatori de aplicații și materiale de învățare AI (cu RAG)',
    'agent skill': 'Competențe pentru agenți',
    'developer tool': 'Instrumente pentru dezvoltatori și servere',
    'prompt or gem library': 'Biblioteci de prompturi',
    'collection of tools': 'Colecții de instrumente',
    'app gallery': 'Galerii de aplicații pentru clasă',
    'collection of activities': 'Colecții de activități',
    'assessment instrument': 'Instrumente de evaluare și feedback',
    'open format or specification': 'Formate deschise și specificații',
    'research collection': 'Cercetare și dovezi',
    'ebook or guide': 'Cărți electronice și ghiduri',
    'case study collection': 'Colecții de studii de caz',
    'dataset or benchmark': 'Seturi de date și benchmark-uri',
  },
  listUi: {
    search: 'Căutați resurse',
    all: 'Toate',
    cost: 'Cost',
    free: 'Gratuit',
    freeAccount: 'Gratuit cu cont',
    freemium: 'Freemium',
    openness: 'Deschidere',
    open: 'Cod deschis sau licență deschisă',
    notOpen: 'Nedeschis',
    openSource: 'Cod deschis',
    openLicensed: 'Licență deschisă',

    sort: 'Sortare după',
    sortName: 'Nume (A–Z)',
    sortUpdated: 'Actualizate recent',
    showing: 'Se afișează {shown} din {total}',
    noResults: 'Nu au fost găsite resurse.',
    clear: 'Șterge filtrele',
  },
};

export default ro;
