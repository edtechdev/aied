/**
 * Copy for the FAQ index page (`/aied/faq`). The questions themselves come from
 * the `faqs` collection.
 */
export interface FaqStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraph. May contain inline HTML and links. */
  introHtml: string;
  /** Second intro paragraph, pointing at the bring-your-own-assistant page. */
  assistantHtml: string;
  /** Shown when the collection is empty. */
  empty: string;
  /**
   * Optional localized labels for the FAQ index sections, keyed by the English
   * heading from src/data/faqIndex.ts. A locale without an entry falls back to the
   * English heading, which is the site's usual rule for an untranslated heading.
   */
  sectionHeadings?: Record<string, string>;
  /** Optional localized section blurbs, keyed the same way. */
  sectionBlurbs?: Record<string, string>;
}

const am: FaqStrings = {
  title: 'ተደጋጋሚ ጥያቄዎች',
  h1: 'ተደጋጋሚ ጥያቄዎች',
  introHtml:
    'ይህ ክፍል ስለ <strong>በትምህርት ውስጥ AI</strong> የተለመዱ ጥያቄዎችን ይመልሳል — AI በማስተማርና በመማር ላይ ምን ተጽዕኖ እንደሚያሳድር ምርምሩ ምን እንደሚል፣ እንዲሁም አስተማሪዎች፣ መምህራንና የማስተማሪያ ንድፍ አውጪዎች ይህን ማስረጃ በተግባር እንዴት እንደሚጠቀሙበት። እያንዳንዱ መልስ በዚህ የእውቀት መሠረት ውስጥ ከተጠቃለሉት ጥናቶች የተገኙ ውጤቶችን ያጠራቅማል፤ ጥያቄውንም ለተጨማሪ ንባብ ከሚጠቅሱት <a href="/aied/concepts/">ጽንሰ-ሐሳቦች</a>ና ጽሑፎች ጋር ያገናኛል።',
  assistantHtml:
    'እዚህ ያልተመለሰ ጥያቄ አለዎት? <a href="/aied/ai">ይህን የእውቀት መሠረት ከራስዎ AI ረዳት ጋር ይጠቀሙ</a> ገጹን ተጠቅመው የራስዎን ረዳት ይጠይቁ፤ ወኪልን ወደ ሙሉ ካታሎጉ እንዴት ማመላከት እንደሚቻልና የተመሠረተ መልስ ከማጣቀሻ ጋር እንዴት ማግኘት እንደሚቻል ያሳያል።',
  empty: 'እስካሁን ተደጋጋሚ ጥያቄዎች የሉም።',
};

export default am;
