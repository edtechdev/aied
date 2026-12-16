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

const bg: ResourcesStrings = {
  title: 'Ресурси',
  h1: 'Безплатни инструменти и ресурси',
  introHtml: [
    'Подбрана съвкупност от безплатни инструменти, колекции, инструментариуми и формати за AI в образованието: неща, които можете да използвате още днес, а не изследвания, които първо трябва да прочетете. Създадени са предимно от преподаватели, дизайнери на обучение, библиотекари и изследователи, а мнозина са построени с помощта на AI от хора, които не са професионални разработчици.',
  ],
  empty: 'Все още няма ресурси.',
  groupLabels: {
    application: 'Приложения',
    'ai tutor': 'AI тутори',
    'custom app builder': 'Създатели на AI приложения и учебни материали (с RAG)',
    'agent skill': 'Умения за агенти',
    'developer tool': 'Инструменти за разработчици и сървъри',
    'prompt or gem library': 'Библиотеки с подкани',
    'collection of tools': 'Колекции от инструменти',
    'app gallery': 'Галерии с приложения за класна стая',
    'collection of activities': 'Колекции от дейности',
    'assessment instrument': 'Инструменти за оценяване и обратна връзка',
    'open format or specification': 'Отворени формати и спецификации',
    'research collection': 'Изследвания и доказателства',
    'ebook or guide': 'Електронни книги и ръководства',
    'case study collection': 'Колекции от казуси',
    'dataset or benchmark': 'Набори от данни и еталони',
  },
  listUi: {
    search: 'Търсене на ресурси',
    browseCategory: 'Категории',
    all: 'Всички',
    cost: 'Цена',
    free: 'Безплатно',
    freeAccount: 'Безплатно с акаунт',
    freemium: 'Freemium',
    openness: 'Отвореност',
    open: 'Отворен код или отворен лиценз',
    notOpen: 'Затворено',
    openSource: 'Отворен код',
    openLicensed: 'Отворен лиценз',

    sort: 'Сортиране по',

    sortAdded: 'Най-нови добавени',
    sortName: 'Име (A–Z)',
    sortUpdated: 'Наскоро обновени',
    showing: 'Показани {shown} от {total}',
    noResults: 'Няма намерени ресурси.',
    clear: 'Изчистване на филтрите',
  },
};

export default bg;
