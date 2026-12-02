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

const ms: ConceptsStrings = {
  title: 'Konsep',
  h1: 'Konsep',
  introHtml:
    'Setiap halaman konsep di laman ini, dalam bahagian yang sama seperti bar sisi kiri. Setiap satu menyatakan apa maksud sesuatu idea dalam AI dan pendidikan, apa yang ditemui penyelidikan tentangnya, dan kajian mana yang menjadi asasnya. <a href="/aied/concepts/ai-education/">AI dalam Pendidikan</a> ialah payung yang menghubungkan kesemuanya.',
  browseHtml:
    'Halaman konsep juga tersedia sebagai <a href="/aied/aied.epub">EPUB</a> atau <a href="/aied/aied.pdf">PDF</a> untuk bacaan di luar talian. Untuk bermula daripada soalan, kertas kerja, alat, carian atau pembantu anda sendiri, lihat <a href="/aied/faq">Soalan Lazim</a>, <a href="/aied/journal">jurnal</a>, <a href="/aied/resources">sumber</a>, <a href="/aied/search">carian</a>, atau <a href="/aied/ai">halaman AI</a>.',
  countTemplate: '{count} halaman konsep, dikumpulkan dalam {strands} bahagian.',
  strandBlurbs: {
    'Foundations of AI in education':
      'Pandangan payung tentang bidang ini sendiri: apa itu AI dalam pendidikan, bagaimana ia berkembang, dan tema rentas bidang (literasi AI, kerjasama manusia dan AI, agensi) yang membentuk setiap aliran lain.',
    'Learning and instruction':
      'Bagaimana AI menyokong pengajaran dan pembelajaran, melalui pedagogi, teori pembelajaran dan proses berorientasikan pelajar yang menjadi tempat AI beroperasi.',
    'Technologies and techniques':
      'Lapisan teknikal: model dan kaedah AI yang menggerakkan teknologi pendidikan, serta sistem pemodelan pelajar dan tutoran yang dibina di atasnya.',
    'AI in the disciplines':
      'Bagaimana AI digunakan merentas mata pelajaran akademik dan tahap pendidikan: liputan bidang subjek dalam bidang ini.',
    'Assessment and measurement':
      'Bagaimana AI menilai pelajar sekali gus membentuk semula cara kita menilai sistem AI dan kesannya.',
    'Equity, ethics, and responsible use':
      'Keadilan, akses dan tanggungjawab merupakan teras kepada AI dalam pendidikan.',
  },
  empty: 'Belum ada halaman konsep.',
};

export default ms;
