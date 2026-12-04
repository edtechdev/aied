/**
 * Copy for the newsletter archive (`/aied/news`) and the chrome of one issue.
 *
 * The issues themselves are English-only: they live in content/en/newsletters, carry
 * no translations, and their markdown is the whole body. What a translated reader
 * gets here is the surrounding copy, so a Spanish visitor can see what the
 * newsletter is, when issues appeared, and how to get back to the list.
 */
export interface NewsStrings {
  /** <title> and the page heading. The newsletter's name, printed verbatim. */
  title: string;
  /** Meta description. */
  description: string;
  /** What the newsletter is and who it is for. May contain inline HTML. */
  introHtml: string;
  /** The two feeds, and how they differ. May contain inline HTML. */
  feedsHtml: string;
  /** How to get the newsletter by email, through a feed-to-email service. */
  emailHtml: string;
  /** How to follow the newsletter on LinkedIn. May contain inline HTML. */
  linkedinHtml: string;
  /** Shown when no issue is published. */
  empty: string;
  /** Back-link on an issue page. */
  allIssues: string;
  /** Accessible name of the previous/next issue navigation. */
  otherIssuesAria: string;
  /** Previous/next issue links. `{issue}` is the issue number. */
  issueLabel: string;
}

const ta: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'கல்வியில் செயற்கை நுண்ணறிவு அறிவுத் தளத்தின் வாராந்திரச் செய்திமடல்: புதிய ஆய்வுகள் ஆசிரியர்கள், உருவாக்குநர்கள், ஆய்வாளர்கள் மற்றும் நிர்வாகிகளுக்கு என்ன பொருள் என்பதை விளக்குகிறது.',
  introHtml:
    '<a href="/aied/">கல்வியில் செயற்கை நுண்ணறிவு அறிவுத் தளத்திலிருந்து</a> வாராந்திரச் சுருக்கம்: அந்த வாரம் வெளியான புதிய ஆய்வுகள் ஆசிரியர்கள், உருவாக்குநர்கள், ஆய்வாளர்கள் மற்றும் நிர்வாகிகளுக்கு என்ன பொருள் என்பது. ஒவ்வொரு வெளியீடும் ஒவ்வொரு கூற்றுக்குப் பின்னுள்ள ஆய்வுக்கட்டுரையை இணைக்கிறது; கீழே உள்ள உள் பணிவிவரப் பட்டியல் தளத்திலேயே என்ன மாறியது என்பதைப் பதிவு செய்கிறது.',
  feedsHtml:
    'இதை இரண்டு RSS ஊட்டங்கள் வழங்குகின்றன. <a href="/aied/news/rss.xml">செய்திமடல் ஊட்டம்</a> வெளியீடுகளை மட்டும் கொண்டுள்ளது, வாரத்திற்கு ஒரு பதிவு. <a href="/aied/rss.xml">அறிவுத் தள ஊட்டம்</a> சேர்க்கப்படும் ஒவ்வொரு புதிய கட்டுரைச் சுருக்கத்தையும் கொண்டுள்ளது; வெளியீடுகள் எடுக்கப்படும் அதே பொருள்தான் அது, ஆனால் மிக அதிக விகிதத்தில்.',
  emailHtml:
    'ஒவ்வொரு வெளியீட்டையும் மின்னஞ்சலில் பெற, செய்திமடல் ஊட்டத்தை <a href="https://blogtrottr.com/">Blogtrottr</a>-இல் ஒட்டவும். நீங்கள் தேர்ந்தெடுக்கும் அட்டவணைப்படி ஒரு ஊட்டத்தை உங்கள் அஞ்சல் பெட்டிக்கு அனுப்பும் இலவச மூன்றாம் தரப்புச் சேவை இது. அதன் செய்திகளில் விளம்பரங்கள் இடம்பெறும்.',
  linkedinHtml:
    'அதை <a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a>-இலும் பின்தொடரலாம்; அங்கு ஒவ்வொரு வெளியீடும் உங்கள் ஊட்டத்தில் LinkedIn செய்திமடலாக வெளியாகிறது.',
  empty: 'இன்னும் எந்த வெளியீடும் வெளியிடப்படவில்லை.',
  allIssues: 'அனைத்து வெளியீடுகள்',
  otherIssuesAria: 'பிற வெளியீடுகள்',
  issueLabel: 'வெளியீடு {issue}',
};

export default ta;
