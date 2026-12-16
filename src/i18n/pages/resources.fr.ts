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

const fr: ResourcesStrings = {
  title: 'Ressources',
  h1: 'Outils et ressources gratuits',
  introHtml: [
    'Une sélection de ressources gratuites : outils, collections, instruments et formats pour l\'IA en éducation, autrement dit des choses que vous pouvez utiliser dès aujourd\'hui plutôt que des recherches qu\'il faut d\'abord lire. Elles sont majoritairement créées par des enseignants, des concepteurs pédagogiques, des bibliothécaires et des chercheurs, et beaucoup ont été réalisées avec l\'aide de l\'IA par des personnes qui ne sont pas développeurs professionnels.',
  ],
  empty: 'Aucune ressource pour le moment.',
  groupLabels: {
    application: 'Applications',
    'ai tutor': 'Tuteurs d\'IA',
    'custom app builder': 'Créateurs d’applications et de supports de cours par IA (avec RAG)',
    'agent skill': 'Compétences d\'agent',
    'developer tool': 'Outils pour développeurs et serveurs',
    'prompt or gem library': 'Bibliothèques de consignes',
    'collection of tools': 'Collections d\'outils',
    'app gallery': 'Galeries d\'applications pour la classe',
    'collection of activities': 'Collections d\'activités',
    'assessment instrument': 'Instruments d\'évaluation',
    'open format or specification': 'Formats et spécifications ouverts',
    'research collection': 'Recherche et données probantes',
    'ebook or guide': 'Ebooks et guides',
    'case study collection': 'Collections d\'études de cas',
    'dataset or benchmark': 'Jeux de données et benchmarks',
  },
  listUi: {
    search: 'Rechercher des ressources',
    browseCategory: 'Catégories',
    all: 'Tous',
    cost: 'Coût',
    free: 'Gratuit',
    freeAccount: 'Gratuit avec compte',
    freemium: 'Freemium',
    openness: 'Ouverture',
    open: 'Open source ou licence ouverte',
    notOpen: 'Non ouvert',
    openSource: 'Open source',
    openLicensed: 'Licence ouverte',

    sort: 'Trier par',

    sortAdded: 'Ajoutés récemment',
    sortName: 'Nom (A–Z)',
    sortUpdated: 'Mis à jour récemment',
    showing: 'Affichage {shown} sur {total}',
    noResults: 'Aucune ressource trouvée.',
    clear: 'Effacer les filtres',
  },
};

export default fr;