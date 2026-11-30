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

const tl: FaqStrings = {
  title: 'FAQ',
  h1: 'Mga Madalas Itanong',
  introHtml:
    'Sinasagot ng seksyong ito ang mga karaniwang tanong tungkol sa <strong>AI sa edukasyon</strong> — kung ano ang sinasabi ng pananaliksik tungkol sa epekto ng AI sa pagtuturo at pagkatuto, at paano maisasapraktika ng mga guro, instruktor, at instructional designer ang ebidensyang iyon. Binubuod ng bawat sagot ang mga natuklasan mula sa pananaliksik na naisama sa base ng kaalamang ito, at iniuugnay ang tanong sa mga kaugnay na <a href="/aied/concepts/">konsepto</a> at artikulo para sa mas malalim na pagbasa.',
  assistantHtml:
    'May tanong na hindi nasagot dito? Itanong ito sa sarili mong AI assistant gamit ang pahinang <a href="/aied/ai">Gamitin ang Base ng Kaalamang Ito sa Sarili Mong AI Assistant</a>, na nagpapakita kung paano ituro sa isang agent ang buong catalog para sa mga sagot na may batayan at sipi.',
  empty: 'Wala pang FAQ.',
  sectionHeadings: {
    "Start here": "Magsimula rito",
    "Course and institutional policy": "Patakaran sa kurso at institusyon",
    "Designing courses and activities": "Pagdidisenyo ng mga kurso at gawain",
    "Assessment, feedback and integrity": "Pagtatasa, feedback at integridad",
    "How students learn and use AI": "Paano natututo at gumagamit ng AI ang mga mag-aaral",
    "Particular learners, access and wellbeing": "Mga partikular na mag-aaral, access at kagalingan",
    "Careers and AI literacy": "Karera at AI literacy",
    "Building and evaluating educational AI": "Pagbuo at pagsusuri ng AI sa edukasyon",
    "Research practice": "Praktika sa pananaliksik",
  },
  sectionBlurbs: {
    "Start here": "Dalawang malawak na tanong na sulit basahin bago ang mga partikular na tanong, saan man sa mga tungkuling ito nabibilang ang papel mo.",
    "Course and institutional policy": "Para sa mga gurong nagsusulat ng mga patakarang babasahin ng mga mag-aaral, at para sa mga administrador at faculty developer na nagtatakda nito sa antas ng programa.",
    "Designing courses and activities": "Para sa sinumang nagpapasya kung saan papasok ang AI sa isang gawain, isang semestre o isang online na kurso, at para sa mga gurong gustong mabawi ang panahong dapat ibinigay sa kanila ng AI.",
    "Assessment, feedback and integrity": "Ang pinakamalaking pangkat, dahil dito pinakamalinaw ang ebidensya at dito bumabagsak ang mga kahihinatnan sa rekord ng isang mag-aaral.",
    "How students learn and use AI": "Para sa mga tanong tungkol sa tunay na natatamo ng mga mag-aaral, sa panganib na mawala sa kanila, at kung paano pananatilihin ang pagkatuto sa kanila.",
    "Particular learners, access and wellbeing": "Para sa mga guro at support staff na nag-aangkop ng disenyo sa mga taong talagang nasa silid, at para sa mga administrador na nag-iisip tungkol sa mga wala.",
    "Careers and AI literacy": "Para sa mga curriculum designer at program lead na sumasagot sa mga mag-aaral na nagtatanong kung para saan ang lahat ng ito.",
    "Building and evaluating educational AI": "Para sa mga developer, instructional designer at mananaliksik na naglalabas ng tutor, simulation o platform sa isang tunay na kurso.",
    "Research practice": "Para sa mga mananaliksik na nag-uulat, nagsusuri o nagpaplano ng gawain sa larangang ito.",
  },
};

export default tl;
