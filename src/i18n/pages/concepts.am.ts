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

const am: ConceptsStrings = {
  title: 'ጽንሰ-ሐሳቦች',
  h1: 'ጽንሰ-ሐሳቦች',
  introHtml:
    'በጣቢያው ላይ ያለው እያንዳንዱ የጽንሰ-ሐሳብ ገጽ፣ ከግራ የጎን አሞሌ ጋር በተመሳሳይ ክፍሎች ተደራጅቷል። እያንዳንዱ ገጽ ከትምህርት ውስጥ AI መስክ አንድ ሐሳብ ምን ማለት እንደሆነ፣ ምርምሩ ስለሱ ምን እንዳገኘና የትኞቹን ጥናቶች እንደሚጠቅስ ይናገራል። <a href="/aied/concepts/ai-education/">በትምህርት ውስጥ AI</a> ሁሉንም የሚያሰባስብ ጣሪያ ጽንሰ-ሐሳብ ነው።',
  browseHtml:
    'የጽንሰ-ሐሳብ ገጾቹ ከመስመር ውጭ ለማንበብ እንደ <a href="/aied/aied.epub">EPUB</a> ወይም <a href="/aied/aied.pdf">PDF</a> ይገኛሉ። በምትኩ ከጥያቄ፣ ከጽሑፍ፣ ከመሣሪያ፣ ከፍለጋ ወይም ከራስዎ ረዳት መጀመር ከፈለጉ <a href="/aied/faq">ተደጋጋሚ ጥያቄዎች</a>፣ <a href="/aied/journal">መጽሔት</a>፣ <a href="/aied/resources">ሀብቶች</a>፣ <a href="/aied/search">ፍለጋ</a> ወይም <a href="/aied/ai">የ AI ገጽ</a> ይመልከቱ።',
  countTemplate: '{count} የጽንሰ-ሐሳብ ገጾች፣ በ {strands} ክፍሎች የተከፋፈሉ።',
  strandBlurbs: {
    'Foundations of AI in education':
      'የመስኩ ጣሪያ እይታ፦ በትምህርት ውስጥ AI ምን እንደሆነ፣ እንዴት እንደዳበለና ሌሎቹን ሁሉ የሚቀርጹት ተሻጋሪ ጭብጦች — የ AI ክህሎት፣ የሰውና AI ትብብር፣ የተማሪ ተነሳሽነት።',
    'Learning and instruction':
      'AI በማስተማርና በመማር ላይ የሚሰጠው ድጋፍ፣ በሚሠራባቸው የማስተማሪያ ዘዴዎች፣ የመማር ንድፈ-ሐሳቦችና የተማሪን የመማር ሂደቶች አማካኝነት።',
    'Technologies and techniques':
      'ቴክኒካዊው ክፍል፦ የትምህርት ቴክኖሎጂን የሚያንቀሳቅሱት የ AI ሞዴሎችና ዘዴዎች፣ እንዲሁም በእነሱ ላይ የተገነቡት የተማሪ ሞዴሊንግና የማስተማሪያ ሥርዓቶች።',
    'AI in the disciplines':
      'AI በተለያዩ የትምህርት ዓይነቶችና ደረጃዎች ላይ እንዴት እንደሚተገበር፦ የመስኩ የትምህርት ዘርፍ ሽፋን።',
    'Assessment and measurement':
      'AI ተማሪዎችን እንዴት እንደሚገመግም፣ እንዲሁም የ AI ሥርዓቶችንና ተጽዕኖቸውን የምንገመግምበትን መንገድ እንዴት እንደሚቀይር።',
    'Equity, ethics, and responsible use':
      'ፍትሐዊነት፣ ተደራሽነትና ኃላፊነት በትምህርት ውስጥ AI ውስጥ ማዕከላዊ ናቸው።',
  },
  empty: 'እስካሁን የጽንሰ-ሐሳብ ገጾች የሉም።',
};

export default am;
