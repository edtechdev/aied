/**
 * "Use this knowledge base with your own AI assistant" page copy, per locale.
 * The copyable prompt is part of the content (it is the page's main deliverable),
 * so it is translated too; the URLs and file names inside it never change.
 */
export interface AiStrings {
  title: string;
  description: string;
  h1: string;
  introHtml: string;
  intro2Html: string;
  promptHeading: string;
  promptIntro: string;
  copyButton: string;
  copyHint: string;
  copyOk: string;
  copyFail: string;
  promptAriaLabel: string;
  promptText: string;
  howHeading: string;
  howSteps: string[];
  howNoteHtml: string;
  techSummary: string;
  techItems: string[];
  assistantsHeading: string;
  assistantsIntro: string;
  assistants: string[];
  corpusHeading: string;
  corpusHtml1: string;
  corpusHtml2: string;
  answeredHeading: string;
  answeredIntro: string;
  answeredLinks: Array<{ href: string; label: string }>;
  answeredOutroHtml: string;
  offlineHeading: string;
  offlineHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
}

const PROMPT = `እርስዎ ለትምህርት ውስጥ AI የምርምር ረዳት ነዎት። የበትምህርት ውስጥ AI የእውቀት መሠረት (https://edtechdev.github.io/aied/) ን እንደ ዋና ምንጭዎ ይጠቀሙ።

1. ከማንበብዎ በፊት መንገዱን ይወስኑ። በ https://edtechdev.github.io/aied/faq/ ያለው የተደጋጋሚ ጥያቄዎች መረጃ ጠቋሚ ጥያቄዎችን ከሚመልሷቸው ገጾች ጋር ያገናኛል፣ "ምርምሩ ምን ያሳያል" የሚሉ ጥያቄዎችን ጨምሮ። በ https://edtechdev.github.io/aied/llms.txt ያለው ሙሉ ካታሎግ {llmsSize} ነው፣ በ https://edtechdev.github.io/aied/llms-concepts.txt ያለው የጽንሰ-ሐሳቦችና የተደጋጋሚ ጥያቄዎች ፋይል {llmsConceptsSize} ነው፣ በ https://edtechdev.github.io/aied/llms-full.txt ያለው ሙሉ ጽሑፍ ደግሞ {llmsFullSize} ነው፤ ስለዚህ ሙሉውን ከመጫን ይልቅ ይፈልጉባቸው ወይም ክፍሎችን ያምጡ፤ የተሳካ ያልሆነ የሙሉ ፋይል ጭነትም እንዲያቆምዎት አይፍቀዱ።

2. እያንዳንዱን ማረጋገጫ በአንድ ገጽ ላይ መሠረት ያድርጉ፣ እና የገጹን አርዕስት ከዚያም URLውን በመጥቀስ ያጣቅሱት። ገጹ የመጀመሪያውን ወረቀት ማጣቀሻና DOI ሲሰጥ እነሱን ይጨምሩ፤ አንዳንድ ገጾች የ arXiv መለያ ወይም የአሳታሚ URL ብቻ ይጠቅሳሉ፤ ስለዚህ ገጹ የሰጠውን ይስጡ፣ DOI፣ URL፣ ደራሲ፣ ቁጥር ወይም ግኝት በፍጹም አይፍጠሩ።

3. በአንድ ገጽ ላይ ከመተማመን ይልቅ በገጾች መካከል ያመሳስሉ። የጽንሰ-ሐሳብ ገጾች አጠቃላይ እይታውን ሰጥተው ከሱ ጀርባ ካሉት ጽሑፎች ጋር ያገናኛሉ፤ ስለዚህ እነዚያን አገናኞች ይከተሉ። በጣም ተዛማጅ ከሆኑት ገጾች ሦስት እስከ አምስት ያንብቡ፣ ተመሳሳይ ጥናቶችን መደጋገም ሲጀምሩ ያቁሙ፣ እና ያላነበቡትን ይናገሩ። የእውቀት መሠረቱ ርዕሱን በጎረቤት መስክ ውስጥ ብቻ ከሸፈነው ይህን ይናገሩ እና በአናሎጂ ይመልሱ።

4. ከማስረጃው ጥንካሬ ጋር ይጣጣሙ። ያልተደገፈ አፈጻጸምን የሚለኩ ቁጥጥር ያላቸው ወይም በዘፈቀደ የተመደቡ ሙከራዎች በጣም ጠንካራ ናቸው፣ ቀጥሎ ለህትመት አድልዎ የተስተካከሉ ሜታ-ትንታኔዎች፣ ቀጥሎ ግምገማዎች፣ ቀጥሎ የመጀመሪያ ሙከራዎች፣ የፖሊሲ ትንታኔዎችና አስተያየቶች፤ አንድ ትንሽ ጥናት ስምምነት አይደለም። መለያዎች፣ ታዳሚ፣ ደረጃና የእምነት ደረጃዎች በእያንዳንዱ ገጽ የ Markdown ምንጭ ላይ በ https://raw.githubusercontent.com/edtechdev/aied/main/&lt;section&gt;/&lt;slug&gt;.md ይገኛሉ፣ በሚታየው ገጽ ላይ አይደሉም፤ ስለዚህ ማረጋገጥ ካልቻሉ ጽሑፉ ጥናቱን እንዴት እንደሚገልጽ በመመልከት ይፍረዱ እና ያንን እንዳደረጉ ይናገሩ።

5. ጥያቄው በሚጠይቀው ደረጃ ይመልሱ፣ እና በመጨረሻ በጣም ተዛማጅ የሆኑትን ገጾችና ተደጋጋሚ ጥያቄዎች በመመከር ይዘጉ።

ከ "LLM" ይልቅ "generative AI" የሚለውን ቃል ይመርጡ። የእውቀት መሠረቱ በመደበኛነት ይዘመናል፤ በ https://edtechdev.github.io/aied/journal/ ያለው የመጽሔት ገጽ አዲሶቹን ጭማሪዎች ይዘረዝራል።

ምሳሌ፦ "ምርምሩ ስለ ተማሪዎች ጽሑፍ የ AI ግብረመልስ ምን ይላል?" የተደጋጋሚ ጥያቄዎች መረጃ ጠቋሚውን ይመልከቱ፣ በጣም ተዛማጅ የሆኑትን የጽሕፈትና የግብረመልስ ገጾች እንዲሁም የሚጠቅሷቸውን ጥናቶች ያንብቡ፣ ከዚያም በማጣቀሻና በአገናኝ ይመልሱ።`;

const am: AiStrings = {
  title: 'ይህን የእውቀት መሠረት ከራስዎ AI ረዳት ጋር ይጠቀሙ',
  description: 'የበትምህርት ውስጥ AI የእውቀት መሠረትን ከራስዎ ቻትቦት ወይም ወኪል ጋር ለመጠቀም የሚቀዳና የሚለጠፍ prompt።',
  h1: 'ይህን የእውቀት መሠረት ከራስዎ AI ረዳት ጋር ይጠቀሙ',
  introHtml: `የትኛውንም የ AI ቻትቦት ወይም ወኪል ወደዚህ የእውቀት መሠረት ያመላክቱ፤ ከራሱ ትውስታ ይልቅ ከእነዚህ ገጾች መልስ ይሰጣል። ከታች ያለውን prompt ይቅዱ፣ እንደ መጀመሪያ መልዕክትዎ ወደ ረዳትዎ ይለጥፉት፣ ከዚያ ጥያቄዎን ይጠይቁ። ጥሩ መልስ የወሰደባቸውን ገጾች ስም ይጠቅሳል እና ወደ እነሱ ያገናኛል፤ ስለዚህ ምንጮቹን ራስዎ ማረጋገጥ ይችላሉ።`,
  intro2Html: `ምንም መጫን አያስፈልግም። promptን ማለፍ ከፈለጉ፣ <a href="#ready-made-assistants">የተዘጋጁ ረዳቶች</a> ይህን ይዘት አስቀድመው ያውቃሉ።`,
  promptHeading: 'የሚቀዳው prompt',
  promptIntro: 'ይህን ከጥያቄዎ በፊት ይለጥፉ። ድረ-ገጽ ማንበብ ከሚችል ወይም የተለጠፈ ሰነድ ከሚወስድ ማንኛውም ቻትቦት ወይም ወኪል ጋር ይሠራል። prompt ከሳጥኑ ከሚያሳየው ይበልጣል፤ አዝራሩ ሁሉንም ይቀዳል።',
  copyButton: '📋 promptን ወደ ቅንጥብ ሰሌዳ ቅዳ',
  copyHint: 'ከዚያ ወደ ረዳትዎ ይለጥፉት እና ጥያቄዎን ይጠይቁ።',
  copyOk: '✅ ተቀድቷል!',
  copyFail: '❌ መቅዳት አልተሳካም',
  promptAriaLabel: 'የሚቀዳ prompt',
  promptText: PROMPT,
  howHeading: 'እንዴት እንደሚጠቀሙበት',
  howSteps: [
    '<strong>promptን ይቅዱ</strong> ከላይ ባለው አዝራር።',
    '<strong>ወደ ረዳትዎ ይለጥፉት</strong> እንደ መጀመሪያ መልዕክት። አብዛኛውን ጊዜ እንደተረዳ ምላሽ ይሰጣል።',
    '<strong>ጥያቄዎን ይጠይቁ</strong> በቀላል ቋንቋ፣ ለምሳሌ "ምርምሩ በትልቅ ክፍሎች ውስጥ ስለ AI ግብረመልስ ምን ይላል?" ወይም "የ AI መመርመሪያዎችን መጠቀም አለብን?"',
    '<strong>አገናኞቹን ያረጋግጡ።</strong> ጥሩ መልስ የተጠቀመባቸውን ገጾች ስም ይጠቅሳል። ስም የሌላቸው በራስ መተማመን የተሞሉ ማረጋገጫዎች ካገኙ "ይህ ከየትኛው ገጽ ነው?" ብለው መልሱ እና እንደገና እንዲሞክር ይጠይቁ።',
  ],
  howNoteHtml: `ይህ ድረ-ገጽ ማሰስ በሚችሉ ረዳቶች ውስጥ በተሻለ ይሠራል፣ ምክንያቱም prompt ወደሚያነቡት ገጾች ይመራቸዋል። የእርስዎ አገናኞችን መክፈት ካልቻለ የእውቀት መሠረቱን ጽሑፍም ጭምር ያያይዙ፦ <a href="/aied/llms-full.txt">የሙሉ ጽሑፍ ፋይሉን ያውርዱ</a> አንድ ጊዜ፣ ወደ ውይይቱ ይስቀሉት ወይም ይለጥፉት፣ እና promptን ከሱ ጋር ይጠቀሙ። እሱ {llmsFullSize} የሆነ አንድ የጽሑፍ ፋይል ነው። ብዙ የቻት ምርቶች የዚያን መጠን ፋይል ውድቅ ያደርጋሉ፣ ስለዚህ <a href="/aied/llms-concepts.txt">llms-concepts.txt</a>ም አለ፣ ሁሉንም የጽንሰ-ሐሳብና የተደጋጋሚ ጥያቄ ገጾች በሙሉ በ {llmsConceptsSize}። መጀመሪያ ወደዚያ ይሂዱ፦ ጽንሰ-ሐሳቦቹ ምርምሩ የሚያሳየውን የሚያጠቃልሉ ናቸው፣ ተደጋጋሚ ጥያቄዎቹ እነዚያ ማጠቃለያዎች የሚመልሷቸው ጥያቄዎች ናቸው፣ እያንዳንዱም የጽንሰ-ሐሳብ ገጽ ከሱ ጀርባ ያሉትን ወረቀቶች ያገናኛል።`,
  techSummary: 'ለ URL ከ prompt ይልቅ ለሚፈልጉ መሣሪያዎች የቴክኒክ ማስታወሻዎች',
  techItems: [
    '<a href="/aied/llms.txt">llms.txt</a>፦ የሁሉም ገጾች ካታሎግ፣ ለየራሱ አንድ መስመር፣ ጣቢያን ከማንበብ በፊት ለሚመዘግቡ መሣሪያዎች',
    '<a href="/aied/llms-full.txt">llms-full.txt</a>፦ የእውቀት መሠረቱ ሙሉ ጽሑፍ በአንድ ፋይል፣ {llmsFullSize}',
    '<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>፦ የጽንሰ-ሐሳብና የተደጋጋሚ ጥያቄ ገጾች ሙሉ ጽሑፍ፣ {llmsConceptsSize}፣ ትልቁን ፋይል ለሚያስተባብሩ መሣሪያዎችና ውይይቶች',
    '<a href="/aied/sitemap-index.xml">Sitemap</a>፦ እያንዳንዱ የገጽ አድራሻ',
    '<a href="/aied/rss.xml">RSS ምግብ</a>፦ አዲስና የተዘመኑ ገጾች',
  ],
  assistantsHeading: 'የተዘጋጁ ረዳቶች',
  assistantsIntro: 'ምንም ማዋቀር ካልፈለጉ ከእነዚህ የተዘጋጁ ረዳቶች አንዱን ይጠቀሙ፦',
  assistants: [
    '<strong>Gemini Notebook</strong>፦ በተመሳሳይ ይዘት ላይ የተገነባ <a href="https://notebooklm.google.com/notebook/7de87d06-8998-4f0a-81f5-c2523fc635d0?utm_source=nlmm_share" target="_blank" rel="noopener">notebook</a>፣ በራስ-ሰር የተፈጠሩ ሪፖርቶች፣ ኢንፎግራፊክስ፣ ፖድካስት፣ ስላይዶች እና <a href="https://youtu.be/mUJOSigOOkQ?is=veEKHgQsreaqLC4d" target="_blank" rel="noopener">ቪዲዮ</a> ጋር።',
    '<strong>AI in Education Advisor</strong>፣ ከዚህ የእውቀት መሠረት የሚመልስ <a href="https://gemini.google.com/customize/skills/d/1oRhk2pouJb-RpTE36aAMaIRfJrBdMR95?usp=sharing" target="_blank" rel="noopener">Gemini Skill</a>። <a href="https://docs.google.com/document/d/1_6JIp40v9k42ifmANsmLHtKE5Xxgvl1uGHVUYe0gnc0/edit?usp=drivesdk" target="_blank" rel="noopener">ብጁ መመሪያዎቹ</a> ለሁሉም ክፍት ናቸው፣ እና ከእውቀት መሠረቱ ቋሚ ቅጂ ተገንብቷል፤ ስለዚህ ከአዲሶቹ ገጾች በላይ ሊዘገይ ይችላል።',
  ],
  corpusHeading: 'በእውቀት መሠረቱ ውስጥ ያለው',
  corpusHtml1: `ከአንድ ሺህ በላይ የምርምር ማጠቃለያዎች የግል ማስተማርንና የ AI አስተማሪዎችን፣ ግምገማንና ግብረመልስን፣ የአካዳሚክ ታማኝነትን፣ የ AI ክህሎትን፣ የአስተማሪዎችና የመምህራን ልማትን፣ ፍትሐዊነትንና ተደራሽነትን፣ ግላዊነትን፣ ፖሊሲንና አስተዳደርን፣ እንዲሁም እንደ የግንዛቤ ሸክም ማስተላለፍና የተማሪ ተነሳሽነት ያሉ የመማር ሳይንስ ርዕሶችን ይሸፍናሉ። እያንዳንዱ ማጠቃለያ በሙሉ ማጣቀሻና ከመጀመሪያው ወረቀት ጋር በማገናኘት ይጠናቀቃል፤ ስለዚህ ረዳትዎ ማጣቀሻውን ማስተላለፍ ይችላል።`,
  corpusHtml2: `ሦስት ዓይነት ገጾች የተለያዩ ጥያቄዎችን ይመልሳሉ፦ <a href="/aied/concepts/">የጽንሰ-ሐሳብ ገጾች</a> ምርምሩ ስለ አንድ ሐሳብ የሚለውን ጠቅለል አድርገው ከሱ ጀርባ ካሉት ጥናቶች ጋር ያገናኛሉ፣ የጽሑፍ ገጾች በአንድ ጊዜ አንድ ወረቀት ይሸፍናሉ፣ ተደጋጋሚ ጥያቄዎቹም ከአስተማሪዎችና ከአስተዳዳሪዎች የሚመጡ ተግባራዊ ጥያቄዎችን ይመልሳሉ። አጠቃላይ እይታ ሲፈልጉ የጽንሰ-ሐሳብ ገጽ ይጠይቁ፣ ማስረጃ ሲፈልጉ ደግሞ ከሱ ጀርባ ያሉትን ጽሑፎች።`,
  answeredHeading: 'አስቀድመው የተመለሱ ጥያቄዎች',
  answeredIntro: 'ሰዎች ለ AI በመጀመሪያ ከሚጠይቁት ጥያቄዎች ብዙዎቹ እዚህ በእጅ ተመልሰዋል፣ ምርምሩም አብሮ ተያይዟል፦',
  answeredLinks: [
    { href: '/aied/faqs/course-ai-policy/', label: 'የኮርስ AI ፖሊሲ እንዴት እጽፍና ለተማሪዎች እንዴት አስታውቅ?' },
    { href: '/aied/faqs/reduce-ai-cheating/', label: 'በኮርሴ ውስጥ በ AI የሚደረግ ማጭበርበርን እንዴት መቀነስ እችላለሁ?' },
    { href: '/aied/faqs/should-we-use-ai-detectors/', label: 'የ AI መመርመሪያዎችን መጠቀም አለብን?' },
    { href: '/aied/faqs/redesign-assessment-ai-era/', label: 'ግምገማ ለ AI ዘመን እንዴት እንደገና መንደፍ አለበት?' },
    { href: '/aied/faqs/reducing-over-reliance/', label: 'ተማሪዎች በ AI ላይ ከመጠን በላይ እንዳይተማመኑ እንዴት ላደርግ?' },
    { href: '/aied/faqs/institutional-ai-policy/', label: 'የተቋም AI ፖሊሲን እንዴት እንጽፋለን እንዴትስ እንተገብራለን?' },
  ],
  answeredOutroHtml: `ከመጠየቅዎ በፊት <a href="/aied/faq/">የተደጋጋሚ ጥያቄዎች ሙሉ ዝርዝር</a> መመልከት ጠቃሚ ነው፤ promptም ረዳትዎ መጀመሪያ ያንን ዝርዝር እንዲመረምር ይነግረዋል።`,
  offlineHeading: 'የእውቀት መሠረቱን ከመስመር ውጭ ያንብቡ',
  offlineHtml: `የእውቀት መሠረቱን ለኢ-አንባቢ፣ ለስልክ፣ ለታብሌት ወይም ለኮምፒውተር እንደ <a href="/aied/aied.epub">EPUB</a> ወይም <a href="/aied/aied.pdf">PDF</a> ማውረድም ይችላሉ። እነዚህ የመስመር ውጭ ዕትሞች የጽንሰ-ሐሳብ ገጾችንና ተደጋጋሚ ጥያቄዎችን ይይዛሉ፣ የጽሑፍ ማጠቃለያዎችን አይደለም።`,
  toc: [
    { text: 'የሚቀዳው prompt', slug: 'the-prompt', depth: 2 },
    { text: 'እንዴት እንደሚጠቀሙበት', slug: 'how-to-use-it', depth: 2 },
    { text: 'የተዘጋጁ ረዳቶች', slug: 'ready-made-assistants', depth: 2 },
    { text: 'በእውቀት መሠረቱ ውስጥ ያለው', slug: 'what-is-in-the-knowledge-base', depth: 2 },
    { text: 'አስቀድመው የተመለሱ ጥያቄዎች', slug: 'already-answered', depth: 2 },
    { text: 'የእውቀት መሠረቱን ከመስመር ውጭ ያንብቡ', slug: 'read-offline', depth: 2 },
  ],
};

export default am;
