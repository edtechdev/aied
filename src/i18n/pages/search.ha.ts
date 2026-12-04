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

const ha: SearchStrings = {
  title: 'Bincike',
  h1: 'Bincike',
  intro: 'Bincika cikin muƙaloli da raʼayoyi. Yi amfani da matatun don taƙaita sakamako.',
  corpusIntro:
    'Komai a cikin rijiyar ilimi ana iya bincikarsa — gami da tambayoyi da shafukan kayan aiki da albarkatu kyauta. A yanzu tana ƙunshe da:',
  placeholder: 'Bincika muƙaloli, raʼayoyi, da tambayoyi...',
  filterLabels: {
    page_type: 'Nauʼi',
    discipline: 'Fanni',
    level: 'Mataki',
    audience: 'Masu saurare da aka yi niyya',
    research_method: 'Tsarin nazari',
    page_kind: 'Nauʼin shafi',
  },
};

export default ha;
