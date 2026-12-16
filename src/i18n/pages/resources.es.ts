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

const es: ResourcesStrings = {
  title: 'Recursos',
  h1: 'Herramientas y recursos gratuitos',
  introHtml: [
    'Una selección de herramientas, colecciones, instrumentos y formatos gratuitos para la IA en la educación: cosas que puedes usar hoy mismo en lugar de investigación que primero hay que leer. La mayoría las crean docentes, diseñadores instruccionales, bibliotecarios e investigadores, y muchas se construyeron con ayuda de la IA por personas que no son desarrolladoras profesionales.',
  ],
  empty: 'Todavía no hay recursos.',
  groupLabels: {
    application: 'Aplicaciones',
    'ai tutor': 'Tutores de IA',
    'custom app builder': 'Creadores de aplicaciones y materiales de aprendizaje con IA (con RAG)',
    'agent skill': 'Habilidades de agente',
    'developer tool': 'Herramientas para desarrolladores y servidores',
    'prompt or gem library': 'Bibliotecas de prompts',
    'collection of tools': 'Colecciones de herramientas',
    'app gallery': 'Galerías de aplicaciones para el aula',
    'collection of activities': 'Colecciones de actividades',
    'assessment instrument': 'Herramientas de evaluación y retroalimentación',
    'open format or specification': 'Formatos y especificaciones abiertos',
    'research collection': 'Investigación y evidencia',
    'ebook or guide': 'Libros electrónicos y guías',
    'case study collection': 'Colecciones de estudios de caso',
    'dataset or benchmark': 'Conjuntos de datos y benchmarks',
  },
  listUi: {
    search: 'Buscar recursos',
    browseCategory: 'Categorías',
    all: 'Todos',
    cost: 'Coste',
    free: 'Gratis',
    freeAccount: 'Gratis con cuenta',
    freemium: 'Freemium',
    openness: 'Apertura',
    open: 'Código abierto o licencia abierta',
    notOpen: 'No abierto',
    openSource: 'Código abierto',
    openLicensed: 'Licencia abierta',

    sort: 'Ordenar por',

    sortAdded: 'Añadidos recientemente',
    sortName: 'Nombre (A–Z)',
    sortUpdated: 'Actualizados recientemente',
    showing: 'Mostrando {shown} de {total}',
    noResults: 'No se encontraron recursos.',
    clear: 'Borrar filtros',
  },
};

export default es;