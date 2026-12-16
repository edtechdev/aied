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

const sk: ResourcesStrings = {
  title: 'Zdroje',
  h1: 'Bezplatné nástroje a zdroje',
  introHtml: [
    'Kurátorský výber bezplatných nástrojov, kolekcií, nástrojov a formátov pre AI v edukácii: veci, ktoré môžete hneď použiť, a nie výskum, ktorý by ste si najprv museli prečítať. Vytvárajú ich väčšinou pedagógovia, dizajnéri výučby, knihovníci a výskumníci a mnohé vznikli s pomocou AI od ľudí, ktorí nie sú profesionálni vývojári.',
    'Nie všetko tu je interaktívne. Popri prehliadačových nástrojoch a AI tutoroch nájdete knižnice hotových výziev, kolekcie triednych aktivít, informačné a politické dokumenty, hodnotiace nástroje a otvorené súborové formáty. Každá položka odkazuje na stránku o nástroji: kto ho vytvoril, aký druh veci to je, či je zdrojový kód otvorený, koľko stojí a kedy bol jej odkaz naposledy skontrolovaný.',
    'Každá položka odkazuje na externú stránku, ktorú táto vedecká databáza nekontroluje, a odkazy sa pravidelne kontrolujú; každá stránka zobrazuje dátum, kedy bol jej odkaz naposledy potvrdený. Ak sa nástroj presťahoval, stratil dostupnosť, alebo by sem patril a chýba, <a href=\"https://github.com/edtechdev/aied/issues\" target=\"_blank\" rel=\"noopener\">otvorte hlásenie</a> v repozitári.',
  ],
  empty: 'Zatiaľ žiadne zdroje.',
  groupLabels: {
    application: 'Aplikácie',
    'ai tutor': 'AI tutori',
    'custom app builder': 'Tvorcovia AI aplikácií a vzdelávacích materiálov (s RAG)',
    'agent skill': 'Zručnosti agentov',
    'developer tool': 'Nástroje pre vývojárov a servery',
    'prompt or gem library': 'Knižnice výziev',
    'collection of tools': 'Kolekcie nástrojov',
    'app gallery': 'Galérie učebných aplikácií',
    'collection of activities': 'Kolekcie aktivít',
    'assessment instrument': 'Nástroje na hodnotenie a spätnú väzbu',
    'open format or specification': 'Otvorené formáty a špecifikácie',
    'research collection': 'Výskum a dôkazy',
    'ebook or guide': 'E-knihy a príručky',
    'case study collection': 'Kolekcie prípadových štúdií',
    'dataset or benchmark': 'Súbory údajov a benchmarky',
  },
  listUi: {
    search: 'Hľadať zdroje',
    all: 'Všetky',
    cost: 'Cena',
    free: 'Zadarmo',
    freeAccount: 'Zadarmo s účtom',
    freemium: 'Freemium',
    openness: 'Otvorenosť',
    open: 'Open source alebo otvorená licencia',
    notOpen: 'Neotvorené',
    openSource: 'Open source',
    openLicensed: 'Otvorená licencia',

    sort: 'Zoradiť podľa',
    sortName: 'Názov (A–Z)',
    sortUpdated: 'Nedávno aktualizované',
    showing: 'Zobrazené {shown} z {total}',
    noResults: 'Nenašli sa žiadne zdroje.',
    clear: 'Vymazať filtre',
  },
};

export default sk;
