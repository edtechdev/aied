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

const ta: FaqStrings = {
  title: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
  h1: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
  introHtml:
    'இந்தப் பகுதி <strong>கல்வியில் செயற்கை நுண்ணறிவு</strong> பற்றிய பொதுவான கேள்விகளுக்கு விடையளிக்கிறது — கற்பித்தலிலும் கற்றலிலும் AI எவ்வாறு தாக்கம் செலுத்துகிறது என்பது குறித்து ஆய்வுகள் என்ன கூறுகின்றன, மேலும் ஆசிரியர்களும் விரிவுரையாளர்களும் கற்பித்தல் வடிவமைப்பாளர்களும் அந்தச் சான்றுகளை நடைமுறையில் எவ்வாறு பயன்படுத்தலாம் என்பதையும். ஒவ்வொரு விடையும் இந்த அறிவுத் தளம் முழுவதும் சுருக்கப்பட்ட ஆய்வுகளின் கண்டுபிடிப்புகளைத் தொகுத்து, கேள்வியைத் தொடர்புடைய <a href="/aied/concepts/">கருத்துகள்</a> மற்றும் கட்டுரைகளுடன் இணைத்து ஆழமான வாசிப்புக்கு வழிகாட்டுகிறது.',
  assistantHtml:
    'இங்கு விடையளிக்கப்படாத கேள்வி உள்ளதா? <a href="/aied/ai">உங்கள் சொந்த AI உதவியாளருடன் இந்த அறிவுத் தளத்தைப் பயன்படுத்துதல்</a> பக்கத்தைப் பயன்படுத்தி உங்கள் சொந்த உதவியாளரிடம் கேளுங்கள்; முழு அட்டவணையையும் ஒரு முகவருக்குக் காட்டி, ஆதாரங்களுடன் கூடிய மேற்கோள்களுடன் விடைகள் பெறுவது எப்படி என்பதை அது விளக்குகிறது.',
  empty: 'இன்னும் அடிக்கடி கேட்கப்படும் கேள்விகள் இல்லை.',
};

export default ta;
