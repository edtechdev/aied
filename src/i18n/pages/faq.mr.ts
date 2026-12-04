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

const mr: FaqStrings = {
  title: 'सामान्य प्रश्न',
  h1: 'वारंवार विचारले जाणारे प्रश्न',
  introHtml:
    '<strong>शिक्षणातील AI</strong> विषयीच्या नेहमीच्या प्रश्नांची उत्तरे या विभागात आहेत — AI अध्यापन व अध्ययनावर कसा परिणाम करतो याबद्दल संशोधन काय सांगते, आणि शिक्षक, प्राध्यापक व अध्ययन-रचनाकार तो पुरावा व्यवहारात कसा आणू शकतात. प्रत्येक उत्तर या ज्ञानकोशात सारांशित संशोधनातील निष्कर्षांचे सार देतो, आणि प्रश्नाला सखोल वाचनासाठी संबंधित <a href="/aied/concepts/">संकल्पना</a> व लेखांशी जोडतो.',
  assistantHtml:
    'येथे उत्तर न मिळालेला प्रश्न आहे? <a href="/aied/ai">हा ज्ञानकोश तुमच्या स्वतःच्या AI सहाय्यकासह वापरा</a> या पानाचा वापर करून तुमच्या स्वतःच्या AI सहाय्यकाला विचारा; तेथे एजंटला संपूर्ण सूचीकडे वळवून पुरावा-आधारित, संदर्भासह उत्तरे कशी मिळवावी हे दाखवले आहे.',
  empty: 'अद्याप सामान्य प्रश्न नाहीत.',
};

export default mr;
