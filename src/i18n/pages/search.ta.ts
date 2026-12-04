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

const ta: SearchStrings = {
  title: 'தேடல்',
  h1: 'தேடல்',
  intro: 'கட்டுரைகள் மற்றும் கருத்துகளில் தேடுங்கள். முடிவுகளைக் குறுக்க வடிகட்டிகளைப் பயன்படுத்துங்கள்.',
  corpusIntro:
    'அறிவுத் தளத்தில் உள்ள அனைத்தையும் தேடலாம் — அடிக்கடி கேட்கப்படும் கேள்விகள், இலவசக் கருவிகள் மற்றும் வளங்கள் பக்கங்கள் உட்பட. தற்போது இதில் உள்ளவை:',
  placeholder: 'கட்டுரைகள், கருத்துகள் மற்றும் அடிக்கடி கேட்கப்படும் கேள்விகளைத் தேடுங்கள்...',
  filterLabels: {
    page_type: 'வகை',
    discipline: 'துறை',
    level: 'நிலை',
    audience: 'இலக்குப் பார்வையாளர்கள்',
    research_method: 'ஆய்வு வடிவமைப்பு',
    page_kind: 'பக்க வகை',
  },
};

export default ta;
