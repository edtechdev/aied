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

const am: SearchStrings = {
  title: 'ፍለጋ',
  h1: 'ፍለጋ',
  intro: 'በጽሑፎችና በጽንሰ-ሐሳቦች መካከል ይፈልጉ። ውጤቶችን ለማጥበብ ማጣሪያዎቹን ይጠቀሙ።',
  corpusIntro:
    'በእውቀት መሠረቱ ውስጥ ያለው ሁሉ ሊፈለግ ይችላል — ተደጋጋሚ ጥያቄዎችንና የነፃ መሣሪያዎችና ሀብቶች ገጾችን ጨምሮ። በአሁኑ ጊዜ ይዟል፦',
  placeholder: 'ጽሑፎችን፣ ጽንሰ-ሐሳቦችንና ተደጋጋሚ ጥያቄዎችን ይፈልጉ...',
  filterLabels: {
    page_type: 'ዓይነት',
    discipline: 'የትምህርት ዘርፍ',
    level: 'ደረጃ',
    audience: 'የታለመ ታዳሚ',
    research_method: 'የጥናት ንድፍ',
    page_kind: 'የገጽ ዓይነት',
  },
};

export default am;
