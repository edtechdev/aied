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

const sr: SearchStrings = {
  title: 'Претрага',
  h1: 'Претрага',
  intro: 'Претражите чланке и појмове. Помоћу филтера сузите резултате.',
  corpusIntro:
    'Све у бази знања може се претраживати — укључујући FAQ и странице бесплатних алатки и ресурса. Тренутно садржи:',
  placeholder: 'Претражите чланке, појмове и FAQ...',
  filterLabels: {
    page_type: 'Тип',
    discipline: 'Дисциплина',
    level: 'Ниво',
    audience: 'Циљна публика',
    research_method: 'Дизајн истраживања',
    page_kind: 'Врста странице',
  },
};

export default sr;
