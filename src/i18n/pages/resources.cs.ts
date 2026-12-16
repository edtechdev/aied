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

const cs: ResourcesStrings = {
  title: 'Zdroje',
  h1: 'Bezplatné nástroje a zdroje',
  introHtml: [
    'Pečlivě vybraná sada bezplatných nástrojů, sbírek, instrumentů a formátů pro AI ve vzdělávání: věci, které můžete hned použít, místo výzkumu, který musíte nejprve číst. Většinou je vytvářejí pedagogové, návrháři výuky, knihovníci a badatelé a mnohé vznikly za pomoci AI z rukou lidí, kteří nejsou profesionálními vývojáři.',
    'Ne všechno tu je interaktivní. Vedle nástrojů prohlížečů a AI tutorů jsou tu knihovny hotových výzev, sbírky učebních aktivit, dokumenty pro informování a politiku, nástroje hodnocení a otevřené formáty souborů. Každá položka odkazuje na stránku o nástroji: kdo ho vytvořil, o jaký typ věci jde, zda je zdrojový kód otevřený, kolik jeho používání stojí a kdy byl jeho odkaz naposledy zkontrolován.',
    'Každá položka odkazuje na externí web, který tato znalostní báze neovládá, a odkazy jsou pravidelně kontrolovány; každá stránka zobrazuje datum, kdy byl její odkaz naposledy potvrzen. Pokud se nástroj přestěhoval, zanikl nebo tu chybí, ačkoli by tu měl být, <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">otevřete issue</a> v repozitáři.',
  ],
  empty: 'Zatím žádné zdroje.',
  groupLabels: {
    application: 'Aplikace',
    'ai tutor': 'AI tutoři',
    'custom app builder': 'Tvůrci AI aplikací a učebních materiálů (s RAG)',
    'agent skill': 'Dovednosti agentů',
    'developer tool': 'Nástroje pro vývojáře a servery',
    'prompt or gem library': 'Knihovny výzev',
    'collection of tools': 'Sbírky nástrojů',
    'app gallery': 'Galerie aplikací do výuky',
    'collection of activities': 'Sbírky aktivit',
    'assessment instrument': 'Nástroje pro hodnocení a zpětnou vazbu',
    'open format or specification': 'Otevřené formáty a specifikace',
    'research collection': 'Výzkum a důkazy',
    'ebook or guide': 'E-knihy a příručky',
    'case study collection': 'Sbírky případových studií',
    'dataset or benchmark': 'Datové sady a benchmarky',
  },
  listUi: {
    search: 'Hledat zdroje',
    all: 'Vše',
    cost: 'Cena',
    free: 'Zdarma',
    freeAccount: 'Zdarma s účtem',
    freemium: 'Freemium',
    openness: 'Otevřenost',
    open: 'Open source nebo otevřená licence',
    notOpen: 'Neotevřeno',
    openSource: 'Open source',
    openLicensed: 'Otevřená licence',

    sort: 'Seřadit podle',
    sortName: 'Název (A–Z)',
    sortUpdated: 'Nedávno aktualizované',
    showing: 'Zobrazeno {shown} z {total}',
    noResults: 'Nebyly nalezeny žádné zdroje.',
    clear: 'Vymazat filtry',
  },
};

export default cs;
