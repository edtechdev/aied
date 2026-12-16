/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
export interface ResourcesStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraphs, in order. May contain inline HTML. */
  introHtml: string[];
  /** Shown when the collection is empty. */
  empty: string;
  /** Group heading per `resource_type` slug. */
  groupLabels: Record<string, string>;
  /** Labels for the searchable, sortable resource list. */
  listUi: {
    search: string;
    all: string;
    cost: string;
    free: string;
    freeAccount: string;
    freemium: string;
    openness: string;
    open: string;
    notOpen: string;
    openSource: string;
    openLicensed: string;
    sort: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const am: ResourcesStrings = {
  title: 'ሀብቶች',
  h1: 'ነፃ መሣሪያዎችና ሀብቶች',
  introHtml: [
    'ለትምህርት ውስጥ AI የተመረጡ ነፃ መሣሪያዎች፣ ስብስቦች፣ መለኪያዎችና ቅርጸቶች፦ መጀመሪያ ማንበብ ከሚያስፈልጋቸው ምርምሮች ይልቅ ዛሬውኑ ሊጠቀሙባቸው የሚችሉ ነገሮች። አብዛኞቹ በአስተማሪዎች፣ በማስተማሪያ ንድፍ አውጪዎች፣ በቤተ-መጽሐፍት ሠራተኞችና በተመራማሪዎች የተሠሩ ናቸው፤ ብዙዎቹም ሙያዊ የሶፍትዌር ገንቢዎች ባልሆኑ ሰዎች በ AI እገዛ ተገንብተዋል።',
    'እዚህ ያለው ሁሉ በይነተገናኝ አይደለም። ከአሳሽ መሣሪያዎችና ከ AI አስተማሪዎች ጎን ለጎን የተዘጋጁ prompts ቤተ-መጽሐፍት፣ የክፍል እንቅስቃሴዎች ስብስቦች፣ የመረጃና የፖሊሲ ሰነዶች፣ የግምገማ መለኪያዎችና ክፍት የፋይል ቅርጸቶች አሉ። እያንዳንዱ መዝገብ ስለ መሣሪያው ወደሚያሳውቅ ገጽ ያገናኛል፦ ማን እንደሠራው፣ ምን ዓይነት ነገር እንደሆነ፣ ምንጭ ኮዱ ክፍት ስለመሆኑ፣ ምን እንደሚያስከፍልና አገናኙ መጨረሻ የተረጋገጠበት ቀን።',
    'እያንዳንዱ መዝገብ ይህ የእውቀት መሠረት የማይቆጣጠረውን የውጭ ድረ-ገጽ ያገናኛል፤ አገናኞቹም በየጊዜው ይፈተሻሉ፤ እያንዳንዱ ገጽ አገናኙ መጨረሻ የተረጋገጠበትን ቀን ያሳያል። መሣሪያ ከተዛወረ፣ ከተዘጋ፣ ወይም እዚህ መኖር ያለበት ሆኖ ከጎደለ፣ <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">በማከማቻው ላይ ጉዳይ ይክፈቱ</a>።',
  ],
  empty: 'እስካሁን ሀብቶች የሉም።',
  groupLabels: {
    application: 'መተግበሪያዎች',
    'ai tutor': 'የ AI አስተማሪዎች',
    'custom app builder': 'የAI መተግበሪያና የመማር ቁሳቁስ ገንቢዎች (በ RAG)',
    'agent skill': 'የወኪል ክህሎቶች',
    'developer tool': 'የገንቢና የአገልጋይ መሣሪያዎች',
    'prompt or gem library': 'የ prompt ቤተ-መጽሐፍት',
    'collection of tools': 'የመሣሪያዎች ስብስቦች',
    'app gallery': 'የክፍል መተግበሪያ ጋለሪዎች',
    'collection of activities': 'የእንቅስቃሴዎች ስብስቦች',
    'assessment instrument': 'የግምገማና የግብረመልስ መሣሪያዎች',
    'open format or specification': 'ክፍት ቅርጸቶችና ዝርዝር መግለጫዎች',
    'research collection': 'ምርምርና ማስረጃ',
    'ebook or guide': 'ኢመጽሐፍትና መመሪያዎች',
    'case study collection': 'የጉዳይ ጥናት ስብስቦች',
    'dataset or benchmark': 'የውሂብ ስብስቦችና መመዘኛዎች',
  },
  listUi: {
    search: 'ሀብቶችን ፈልግ',
    all: 'ሁሉም',
    cost: 'ወጪ',
    free: 'ነፃ',
    freeAccount: 'ነፃ በመለያ',
    freemium: 'ፍሪሚየም',
    openness: 'ግልጽነት',
    open: 'ክፍት ምንጭ ወይም ክፍት ፈቃድ',
    notOpen: 'ክፍት አይደለም',
    openSource: 'ክፍት ምንጭ',
    openLicensed: 'ክፍት ፈቃድ',

    sort: 'በመደርደር',
    sortName: 'ስም (A–Z)',
    sortUpdated: 'በቅርብ የተዘመኑ',
    showing: 'ከ{total} ውስጥ {shown} እየታዩ',
    noResults: 'ምንም ሀብቶች አልተገኙም።',
    clear: 'ማጣሪያዎችን አጽዳ',
  },
};

export default am;
