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

const hi: ResourcesStrings = {
  title: 'संसाधन',
  h1: 'मुफ़्त उपकरण और संसाधन',
  introHtml: [
    'शिक्षा में AI के लिए चयनित मुफ़्त उपकरण, संग्रह, साधन और प्रारूप: ऐसी चीज़ें जिन्हें आप आज ही उपयोग कर सकते हैं, न कि वह शोध जिसे पहले पढ़ना पड़े। इन्हें मुख्य रूप से शिक्षकों, अनुदेशात्मक डिज़ाइनरों, पुस्तकालयाध्यक्षों और शोधकर्ताओं ने बनाया है, और इनमें से कई ऐसे लोगों ने AI की सहायता से बनाए हैं जो पेशेवर डेवलपर नहीं हैं।',
    'यहाँ सब कुछ इंटरैक्टिव नहीं है। ब्राउज़र उपकरणों और AI शिक्षकों के साथ आपको तैयार प्रॉम्प्ट के संग्रह, कक्षा गतिविधियों के संग्रह, ब्रीफ़िंग और नीति दस्तावेज़, मूल्यांकन साधन और खुले फ़ाइल प्रारूप भी मिलेंगे। प्रत्येक प्रविष्टि उपकरण के बारे में एक पृष्ठ से जुड़ती है: इसे किसने बनाया, यह किस प्रकार की चीज़ है, क्या इसका स्रोत कोड खुला है, इसके उपयोग पर क्या खर्च आता है, और इसका लिंक आखिरी बार कब जाँचा गया था।',
    'प्रत्येक प्रविष्टि किसी बाहरी साइट से जुड़ती है, जिसे यह ज्ञान आधार नियंत्रित नहीं करता, और लिंक की समय-समय पर दोबारा जाँच होती है। प्रत्येक पृष्ठ वह तारीख दिखाता है जब उसका लिंक आखिरी बार पुष्ट किया गया था। यदि कोई उपकरण स्थान बदल चुका है, बंद हो गया है, या यहाँ होने योग्य है पर मौजूद नहीं है, तो रिपॉज़िटरी पर <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">एक इश्यू खोलें</a>।',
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
    sortName: 'नाम (A–Z)',
    sortUpdated: 'हाल ही में अपडेट किए गए',
    showing: '{total} में से {shown} दिखाए जा रहे हैं',
    noResults: 'कोई संसाधन नहीं मिला।',
    clear: 'फ़िल्टर साफ़ करें',
  },
};

export default hi;