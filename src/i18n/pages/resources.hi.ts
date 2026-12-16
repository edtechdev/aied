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
    browseCategory: string;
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
    sortAdded: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const hi: ResourcesStrings = {
  title: 'संसाधन',
  h1: 'मुफ़्त उपकरण और संसाधन',
  introHtml: [
    'शिक्षा में AI के लिए चयनित मुफ़्त उपकरण, संग्रह, साधन और प्रारूप: ऐसी चीज़ें जिन्हें आप आज ही उपयोग कर सकते हैं, न कि वह शोध जिसे पहले पढ़ना पड़े। इन्हें मुख्य रूप से शिक्षकों, अनुदेशात्मक डिज़ाइनरों, पुस्तकालयाध्यक्षों और शोधकर्ताओं ने बनाया है, और इनमें से कई ऐसे लोगों ने AI की सहायता से बनाए हैं जो पेशेवर डेवलपर नहीं हैं।',
  ],
  empty: 'अभी कोई संसाधन नहीं है।',
  groupLabels: {
    application: 'एप्लिकेशन',
    'ai tutor': 'AI शिक्षक',
    'custom app builder': 'AI ऐप और शिक्षण-सामग्री बिल्डर (RAG के साथ)',
    'agent skill': 'एजेंट कौशल',
    'developer tool': 'डेवलपर और सर्वर टूल्स',
    'prompt or gem library': 'प्रॉम्प्ट संग्रह',
    'collection of tools': 'उपकरणों के संग्रह',
    'app gallery': 'कक्षा ऐप गैलरी',
    'collection of activities': 'गतिविधियों के संग्रह',
    'assessment instrument': 'मूल्यांकन और प्रतिक्रिया उपकरण',
    'open format or specification': 'खुले प्रारूप और विशिष्टियाँ',
    'research collection': 'अनुसंधान और प्रमाण',
    'ebook or guide': 'ई-पुस्तकें और मार्गदर्शिकाएँ',
    'case study collection': 'केस अध्ययन संग्रह',
    'dataset or benchmark': 'डेटासेट और बेंचमार्क',
  },
  listUi: {
    search: 'संसाधन खोजें',
    browseCategory: 'श्रेणियाँ',
    all: 'सभी',
    cost: 'लागत',
    free: 'मुफ़्त',
    freeAccount: 'खाते के साथ मुफ़्त',
    freemium: 'फ़्रीमियम',
    openness: 'खुलापन',
    open: 'ओपन सोर्स या खुला लाइसेंस',
    notOpen: 'खुला नहीं',
    openSource: 'ओपन सोर्स',
    openLicensed: 'खुला लाइसेंस',

    sort: 'इसके अनुसार क्रमबद्ध करें',

    sortAdded: 'नवीनतम जोड़े गए',
    sortName: 'नाम (A–Z)',
    sortUpdated: 'हाल ही में अपडेट किए गए',
    showing: '{total} में से {shown} दिखाए जा रहे हैं',
    noResults: 'कोई संसाधन नहीं मिला।',
    clear: 'फ़िल्टर साफ़ करें',
  },
};

export default hi;