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

const fi: ResourcesStrings = {
  title: 'Resurssit',
  h1: 'Ilmaiset työkalut ja resurssit',
  introHtml: [
    'Huolella valittu joukko ilmaisia työkaluja, kokoelmia, instrumentteja ja formaatteja tekoälyä varten koulutuksessa: asioita, joita voi heti ryhtyä käyttämään, eikä tutkimusta, joka on ensin luettava. Niitä ovat tehneet enimmäkseen kasvattajat, oppimissuunnittelijat, kirjastonhoitajat ja tutkijat, ja monet on rakennettu tekoälyn avustuksella sellaisten ihmisten toimesta, jotka eivät ole ammattimaisia kehittäjiä.',
  ],
  empty: 'Resursseja ei ole vielä.',
  groupLabels: {
    application: 'Sovellukset',
    'ai tutor': 'Tekoälytuutorit',
    'custom app builder': 'AI-sovellusten ja oppimateriaalien rakentajat (RAG:lla)',
    'agent skill': 'Agentin taidot',
    'developer tool': 'Kehittäjä- ja palvelintyökalut',
    'prompt or gem library': 'Kehotekirjastot',
    'collection of tools': 'Työkalukokoelmat',
    'app gallery': 'Luokkahuoneen sovellusgalleria',
    'collection of activities': 'Aktiviteettikokoelmat',
    'assessment instrument': 'Arvioinnin ja palautteen työkalut',
    'open format or specification': 'Avoimet formaatit ja määrittelyt',
    'research collection': 'Tutkimus ja näyttö',
    'ebook or guide': 'E-kirjat ja oppaat',
    'case study collection': 'Tapaustutkimuskokoelmat',
    'dataset or benchmark': 'Aineisto- ja benchmarkkijoukot',
  },
  listUi: {
    search: 'Hae resursseja',
    browseCategory: 'Kategoriat',
    all: 'Kaikki',
    cost: 'Hinta',
    free: 'Ilmainen',
    freeAccount: 'Ilmainen tilillä',
    freemium: 'Freemium',
    openness: 'Avoimuus',
    open: 'Avoin lähdekoodi tai avoin lisenssi',
    notOpen: 'Ei avoin',
    openSource: 'Avoin lähdekoodi',
    openLicensed: 'Avoin lisenssi',

    sort: 'Järjestä:',

    sortAdded: 'Uusimmat',
    sortName: 'Nimi (A–Z)',
    sortUpdated: 'Viimeksi päivitetyt',
    showing: 'Näytetään {shown}/{total}',
    noResults: 'Resursseja ei löytynyt.',
    clear: 'Tyhjennä suodattimet',
  },
};

export default fi;
