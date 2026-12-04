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

const ha: FaqStrings = {
  title: 'Tambayoyi',
  h1: 'Tambayoyin da Ake Yawan Yi',
  introHtml:
    'Wannan sashe yana amsa tambayoyin da aka saba yi kan <strong>AI a ilimi</strong> — abin da bincike ya ce kan yadda AI ke shafar koyarwa da koyo, da yadda malamai, masu koyarwa, da masu tsara koyarwa za su iya aiwatar da wannan shaidar. Kowace amsa tana taƙaita sakamakon binciken da aka taƙaita a cikin wannan rijiyar ilimi, tana danganta tambayar da <a href="/aied/concepts/">raʼayoyin</a> da muƙalolin da suka dace don ƙarin karatu.',
  assistantHtml:
    'Kana da tambayar da ba a amsa ta a nan ba? Yi wa naka mataimakin AI tambaya ta amfani da shafin <a href="/aied/ai">Yi Amfani da Wannan Rijiyar Ilimi da Naka Mataimakin AI</a>, wanda ke nuna yadda ake nuna wa wakili cikakken katalo don amsoshi masu tushe da ambato.',
  empty: 'Babu tambayoyi tukuna.',
};

export default ha;
