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

const mr: ResourcesStrings = {
  title: 'संसाधने',
  h1: 'मोफत साधने व संसाधने',
  introHtml: [
    'शिक्षणातील AI साठी निवडक मोफत साधने, संग्रह, मापनसाधने व स्वरूपांचा संच: आधी वाचावे लागणारे संशोधन नव्हे, तर आजच वापरता येणाऱ्या गोष्टी. यांपैकी बहुतेक शिक्षक, अध्ययन-रचनाकार, ग्रंथपाल व संशोधक यांनी तयार केली आहेत, आणि अनेक व्यावसायिक विकसक नसलेल्या लोकांनी AI च्या मदतीने बनवली आहेत.',
  ],
  empty: 'अद्याप संसाधने नाहीत.',
  groupLabels: {
    application: 'अनुप्रयोग',
    'ai tutor': 'AI शिकवणी',
    'custom app builder': 'AI ॲप व शिक्षणसाहित्य बांधणारे (RAG सह)',
    'agent skill': 'एजंट कौशल्ये',
    'developer tool': 'विकसक व सर्व्हर साधने',
    'prompt or gem library': 'prompt संग्रह',
    'collection of tools': 'साधनांचे संग्रह',
    'app gallery': 'वर्गातील अनुप्रयोग दालने',
    'collection of activities': 'उपक्रमांचे संग्रह',
    'assessment instrument': 'मूल्यांकन व अभिप्राय साधने',
    'open format or specification': 'मुक्त स्वरूपे व तपशिले',
    'research collection': 'संशोधन आणि पुरावे',
    'ebook or guide': 'ई-पुस्तके व मार्गदर्शके',
    'case study collection': 'प्रकरण-अभ्यास संग्रह',
    'dataset or benchmark': 'माहितीसंच व मापदंड',
  },
  listUi: {
    search: 'संसाधने शोधा',
    browseCategory: 'श्रेणी',
    all: 'सर्व',
    cost: 'खर्च',
    free: 'मोफत',
    freeAccount: 'खात्यासह मोफत',
    freemium: 'फ्रीमियम',
    openness: 'खुलीपणा',
    open: 'ओपन सोर्स किंवा खुले परवाने',
    notOpen: 'खुले नाही',
    openSource: 'ओपन सोर्स',
    openLicensed: 'खुले परवाने',

    sort: 'यानुसार क्रमवारी',

    sortAdded: 'नवीनतम जोडलेले',
    sortName: 'नाव (A–Z)',
    sortUpdated: 'अलीकडे अद्ययावत',
    showing: '{total} पैकी {shown} दाखवत आहे',
    noResults: 'कोणतेही संसाधन सापडले नाही.',
    clear: 'फिल्टर साफ करा',
  },
};

export default mr;
