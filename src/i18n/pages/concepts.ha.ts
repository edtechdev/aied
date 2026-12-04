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

const ha: ConceptsStrings = {
  title: 'Raʼayoyi',
  h1: 'Raʼayoyi',
  introHtml:
    'Duk shafukan raʼayi a yanar gizon, a cikin sassan da sandan gefen hagu yake. Kowanne yana bayanin abin da wani raʼayi a AI da ilimi ke nufi, abin da bincike ya gano game da shi, da nazarin da ya ɗebo bayanai. <a href="/aied/concepts/ai-education/">AI a Ilimi</a> ita ce babbar mahaɗa da ke haɗa su.',
  browseHtml:
    'Shafukan raʼayi suna kuma zuwa a matsayin <a href="/aied/aied.epub">EPUB</a> ko <a href="/aied/aied.pdf">PDF</a> don karatu ba tare da intanet ba. Don fara daga tambaya, takarda, kayan aiki, bincike, ko naka mataimaki maimakon haka, duba <a href="/aied/faq">Tambayoyi</a>, <a href="/aied/journal">jarida</a>, <a href="/aied/resources">albarkatu</a>, <a href="/aied/search">bincike</a>, ko <a href="/aied/ai">shafin AI</a>.',
  countTemplate: 'shafukan raʼayi guda {count}, an raba su cikin sassa {strands}.',
  strandBlurbs: {
    'Foundations of AI in education':
      'Babban kallo kan fannin kansa: menene AI a ilimi, yadda ya bunƙasa, da jigogin da ke ratsa kowane fage (ilimin AI, haɗin gwiwar ɗan adam da AI, ikon yanke shawara) waɗanda ke siffata kowane fage.',
    'Learning and instruction':
      'Yadda AI ke tallafa wa koyarwa da koyo, ta hanyar dabarun koyarwa, kaʼidojin koyo, da matakan da ke fuskantar ɗalibi da AI ke aiki a cikinsu.',
    'Technologies and techniques':
      'Layer ɗin fasaha: samfuran AI da hanyoyin da ke ƙarfafa fasahar ilimi, da tsarin tsara siffar ɗalibi da koyarwa da aka gina a kansu.',
    'AI in the disciplines':
      'Yadda ake amfani da AI a cikin fannonin ilimi da matakan ilimi: yadda fannin ke rufe fannoni dabam-dabam.',
    'Assessment and measurement':
      'Yadda AI ke auna ɗalibai kuma ke sake siffanta yadda muke kimanta tsarin AI da tasirinsa.',
    'Equity, ethics, and responsible use': 'Adalci, samun dama, da alhaki suna da muhimmanci a AI a ilimi.',
  },
  empty: 'Babu shafukan raʼayi tukuna.',
};

export default ha;
