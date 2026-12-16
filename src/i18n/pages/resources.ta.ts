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

const ta: ResourcesStrings = {
  title: 'வளங்கள்',
  h1: 'இலவசக் கருவிகள் மற்றும் வளங்கள்',
  introHtml: [
    'கல்வியில் AI-க்கான இலவசக் கருவிகள், தொகுப்புகள், கருவியமைப்புகள் மற்றும் கோப்பு வடிவங்களின் தேர்ந்தெடுத்த தொகுப்பு: முதலில் படிக்க வேண்டிய ஆய்வுகளை விட, இன்றே பயன்படுத்தக்கூடியவை இங்கு உள்ளன. இவற்றில் பெரும்பாலானவை ஆசிரியர்கள், கற்பித்தல் வடிவமைப்பாளர்கள், நூலகர்கள் மற்றும் ஆய்வாளர்களால் உருவாக்கப்பட்டவை; பலவற்றைத் தொழில்முறை உருவாக்குநர்கள் அல்லாதவர்கள் AI உதவியுடன் உருவாக்கியுள்ளனர்.',
  ],
  empty: 'இன்னும் வளங்கள் இல்லை.',
  groupLabels: {
    application: 'பயன்பாடுகள்',
    'ai tutor': 'AI பயில்விப்பாளர்கள்',
    'custom app builder': 'AI செயலிகள் மற்றும் கற்றல் பொருட்கள் உருவாக்கிகள் (RAG உடன்)',
    'agent skill': 'முகவர் திறன்கள்',
    'developer tool': 'உருவாக்குநர் மற்றும் சேவையகக் கருவிகள்',
    'prompt or gem library': 'prompt நூலகங்கள்',
    'collection of tools': 'கருவித் தொகுப்புகள்',
    'app gallery': 'வகுப்பறை செயலி காட்சியகங்கள்',
    'collection of activities': 'செயல்பாட்டுத் தொகுப்புகள்',
    'assessment instrument': 'மதிப்பீடு மற்றும் பின்னூட்டக் கருவிகள்',
    'open format or specification': 'திறந்த வடிவங்கள் மற்றும் விவரக்குறிப்புகள்',
    'research collection': 'ஆராய்ச்சி மற்றும் ஆதாரங்கள்',
    'ebook or guide': 'மின்னூல்கள் மற்றும் வழிகாட்டிகள்',
    'case study collection': 'வழக்கு ஆய்வுத் தொகுப்புகள்',
    'dataset or benchmark': 'தரவுத்தொகுப்புகள் மற்றும் அளவுகோல்கள்',
  },
  listUi: {
    search: 'ஆதாரங்களைத் தேடு',
    browseCategory: 'வகைகள்',
    all: 'அனைத்தும்',
    cost: 'செலவு',
    free: 'இலவசம்',
    freeAccount: 'கணக்குடன் இலவசம்',
    freemium: 'ஃப்ரீமியம்',
    openness: 'வெளிப்படைத்தன்மை',
    open: 'திறந்த மூலம் அல்லது திறந்த உரிமம்',
    notOpen: 'திறந்ததல்ல',
    openSource: 'திறந்த மூலம்',
    openLicensed: 'திறந்த உரிமம்',

    sort: 'வரிசைப்படுத்து',

    sortAdded: 'சமீபத்தில் சேர்க்கப்பட்டவை',
    sortName: 'பெயர் (A–Z)',
    sortUpdated: 'சமீபத்தில் புதுப்பிக்கப்பட்டவை',
    showing: '{total}-இல் {shown} காட்டப்படுகிறது',
    noResults: 'ஆதாரங்கள் எதுவும் கிடைக்கவில்லை.',
    clear: 'வடிகட்டிகளை அழி',
  },
};

export default ta;
