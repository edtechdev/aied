/**
 * Copy for the concept index page (`/aied/concepts/`). The concepts themselves
 * come from src/data/conceptIndex.ts, and the strand headings and blurbs are
 * generated from concepts.registry.yaml, so none of that list is repeated here.
 */
export interface ConceptsStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** What this page is and what a concept page holds. May contain inline HTML. */
  introHtml: string;
  /** Other ways into the knowledge base, and the offline editions. */
  browseHtml: string;
  /** Count line above the sections. `{count}` and `{strands}` are substituted. */
  countTemplate: string;
  /**
   * The one-sentence description under each section heading, keyed by the
   * section's English heading as it appears in src/data/conceptIndex.ts.
   * Sections with no blurb are omitted.
   */
  strandBlurbs: Record<string, string>;
  /** Shown when the registry yields no concepts. */
  empty: string;
}

const sr: ConceptsStrings = {
  title: 'Појмови',
  h1: 'Појмови',
  introHtml:
    'Све странице појмова на сајту, у истим одељцима као у левој бочној траци. Свака каже шта један појам у области AI и образовања значи, шта су истраживања о њему открила и на које се студије ослања. <a href="/aied/concepts/ai-education/">Вештачка интелигенција у образовању</a> је кишобран који их повезује.',
  browseHtml:
    'Странице појмова доступне су и као <a href="/aied/aied.epub">EPUB</a> или <a href="/aied/aied.pdf">PDF</a> за читање без интернета. Ако бисте радије почели од питања, рада, алатке, претраге или сопственог асистента, погледајте <a href="/aied/faq">FAQ</a>, <a href="/aied/journal">дневник</a>, <a href="/aied/resources">ресурсе</a>, <a href="/aied/search">претрагу</a> или <a href="/aied/ai">страницу о AI</a>.',
  countTemplate: '{count} страница појмова, груписаних у {strands} одељака.',
  strandBlurbs: {
    'Foundations of AI in education':
      'Поглед који обухвата целу област: шта је вештачка интелигенција у образовању, како се развијала и које су трансверзалне теме (AI писменост, сарадња човека и AI, агентност) које обликују сваки други правац.',
    'Learning and instruction':
      'Како AI подржава наставу и учење, кроз педагогије, теорије учења и процесе на страни ученика у којима AI делује.',
    'Technologies and techniques':
      'Технички слој: AI модели и методе које покрећу образовну технологију, те системи за моделовање ученика и туторство изграђени на њима.',
    'AI in the disciplines':
      'Како се AI примењује у академским предметима и на образовним нивоима: покривеност предметних области у овој области.',
    'Assessment and measurement':
      'Како AI истовремено процењује ученике и преобликује начин на који евалуирамо AI системе и њихов утицај.',
    'Equity, ethics, and responsible use':
      'Правичност, приступ и одговорност средишњи су за вештачку интелигенцију у образовању.',
  },
  empty: 'Још нема страница појмова.',
};

export default sr;
