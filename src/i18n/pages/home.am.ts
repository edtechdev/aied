/**
 * Home page copy, per locale. Each locale module exports the same keys, so the
 * page component (`src/components/pages/HomePage.astro`) renders any language with
 * no branching. HTML is allowed; internal links are authored exactly as in English
 * and are moved into the active locale by `localizeHtml` only for the routes that
 * actually have a translation.
 */
export interface HomeStrings {
  title: string;
  h1: string;
  introHtml: string;
  navHeading: string;
  navHtml: string;
  chatHeading: string;
  chatHtml: string;
  startingHeading: string;
  startingIntro: string;
  groups: Array<{ id: string; heading: string; html: string }>;
  statsHeading: string;
  statsIntro: string;
  /** One line under the starting-points heading, linking the takeaways FAQ. */
  takeawaysHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
  /** Home page concept map: node labels are looked up by concept slug. */
  conceptMap: {
    title: string;
    desc: string;
    navLabel: string;
    center: string;
    nodes: Record<string, string>;
  };
}

const am: HomeStrings = {
  title: 'መነሻ',
  h1: 'በትምህርት ውስጥ AI የእውቀት መሠረት',
  introHtml: `እንኳን ወደ በትምህርት ውስጥ AI የእውቀት መሠረት በደህና መጡ፤ ይህ ለሚያስተምሩ፣ ለሚማሩ፣ ለሚነድፉ ወይም ለሚያስተዳድሩ ሰዎች <a href="/aied/concepts/ai-education/">በትምህርት ውስጥ AI</a> ላይ የሚያተኩር ነፃ፣ የሕዝብ ጎራ ሀብት ነው። የቅርብ ጊዜ ክፍት ተደራሽ የትምህርት ምርምርን ያጠቃልላል፣ ያመሳስላልም። የ AI ወኪል ገጾቹን ከጣቢያው ገንቢ በሚሰጥ የአርትዖት መመሪያ መሠረት ይጽፋል፣ ያዘምናልም።`,
  navHeading: 'በጣቢያው ውስጥ ማሰስ',
  navHtml: `በግራ የጎን አሞሌ ውስጥ በጭብጥ የተደረገውን መረጃ ጠቋሚ ያስሱ፣ <a href="/aied/concepts/">የጽንሰ-ሐሳብ መረጃ ጠቋሚውን</a> ይክፈቱ፣ ወይም ስለ አንድ ርዕስ <a href="/aied/search">ይፈልጉ</a>። የጽሑፍ ገጾች አንድን የምርምር ወረቀት ወደ ዓላማው፣ ዘዴዎቹና ግኝቶቹ ያጠቃሉ፤ የጽንሰ-ሐሳብ ገጾች ምርምሩ ስለ አንድ ሐሳብ የሚለውን ሰብስበው ከሱ ጀርባ ካሉት ጥናቶች ጋር ያገናኛሉ። ከጥያቄ ለመጀመር <a href="/aied/faq">ተደጋጋሚ ጥያቄዎች</a> ጎብኚዎች በመጀመሪያ የሚጠይቁትን ይሸፍናል፣ ለምሳሌ የኮርስ AI ፖሊሲን ወይም የ AI መመርመሪያዎችን መጠቀም አለብን ስለሚለው ጥያቄ። ከመሣሪያ ለመጀመር <a href="/aied/resources">የሀብቶች ገጽ</a> ነፃ መሣሪያዎችንና ስብስቦችን ይዘረዝራል፤ እያንዳንዱን ማን እንደሠራው፣ ምን ዓይነት እንደሆነና ምን እንደሚያስከፍልም ይነግራል። ከላይ ያለው ካርታ መስኩን በአስራ ሁለት ጭብጦች ይከፍላል፤ ማዕከላዊው መስቀለኛ ደግሞ <a href="/aied/concepts/ai-education/">በትምህርት ውስጥ AI</a> ነው።`,
  chatHeading: 'ከእውቀት መሠረቱ ጋር ይወያዩ',
  chatHtml: `መላው የእውቀት መሠረት በማሽን ሊነበብ በሚችሉ ፋይሎችም ታትሟል፤ ስለዚህ የ AI ቻትቦት ወይም ወኪል ወደሱ በመመራት ገጾቹን የሚጠቅሱ መልሶች ማግኘት ይችላሉ። <a href="/aied/ai">prompts እዚህ አሉ</a>። አዲሶቹ ገጾች ወደ <a href="/aied/journal">መጽሔቱ</a> ይገባሉ፤ መጽሔቱም <a href="/aied/rss.xml">የ RSS ምግብ</a> አለው። ሳምንታዊ የዜና መጽሔት <a href="/aied/news/">AIEd Research Weekly Update</a> እነዚያ ጭማሪዎች ለአስተማሪዎች፣ ለገንቢዎች፣ ለተመራማሪዎችና ለአስተዳዳሪዎች ምን ማለት እንደሆኑ ይናገራል። ከመስመር ውጭ ለማንበብ <a href="/aied/aied.epub">EPUB</a> ወይም <a href="/aied/aied.pdf">PDF</a> ያውርዱ።`,
  startingHeading: 'ለየታዳሚው የሚመከሩ የመነሻ ነጥቦች',
  startingIntro: 'ከሚናዎ ጋር በሚስማማው ቡድን ይጀምሩ።',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'አስፈላጊ ጽንሰ-ሐሳቦች',
      html: `<a href="/aied/concepts/ai-literacy/">የ AI ክህሎት</a>፣ <a href="/aied/concepts/misconceptions/">ስለ AI የተሳሳቱ እምነቶች</a>፣ <a href="/aied/concepts/agentic-ai/">ወኪል AI</a>፣ <a href="/aied/concepts/cognitive-offloading/">የግንዛቤ ሸክምን ወደ ውጭ ማስተላለፍ</a>፣ እና <a href="/aied/concepts/interpreting-and-applying-aied-research/">ይህን ምርምር እንዴት መተርጎምና መተግበር</a> እንደሚቻል፣ አንድ ጥናት ጥያቄን እምብዛም ስለማይወስን ጨምሮ። <a href="/aied/concepts/">ሙሉ ዝርዝሩ</a> ሁሉንም ጭብጦች ይሸፍናል።`,
    },
    {
      id: 'instructors',
      heading: 'አስተማሪዎች',
      html: `<a href="/aied/concepts/teacher-role/">የሚለዋወጠው የማስተማር ሚና</a>፣ <a href="/aied/concepts/learning-design/">የመማር ንድፍ</a>፣ <a href="/aied/concepts/assessment/">ግምገማ</a>፣ <a href="/aied/concepts/feedback/">ግብረመልስ</a>፣ <a href="/aied/concepts/academic-integrity/">የአካዳሚክ ታማኝነት</a>፣ <a href="/aied/concepts/framing-ai-use-for-students/">የ AI አጠቃቀምን ማብራራት</a> እና <a href="/aied/concepts/reducing-ai-misuse/">አላግባብ መጠቀምን መቀነስ</a>። ለትምህርት ዓይነት ልዩ የሆኑ መሣሪያዎችንና ምሳሌዎችን በ<a href="/aied/concepts/discipline-specific-aied/">በራስዎ የትምህርት ዘርፍ ውስጥ AI</a> ይመልከቱ።`,
    },
    {
      id: 'developers',
      heading: 'ገንቢዎች',
      html: `<a href="/aied/concepts/educational-technology-developers/">ለትምህርት መገንባት</a>፣ <a href="/aied/concepts/ai-technologies/">ከሱ በታች ያሉት ቴክኖሎጂዎች</a>፣ <a href="/aied/concepts/intelligent-tutoring/">ብልህ የግል ማስተማር</a>፣ <a href="/aied/concepts/multimodal/">ብዙ-ዘዴ AI</a>፣ <a href="/aied/concepts/student-modeling/">የተማሪ ሞዴሊንግ</a>፣ እና <a href="/aied/concepts/llm-training-and-fine-tuning/">ለማስተማር ሞዴልን ማሠልጠንና ማስተካከል</a>።`,
    },
    {
      id: 'administrators',
      heading: 'አስተዳዳሪዎች',
      html: `<a href="/aied/concepts/administrator/">የአስተዳዳሪው ሚና</a>፣ <a href="/aied/concepts/governance/">የ AI አስተዳደር</a>፣ <a href="/aied/concepts/educational-policy-ai/">የተቋም ፖሊሲ</a>፣ <a href="/aied/concepts/legal-issues-and-risks/">የሕግ ጉዳዮችና አደጋዎች</a>፣ እና <a href="/aied/concepts/change-management/">የለውጥ አስተዳደር</a>።`,
    },
    {
      id: 'researchers',
      heading: 'ተመራማሪዎች',
      html: `<a href="/aied/concepts/research-methods-aied/">በ AIED የምርምር ዘዴዎች</a>፣ <a href="/aied/concepts/theories-and-frameworks/">ንድፈ-ሐሳቦችና ማዕቀፎች</a>፣ <a href="/aied/concepts/ai-ed-evaluation/">በትምህርት ውስጥ AI ጣልቃገብነትን መገምገም</a>፣ <a href="/aied/concepts/educational-measurement/">የትምህርት መለካት</a>፣ <a href="/aied/concepts/learning-gains/">የመማር ትርፍን መለካት</a>፣ እና <a href="/aied/concepts/limitations-in-aied-research/">የዚህ ማስረጃ መሠረት ተሻጋሪ ገደቦች</a>።`,
    },
  ],
  statsHeading: 'በእውቀት መሠረቱ ውስጥ ያለው',
  statsIntro:
    'እያንዳንዱ ገጽ ቀን ተሰጥቶታል፤ ከታች ያሉት ቁጥሮች አሁን የታተመውን ያንጸባርቃሉ፤ በዝርዝሩ መጨረሻ ያለው "መጨረሻ የተዘመነው" ቀን የቅርብ ጊዜው አርትዖ ነው።',
  conceptMap: {
    title: 'የበትምህርት ውስጥ AI ጽንሰ-ሐሳብ ካርታ',
    desc:
      'በመሃል ላይ በትምህርት ውስጥ AI ያለበት፣ ከአስራ ሁለት የላይኛው ደረጃ ጽንሰ-ሐሳቦች ጋር የተገናኘ ራዲያል ካርታ፦ ' +
      'ሞዴሊንግ፣ መማር፣ ፍትሐዊነት፣ ግብረመልስ፣ የ AI ክህሎት፣ ግምገማ፣ የትምህርት ዘርፎች፣ የማስተማሪያ ዘዴ፣ ' +
      'ሥነ-ምግባር፣ ቴክኖሎጂዎች፣ ውጤት ግምገማ እና ምርምር።',
    navLabel: 'የበትምህርት ውስጥ AI ጽንሰ-ሐሳቦች',
    center: 'በትምህርት ውስጥ AI',
    nodes: {
      'student-modeling': 'ሞዴሊንግ',
      'learning-theories': 'መማር',
      'equity-in-ai-education': 'ፍትሐዊነት',
      feedback: 'ግብረመልስ',
      'ai-literacy': 'የ AI ክህሎት',
      assessment: 'ግምገማ',
      'discipline-specific-aied': 'የትምህርት ዘርፎች',
      pedagogy: 'የማስተማሪያ ዘዴ',
      ethics: 'ሥነ-ምግባር',
      'ai-technologies': 'ቴክኖሎጂዎች',
      'ai-ed-evaluation': 'ውጤት ግምገማ',
      'research-methods-aied': 'ምርምር',
    },
  },
  takeawaysHtml:
    `ፈጣኑ መንገድ፦ <a href="/aied/faqs/takeaways/">ከምርምሩ ዋና ዋና ማጠቃለያዎች</a> — በሚና መሰረት በተለየ መንገድ ምን ማድረግ እንዳለብዎ።`,
  toc: [
    { text: 'በጣቢያው ውስጥ ማሰስ', slug: 'navigating-the-site', depth: 2 },
    { text: 'ከእውቀት መሠረቱ ጋር ይወያዩ', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'ለየታዳሚው የሚመከሩ የመነሻ ነጥቦች', slug: 'starting-points', depth: 2 },
    { text: 'አስፈላጊ ጽንሰ-ሐሳቦች', slug: 'essential-concepts', depth: 3 },
    { text: 'አስተማሪዎች', slug: 'instructors', depth: 3 },
    { text: 'ገንቢዎች', slug: 'developers', depth: 3 },
    { text: 'አስተዳዳሪዎች', slug: 'administrators', depth: 3 },
    { text: 'ተመራማሪዎች', slug: 'researchers', depth: 3 },
    { text: 'በእውቀት መሠረቱ ውስጥ ያለው', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default am;
