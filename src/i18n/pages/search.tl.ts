/**
 * Search page copy, per locale. The filter-bar labels are translated; the facet
 * values that come from the content (disciplines, levels, concept slugs) are
 * content, not chrome, so they stay as authored on the (English) page they
 * describe — the convention for untranslated content.
 */
export interface SearchStrings {
  title: string;
  h1: string;
  intro: string;
  corpusIntro: string;
  placeholder: string;
  filterLabels: {
    page_type: string;
    discipline: string;
    level: string;
    audience: string;
    research_method: string;
    page_kind: string;
  };
}

const tl: SearchStrings = {
  title: 'Maghanap',
  h1: 'Maghanap',
  intro: 'Maghanap sa mga artikulo at konsepto. Gamitin ang mga filter para paikliin ang mga resulta.',
  corpusIntro:
    'Maaaring hanapin ang lahat ng nasa base ng kaalaman — kasama ang mga FAQ at ang mga pahina ng libreng tool at mapagkukunan. Sa ngayon, naglalaman ito ng:',
  placeholder: 'Maghanap ng mga artikulo, konsepto, at FAQ...',
  filterLabels: {
    page_type: 'Uri',
    discipline: 'Disiplina',
    level: 'Antas',
    audience: 'Inaasahang mambabasa',
    research_method: 'Disenyo ng pag-aaral',
    page_kind: 'Uri ng pahina',
  },
};

export default tl;
