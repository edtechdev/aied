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

const ar: ResourcesStrings = {
  title: 'الموارد',
  h1: 'أدوات وموارد مجانية',
  introHtml: [
    'مجموعة منتقاة من الأدوات والمجموعات وأدوات القياس والصيغ المجانية الخاصة بالذكاء الاصطناعي في التعليم: أشياء يمكنك استخدامها اليوم، لا بحوث عليك قراءتها أولًا. ومعظمها من إعداد معلّمين ومصمّمي تعلّم وأمناء مكتبات وباحثين، وكثير منها بُني بمساعدة الذكاء الاصطناعي من أشخاص ليسوا مطوّرين محترفين.',
    'وليس كل ما هنا تفاعليًا. فإلى جانب أدوات المتصفح والمعلّمين الأذكياء، ستجد مكتبات من المطالبات الجاهزة، ومجموعات من أنشطة الصف، ووثائق إحاطة وسياسات، وأدوات تقييم، وصيغ ملفات مفتوحة. وكل مدخل يربط بصفحة عن الأداة تبيّن من صنعها، ونوعها، وهل الشيفرة المصدرية مفتوحة، وكلفة استخدامها، وتاريخ آخر تحقق من رابطها.',
    'وكل مدخل يربط بموقع خارجي لا تتحكم فيه قاعدة المعارف هذه، وتُعاد مراجعة الروابط دوريًا؛ وتعرض كل صفحة تاريخ آخر تأكيد لرابطها. وإذا انتقلت أداة، أو صارت مغلقة، أو كان ينبغي أن تكون هنا وهي غائبة، فافتح <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">مسألة (issue)</a> على المستودع.',
  ],
  empty: 'لا توجد موارد بعد.',
  groupLabels: {
    application: 'تطبيقات',
    'ai tutor': 'معلّمون أذكياء',
    'custom app builder': 'منشئو تطبيقات ومواد تعلم بالذكاء الاصطناعي (بدعم RAG)',
    'agent skill': 'مهارات للوكلاء الأذكياء',
    'developer tool': 'أدوات للمطورين والخوادم',
    'prompt or gem library': 'مكتبات المطالبات',
    'collection of tools': 'مجموعات أدوات',
    'app gallery': 'معارض تطبيقات الصفوف',
    'collection of activities': 'مجموعات أنشطة',
    'assessment instrument': 'أدوات التقييم والتغذية الراجعة',
    'open format or specification': 'صيغ ومواصفات مفتوحة',
    'research collection': 'البحث والأدلة',
    'ebook or guide': 'كتب إلكترونية وأدلة',
    'case study collection': 'مجموعات دراسات حالة',
    'dataset or benchmark': 'مجموعات بيانات ومعايير قياس',
  },
  listUi: {
    search: 'ابحث في الموارد',
    all: 'الكل',
    cost: 'التكلفة',
    free: 'مجاني',
    freeAccount: 'مجاني بحساب',
    freemium: 'مجاني جزئياً',
    openness: 'الانفتاح',
    open: 'مفتوح المصدر أو مرخّص علنًا',
    notOpen: 'غير مفتوح',
    openSource: 'مفتوح المصدر',
    openLicensed: 'مرخّص علنًا',

    sort: 'ترتيب حسب',
    sortName: 'الاسم (A–Z)',
    sortUpdated: 'الأحدث تحديثًا',
    showing: 'عرض {shown} من {total}',
    noResults: 'لم يتم العثور على موارد.',
    clear: 'مسح عوامل التصفية',
  },
};

export default ar;