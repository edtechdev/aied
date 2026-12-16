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

const hu: ResourcesStrings = {
  title: 'Források',
  h1: 'Ingyenes eszközök és források',
  introHtml: [
    'Válogatás ingyenes eszközökből, gyűjteményekből, mérési instrumentumokból és formátumokból a mesterséges intelligencia oktatási alkalmazásaihoz: olyan dolgok, amelyeket még ma felhasználhat, nem olyan kutatási eredmények, amelyeket először el kell olvasni. Ezeket többnyire oktatók, tanulmánytervezők, könyvtárosok és kutatók készítették, és sokat mesterséges intelligencia segítségével olyan emberek építettek, akik nem professzionális fejlesztők.',
  ],
  empty: 'Még nincs forrás.',
  groupLabels: {
    application: 'Alkalmazások',
    'ai tutor': 'AI-oktatók',
    'custom app builder': 'AI-alkalmazás- és tananyag-készítők (RAG-támogatással)',
    'agent skill': 'Ügynök-készségek',
    'developer tool': 'Fejlesztői és szervereszközök',
    'prompt or gem library': 'Promptkönyvtárak',
    'collection of tools': 'Eszközgyűjtemények',
    'app gallery': 'Tantermi alkalmazásgalériák',
    'collection of activities': 'Tevékenység-gyűjtemények',
    'assessment instrument': 'Értékelési és visszajelzési eszközök',
    'open format or specification': 'Nyílt formátumok és specifikációk',
    'research collection': 'Kutatás és bizonyítékok',
    'ebook or guide': 'E-könyvek és útmutatók',
    'case study collection': 'Esettanulmány-gyűjtemények',
    'dataset or benchmark': 'Adathalmazok és összehasonlító tesztek',
  },
  listUi: {
    search: 'Források keresése',
    browseCategory: 'Kategóriák',
    all: 'Mind',
    cost: 'Költség',
    free: 'Ingyenes',
    freeAccount: 'Ingyenes fiókkal',
    freemium: 'Freemium',
    openness: 'Nyitottság',
    open: 'Nyílt forráskód vagy nyílt licenc',
    notOpen: 'Nem nyílt',
    openSource: 'Nyílt forráskód',
    openLicensed: 'Nyílt licenc',

    sort: 'Rendezés',

    sortAdded: 'Legújabban hozzáadva',
    sortName: 'Név (A–Z)',
    sortUpdated: 'Nemrég frissítve',
    showing: '{total} közül {shown} megjelenítve',
    noResults: 'Nem található forrás.',
    clear: 'Szűrők törlése',
  },
};

export default hu;
