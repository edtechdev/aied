/**
 * Copy for the concept index page (`/aied/concepts/`). The concepts themselves
 * come from src/data/conceptIndex.ts, and the strand headings and blurbs are
 * generated from concepts.registry.yaml, so none of that list is repeated here.
 */
export interface ConceptsStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** What this page is and what a concept page holds. May contain inline HTML. */
  introHtml: string;
  /** Other ways into the knowledge base, and the offline editions. */
  browseHtml: string;
  /** Count line above the sections. `{count}` and `{strands}` are substituted. */
  countTemplate: string;
  /**
   * The one-sentence description under each section heading, keyed by the
   * section's English heading as it appears in src/data/conceptIndex.ts.
   * Sections with no blurb are omitted.
   */
  strandBlurbs: Record<string, string>;
  /** Shown when the registry yields no concepts. */
  empty: string;
}

const tl: ConceptsStrings = {
  title: 'Mga Konsepto',
  h1: 'Mga Konsepto',
  introHtml:
    'Ang bawat pahina ng konsepto sa site, sa parehong mga seksyon ng kaliwang sidebar. Sinasabi ng bawat isa kung ano ang ibig sabihin ng isang ideya sa AI at edukasyon, kung ano ang natuklasan ng pananaliksik tungkol dito, at kung aling mga pag-aaral ang pinagbabatayan nito. Ang <a href="/aied/concepts/ai-education/">AI sa Edukasyon</a> ang pangkalahatang konseptong nag-uugnay sa kanila.',
  browseHtml:
    'May bersyon din ang mga pahina ng konsepto bilang <a href="/aied/aied.epub">EPUB</a> o <a href="/aied/aied.pdf">PDF</a> para sa pagbasa offline. Para magsimula sa isang tanong, isang papel, isang tool, isang paghahanap, o sa iyong sariling assistant, tingnan ang <a href="/aied/faq">FAQ</a>, ang <a href="/aied/journal">talaan</a>, ang <a href="/aied/resources">mga mapagkukunan</a>, ang <a href="/aied/search">paghahanap</a>, o ang <a href="/aied/ai">pahina ng AI</a>.',
  countTemplate: '{count} pahina ng konsepto, na pinagsama-sama sa {strands} seksyon.',
  strandBlurbs: {
    'Foundations of AI in education':
      'Ang malawak na tingin sa larangan mismo: ano ang AI sa edukasyon, paano ito umunlad, at ang mga pangkalahatang tema (AI literacy, pakikipagtulungan ng tao at AI, ahensya) na humuhubog sa bawat ibang strand.',
    'Learning and instruction':
      'Paano sinusuportahan ng AI ang pagtuturo at pagkatuto, sa pamamagitan ng mga pedagogy, teorya ng pagkatuto, at prosesong nakaharap sa mag-aaral na pinapagana ng AI.',
    'Technologies and techniques':
      'Ang teknikal na antas: ang mga AI model at pamamaraang nagpapagana sa teknolohiya ng edukasyon, at ang learner modeling at tutoring system na nakatayo sa mga iyon.',
    'AI in the disciplines':
      'Paano inilalapat ang AI sa mga asignaturang akademiko at antas ng edukasyon: ang saklaw ng larangan sa mga paksa.',
    'Assessment and measurement':
      'Paano kapwa tinatasa ng AI ang mga mag-aaral at binabago nito kung paano natin sinusuri ang mga AI system at ang epekto ng mga ito.',
    'Equity, ethics, and responsible use':
      'Ang katarungan, access, at pananagutan ay sentral sa AI sa edukasyon.',
  },
  empty: 'Wala pang pahina ng konsepto.',
};

export default tl;
