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

const bn: ResourcesStrings = {
  title: 'রিসোর্স',
  h1: 'বিনামূল্যের টুল ও রিসোর্স',
  introHtml: [
    'শিক্ষায় কৃত্রিম বুদ্ধিমত্তার জন্য বিনামূল্যের টুল, সংগ্রহ, যন্ত্র ও ফরম্যাটের একটি নির্বাচিত সেট: এমন জিনিস যা আপনি আজই ব্যবহার করতে পারেন, আগে পড়তে হবে এমন গবেষণা নয়। এগুলো বেশিরভাগ শিক্ষক, ইনস্ট্রাকশনাল ডিজাইনার, লাইব্রেরিয়ান ও গবেষকদের দ্বারা তৈরি, এবং অনেকগুলি AI সহায়তায় তৈরি যারা পেশাদার ডেভেলপার নন।',
    'এখানকার সবকিছু ইন্টারঅ্যাক্টিভ নয়। ব্রাউজার টুল ও AI টিউটরের পাশাপাশি প্রস্তুত প্রম্পটের লাইব্রেরি, ক্লাসরুম কার্যক্রমের সংগ্রহ, ব্রিফিং ও নীতি নথি, মূল্যায়ন যন্ত্র, এবং খোলা ফাইল ফরম্যাটও পাওয়া যাবে। প্রতিটি এন্ট্রি টুলটি সম্পর্কে একটি পৃষ্ঠার সঙ্গে যুক্ত, যেখানে বলা থাকে কে তৈরি করেছে, এটি কী ধরনের জিনিস, সোর্স কোড খোলা কি না, ব্যবহারের খরচ কী, এবং লিঙ্ক সর্বশেষ কবে যাচাই করা হয়েছে।',
    'প্রতিটি এন্ট্রি এমন একটি বাইরের সাইটে লিঙ্ক করে যা এই নলেজ বেস নিয়ন্ত্রণ করে না, আর লিঙ্কগুলো পর্যায়ক্রমে যাচাই করা হয়; প্রতিটি পৃষ্ঠায় দেখানো হয় কবে লিঙ্কটি সর্বশেষ নিশ্চিত করা হয়েছে। কোনো টুল সরানো হয়েছে, বন্ধ হয়ে গেছে, বা এখানে থাকার যোগ্য কিন্তু নেই, তাহলে রিপোজিটরিতে <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">একটি ইস্যু খুলুন</a>।',
  ],
  empty: 'এখনও কোনো রিসোর্স নেই।',
  groupLabels: {
    application: 'অ্যাপ্লিকেশন',
    'ai tutor': 'AI টিউটর',
    'custom app builder': 'AI অ্যাপ ও শেখার উপকরণ তৈরির বিল্ডার (RAG সমর্থনসহ)',
    'agent skill': 'এজেন্ট স্কিল',
    'developer tool': 'ডেভেলপার ও সার্ভার টুলস',
    'prompt or gem library': 'প্রম্পট লাইব্রেরি',
    'collection of tools': 'টুলের সংগ্রহ',
    'app gallery': 'ক্লাসরুম অ্যাপ গ্যালারি',
    'collection of activities': 'কার্যক্রমের সংগ্রহ',
    'assessment instrument': 'মূল্যায়ন ও প্রতিক্রিয়ার সরঞ্জাম',
    'open format or specification': 'খোলা ফরম্যাট ও স্পেসিফিকেশন',
    'research collection': 'গবেষণা ও প্রমাণ',
    'ebook or guide': 'ইবুক ও গাইড',
    'case study collection': 'কেস স্টাডির সংগ্রহ',
    'dataset or benchmark': 'ডেটাসেট ও বেঞ্চমার্ক',
  },
  listUi: {
    search: 'রিসোর্স খুঁজুন',
    all: 'সব',
    cost: 'খরচ',
    free: 'বিনামূল্যে',
    freeAccount: 'অ্যাকাউন্টসহ বিনামূল্যে',
    freemium: 'ফ্রিমিয়াম',
    openness: 'উন্মুক্ততা',
    open: 'ওপেন সোর্স বা উন্মুক্ত লাইসেন্স',
    notOpen: 'উন্মুক্ত নয়',
    openSource: 'ওপেন সোর্স',
    openLicensed: 'উন্মুক্ত লাইসেন্স',

    sort: 'সাজান',
    sortName: 'নাম (A–Z)',
    sortUpdated: 'সাম্প্রতিক হালনাগাদ',
    showing: '{total}-এর মধ্যে {shown}টি দেখানো হচ্ছে',
    noResults: 'কোনো রিসোর্স পাওয়া যায়নি।',
    clear: 'ফিল্টার মুছুন',
  },
};

export default bn;
