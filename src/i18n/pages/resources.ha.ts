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

const ha: ResourcesStrings = {
  title: 'Albarkatu',
  h1: 'Kayan Aiki da Albarkatu Kyauta',
  introHtml: [
    'Tarin kayan aiki, albarkatu, naʼurori da tsare-tsare kyauta da aka zaɓa don AI a ilimi: abubuwan da za ka iya amfani da su yau maimakon binciken da za ka fara karantawa. Yawancinsu malamai ne, masu tsara koyarwa, maʼaikatan ɗakin karatu da masu bincike suka ƙirƙira, kuma da yawa an gina su da taimakon AI daga mutanen da ba ƙwararrun masu haɓakawa ba.',
    'Ba kowane abu a nan ne mai muʼamala ba. Tare da kayan aikin burauza da mataimakan AI akwai ɗakunan ajiya na prompt ɗin shirye-shirye, tarin ayyukan aji, takardun bayani da manufofi, naʼurorin aunawa, da buɗaɗɗun tsare-tsaren fayil. Kowane shigarwa yana danganta zuwa shafi kan kayan aikin: wanda ya ƙirƙira shi, irin abin da yake, ko lambar tushe a buɗe take, kuɗin da yake yi, da lokacin da aka ƙarshe duba hanyar haɗinsa.',
    'Kowane shigarwa yana danganta zuwa waje da wannan rijiyar ilimi ba ta mallaka, kuma ana duba hanyoyin haɗi lokaci-lokaci; kowane shafi yana nuna ranar da aka ƙarshe tabbatar da hanyar haɗinsa. Idan kayan aiki ya ƙaura, ya rufe, ko babu shi kuma ya kamata ya kasance a nan, <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">buɗe batun</a> a kan maʼajin ajiya.',
  ],
  empty: 'Babu albarkatu tukuna.',
  groupLabels: {
    application: 'Manhajoji',
    'ai tutor': 'Mataimakan AI',
    'custom app builder': 'Masu gina manhajar AI da kayan koyo (da RAG)',
    'agent skill': 'Ƙwarewar wakili',
    'developer tool': 'Kayan aikin mai haɓakawa da uwar garke',
    'prompt or gem library': 'Ɗakunan ajiya na prompt',
    'collection of tools': 'Tarin kayan aiki',
    'app gallery': 'Gidajen manhajoji na aji',
    'collection of activities': 'Tarin ayyuka',
    'assessment instrument': 'Kayan aikin aunawa da bayar da martani',
    'open format or specification': 'Buɗaɗɗun tsare-tsare da ƙayyadaddun bayani',
    'research collection': 'Bincike da shaida',
    'ebook or guide': 'Littattafan lantarki da jagorori',
    'case study collection': 'Tarin nazarin shariʼa',
    'dataset or benchmark': 'Saitin bayanai da maʼaunin gwaji',
  },
  listUi: {
    search: 'Nemo albarkatu',
    all: 'Duka',
    cost: 'Kud’i',
    free: 'Kyauta',
    freeAccount: 'Kyauta da asusu',
    freemium: 'Freemium',
    openness: 'Budaddiyar',
    open: 'Buɗaɗɗen tushe ko lasisin buɗaɗɗe',
    notOpen: 'Ba a buɗe ba',
    openSource: 'Buɗaɗɗen tushe',
    openLicensed: 'Buɗaɗɗen lasisi',

    sort: 'Tsara bisa ga',
    sortName: 'Suna (A–Z)',
    sortUpdated: 'Sabbin abubuwa',
    showing: 'Nuna {shown} cikin {total}',
    noResults: 'Ba a sami albarkatu ba.',
    clear: 'Share tacewa',
  },
};

export default ha;
