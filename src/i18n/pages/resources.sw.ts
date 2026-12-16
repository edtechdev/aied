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

const sw: ResourcesStrings = {
  title: 'Rasilimali',
  h1: 'Zana na Rasilimali za Bure',
  introHtml: [
    'Mkusanyiko uliochaguliwa wa zana, makusanyo, vyombo na fomati za bure za Akili Bandia katika elimu: mambo unayoweza kutumia leo badala ya utafiti ambao lazima kwanza usome. Zimetengenezwa hasa na walimu, wabunifu wa mafunzo, wakurasa wa maktaba na watafiti, na nyingi zilijengwa kwa msaada wa Akili Bandia na watu ambao si watengenezaji wa kitaalamu.',
    'Sio kila kitu kilicho hapa ni cha kuingiliana. Kando ya zana za kivinjari na walimu wa Akili Bandia, kuna maktaba za prompts zilizotayarishwa, makusanyo ya shughuli za darasani, hati za taarifu na sera, vyombo vya tathmini, na fomati za faili za wazi. Kila kipengele kinaunganisha na ukurasa kuhusu zana: ni nani aliyeitengeneza, ni kitu gani, kama msimbo wa chanzo uko wazi, inagharimu nini, na ni lini kiungo chake kilipokaguliwa mara ya mwisho.',
    'Kila kipengele kinaunganisha na tovuti ya nje ambayo hifadhi hii ya maarifa haidhibiti, na viungo hukaguliwa mara kwa mara; kila ukurasa unaonyesha tarehe ambayo kiungo chake kilithibitishwa mara ya mwisho. Kama zana imesogea, imefungwa, au haipo na inastahili kuwa hapa, <a href=\"https://github.com/edtechdev/aied/issues\" target=\"_blank\" rel=\"noopener\">fungua issue</a> kwenye hazina ya msimbo.',
  ],
  empty: 'Hakuna rasilimali bado.',
  groupLabels: {
    application: 'Programu',
    'ai tutor': 'Walimu wa Akili Bandia',
    'custom app builder': 'Wajenzi wa programu na nyenzo za kujifunzia za AI (pamoja na RAG)',
    'agent skill': 'Ujuzi wa wakala',
    'developer tool': 'Zana za watengenezaji na seva',
    'prompt or gem library': 'Maktaba za prompts',
    'collection of tools': 'Makusanyo ya zana',
    'app gallery': 'Matunzio ya programu za darasa',
    'collection of activities': 'Makusanyo ya shughuli',
    'assessment instrument': 'Zana za tathmini na maoni',
    'open format or specification': 'Fomati na vigezo vya wazi',
    'research collection': 'Utafiti na ushahidi',
    'ebook or guide': 'Vitabu vya elektroniki na miongozo',
    'case study collection': 'Makusanyo ya masomo ya kesi',
    'dataset or benchmark': 'Seti za data na vipimo',
  },
  listUi: {
    search: 'Tafuta rasilimali',
    all: 'Zote',
    cost: 'Gharama',
    free: 'Bure',
    freeAccount: 'Bure kwa akaunti',
    freemium: 'Freemium',
    openness: 'Uwazi',
    open: 'Chanzo huria au leseni huria',
    notOpen: 'Si huria',
    openSource: 'Chanzo huria',
    openLicensed: 'Leseni huria',

    sort: 'Panga kwa',
    sortName: 'Jina (A–Z)',
    sortUpdated: 'Zilizosasishwa hivi karibuni',
    showing: 'Onyesha {shown} kati ya {total}',
    noResults: 'Hakuna rasilimali iliyopatikana.',
    clear: 'Futa vichujio',
  },
};

export default sw;
