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

const pt: ResourcesStrings = {
  title: 'Recursos',
  h1: 'Ferramentas e recursos gratuitos',
  introHtml: [
    'Uma seleção curada de ferramentas, coleções, instrumentos e formatos gratuitos para IA na educação: coisas que você pode usar hoje, em vez de pesquisa que precisa ler antes. A maioria é feita por educadores, designers instrucionais, bibliotecários e pesquisadores, e muitas foram construídas com ajuda de IA por pessoas que não são desenvolvedoras profissionais.',
  ],
  empty: 'Ainda não há recursos.',
  groupLabels: {
    application: 'Aplicações',
    'ai tutor': 'Tutores de IA',
    'custom app builder': 'Criadores de aplicativos e materiais de aprendizagem com IA (com RAG)',
    'agent skill': 'Habilidades de agente',
    'developer tool': 'Ferramentas para desenvolvedores e servidores',
    'prompt or gem library': 'Bibliotecas de prompts',
    'collection of tools': 'Coleções de ferramentas',
    'app gallery': 'Galerias de aplicativos para a sala de aula',
    'collection of activities': 'Coleções de atividades',
    'assessment instrument': 'Ferramentas de avaliação e feedback',
    'open format or specification': 'Formatos e especificações abertos',
    'research collection': 'Investigação e evidências',
    'ebook or guide': 'Ebooks e guias',
    'case study collection': 'Coleções de estudos de caso',
    'dataset or benchmark': 'Conjuntos de dados e benchmarks',
  },
  listUi: {
    search: 'Pesquisar recursos',
    browseCategory: 'Categorias',
    all: 'Todos',
    cost: 'Custo',
    free: 'Grátis',
    freeAccount: 'Grátis com conta',
    freemium: 'Freemium',
    openness: 'Abertura',
    open: 'Código aberto ou licença aberta',
    notOpen: 'Não aberto',
    openSource: 'Código aberto',
    openLicensed: 'Licença aberta',

    sort: 'Ordenar por',

    sortAdded: 'Adicionados recentemente',
    sortName: 'Nome (A–Z)',
    sortUpdated: 'Atualizados recentemente',
    showing: 'Mostrando {shown} de {total}',
    noResults: 'Nenhum recurso encontrado.',
    clear: 'Limpar filtros',
  },
};

export default pt;
