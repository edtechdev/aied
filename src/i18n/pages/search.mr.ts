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

const mr: SearchStrings = {
  title: 'शोध',
  h1: 'शोध',
  intro: 'लेख व संकल्पनांमध्ये शोधा. निकाल अरुंद करण्यासाठी गाळण्या वापरा.',
  corpusIntro:
    'ज्ञानकोशातील सर्व काही शोधण्यायोग्य आहे — सामान्य प्रश्न आणि मोफत साधने व संसाधने पाने यासह. सध्या त्यात आहे:',
  placeholder: 'लेख, संकल्पना आणि सामान्य प्रश्न शोधा...',
  filterLabels: {
    page_type: 'प्रकार',
    discipline: 'विषय',
    level: 'स्तर',
    audience: 'अभिप्रेत प्रेक्षक',
    research_method: 'अभ्यासाची रचना',
    page_kind: 'पानाचा प्रकार',
  },
};

export default mr;
