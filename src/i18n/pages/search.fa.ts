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

const fa: SearchStrings = {
  title: 'جست‌وجو',
  h1: 'جست‌وجو',
  intro: 'در مقاله‌ها و مفاهیم جست‌وجو کنید. برای محدودکردن نتایج از فیلترها بهره بگیرید.',
  corpusIntro:
    'همه‌چیز در پایگاه دانش قابل جست‌وجو است — از جمله پرسش‌های متداول و صفحه‌های ابزارها و منابع رایگان. در حال حاضر شامل موارد زیر است:',
  placeholder: 'جست‌وجو در مقاله‌ها، مفاهیم و پرسش‌های متداول...',
  filterLabels: {
    page_type: 'نوع',
    discipline: 'رشته',
    level: 'سطح',
    audience: 'مخاطب هدف',
    research_method: 'طرح پژوهش',
    page_kind: 'نوع صفحه',
  },
};

export default fa;
