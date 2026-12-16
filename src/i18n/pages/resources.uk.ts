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

const uk: ResourcesStrings = {
  title: 'Ресурси',
  h1: 'Безкоштовні інструменти та ресурси',
  introHtml: [
    'Вибрана збірка безкоштовних інструментів, колекцій, інструментаріїв і форматів для ШІ в освіті: речей, якими можна скористатися вже сьогодні, а не досліджень, які спершу треба читати. Більшість із них створили педагоги, інструкційні дизайнери, бібліотекарі й дослідники, і багато з них було побудовано за допомогою ШІ людьми, які не є професійними розробниками.',
  ],
  empty: 'Ще немає ресурсів.',
  groupLabels: {
    application: 'Застосунки',
    'ai tutor': 'ШІ-репетитори',
    'custom app builder': 'Конструктори AI-застосунків і навчальних матеріалів (з RAG)',
    'agent skill': 'Навички агентів',
    'developer tool': 'Інструменти для розробників і серверів',
    'prompt or gem library': 'Бібліотеки підказок',
    'collection of tools': 'Збірки інструментів',
    'app gallery': 'Галереї класних застосунків',
    'collection of activities': 'Збірки занять',
    'assessment instrument': 'Інструменти оцінювання та зворотного зв’язку',
    'open format or specification': 'Відкриті формати та специфікації',
    'research collection': 'Дослідження та докази',
    'ebook or guide': 'Електронні книги та посібники',
    'case study collection': 'Збірки кейсів',
    'dataset or benchmark': 'Набори даних і бенчмарки',
  },
  listUi: {
    search: 'Пошук ресурсів',
    browseCategory: 'Категорії',
    all: 'Усі',
    cost: 'Вартість',
    free: 'Безкоштовно',
    freeAccount: 'Безкоштовно з акаунтом',
    freemium: 'Freemium',
    openness: 'Відкритість',
    open: 'Відкритий код або відкрита ліцензія',
    notOpen: 'Не відкрито',
    openSource: 'Відкритий код',
    openLicensed: 'Відкрита ліцензія',

    sort: 'Сортувати за',

    sortAdded: 'Нещодавно додані',
    sortName: 'Назва (A–Z)',
    sortUpdated: 'Нещодавно оновлені',
    showing: 'Показано {shown} з {total}',
    noResults: 'Ресурсів не знайдено.',
    clear: 'Очистити фільтри',
  },
};

export default uk;
