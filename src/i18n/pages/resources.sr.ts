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

const sr: ResourcesStrings = {
  title: 'Ресурси',
  h1: 'Бесплатне алатке и ресурси',
  introHtml: [
    'Одабрани скуп бесплатних алатки, збирки, инструмената и формата за вештачку интелигенцију у образовању: ствари које можете користити данас, а не истраживања која прво морате прочитати. Већину су направили наставници, дизајнери наставе, библиотекари и истраживачи, а многе су уз помоћ AI направили људи који нису професионални програмери.',
    'Није све овде интерактивно. Уз алатке у прегледачу и AI туторе постоје и библиотеке готових prompt-ова, збирке активности за учионицу, брифинг документи и документи о политикама, инструменти за процену и отворени формати датотека. Сваки запис води до странице о алатки: ко ју је направио, каква је то врста ствари, је ли изворни код отворен, колико кошта и када је њена веза последњи пут проверена.',
    'Сваки запис води на спољни сајт који ова база знања не контролише, а везе се повремено проверавају; свака страница приказује датум када је њена веза последњи пут потврђена. Ако се алатка преселила, престала да ради, или је нема, а требало би да буде овде, <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">отворите пријаву</a> у репозиторијуму.',
  ],
  empty: 'Још нема ресурса.',
  groupLabels: {
    application: 'Апликације',
    'ai tutor': 'AI тутори',
    'custom app builder': 'Креатори AI апликација и образовних материјала (са RAG)',
    'agent skill': 'Вештине агената',
    'developer tool': 'Програмерске и серверске алатке',
    'prompt or gem library': 'Библиотеке prompt-ова',
    'collection of tools': 'Збирке алатки',
    'app gallery': 'Галерије учионичких апликација',
    'collection of activities': 'Збирке активности',
    'assessment instrument': 'Алати за оцењивање и повратне информације',
    'open format or specification': 'Отворени формати и спецификације',
    'research collection': 'Истраживање и докази',
    'ebook or guide': 'Е-књиге и водичи',
    'case study collection': 'Збирке студија случаја',
    'dataset or benchmark': 'Скупови података и бенчмаркови',
  },
  listUi: {
    search: 'Претражи ресурсе',
    all: 'Сви',
    cost: 'Цена',
    free: 'Бесплатно',
    freeAccount: 'Бесплатно са налогом',
    freemium: 'Freemium',
    openness: 'Отвореност',
    open: 'Отворени код или отворена лиценца',
    notOpen: 'Није отворено',
    openSource: 'Отворени код',
    openLicensed: 'Отворена лиценца',

    sort: 'Сортирај по',
    sortName: 'Назив (A–Z)',
    sortUpdated: 'Недавно ажурирано',
    showing: 'Приказано {shown} од {total}',
    noResults: 'Нису пронађени ресурси.',
    clear: 'Обриши филтере',
  },
};

export default sr;
