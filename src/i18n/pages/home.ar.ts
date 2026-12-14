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

const ar: HomeStrings = {
  title: 'الرئيسية',
  h1: 'قاعدة المعارف للذكاء الاصطناعي في التعليم',
  introHtml: `مرحبًا بكم في قاعدة المعارف للذكاء الاصطناعي في التعليم، مورد مجاني يقع في الملكية العامة يتناول <a href="/aied/concepts/ai-education/">الذكاء الاصطناعي في التعليم</a>، وهو موجَّه إلى من يُعلّمونه أو يدرسونه أو يصمّمونه أو يديرونه. وهو يلخّص البحوث التعليمية الحديثة مفتوحة الوصول ويجمع بينها. ويكتب الصفحات ويحدّثها وكيل ذكاء اصطناعي، بإرشاد تحريري من مطوّر الموقع.`,
  navHeading: 'التنقّل في الموقع',
  navHtml: `تصفّح الفهرس في الشريط الجانبي الأيسر، وهو مرتّب حسب المحاور، وافتح <a href="/aied/concepts/">فهرس المفاهيم</a>، أو <a href="/aied/search">ابحث</a> عن موضوع. وصفحات المقالات تكثّف بحثًا واحدًا في غرضه وطرائقه ونتائجه؛ أما صفحات المفاهيم فتجمع ما تقوله البحوث عن فكرة واحدة وتربط بالدراسات التي تقف خلفها. وللبدء من سؤال، تغطي <a href="/aied/faq">الأسئلة الشائعة</a> ما يسأل عنه الزوار أولًا، مثل سياسة المقرر بشأن الذكاء الاصطناعي أو ما إذا كان ينبغي تشغيل كواشف الذكاء الاصطناعي. وللبدء من أداة، تسرد <a href="/aied/resources">صفحة الموارد</a> أدوات ومجموعات مجانية، مع بيان من صنع كل واحد منها وكلفته. والخريطة أعلاه تجمع هذا المجال في اثني عشر محورًا، و<a href="/aied/concepts/ai-education/">الذكاء الاصطناعي في التعليم</a> عقدتها المركزية.`,
  chatHeading: 'محادثة قاعدة المعارف',
  chatHtml: `قاعدة المعارف كلها منشورة أيضًا في ملفات قابلة للقراءة آليًا، فيمكنك توجيه روبوت محادثة أو وكيل ذكاء اصطناعي إليها والحصول على أجوبة تستشهد بالصفحات. <a href="/aied/ai">والمطالبات موجودة هنا</a>. وتُضاف الصفحات الجديدة إلى <a href="/aied/journal">السجل</a>، وله <a href="/aied/rss.xml">خلاصة RSS</a>. وهناك رسالة إخبارية أسبوعية، <a href="/aied/news/">AIEd Research Weekly Update</a>، تبيّن ما تعنيه هذه الإضافات للمعلّمين والمطوّرين والباحثين والإداريين. وللقراءة دون اتصال، نزّل <a href="/aied/aied.epub">نسخة EPUB</a> أو <a href="/aied/aied.pdf">نسخة PDF</a>.`,
  startingHeading: 'نقاط انطلاق مقترحة حسب الفئة',
  startingIntro: 'ابدأ بالفئة التي تناسب دورك.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'المفاهيم الأساسية',
      html: `<a href="/aied/concepts/ai-literacy/">الثقافة بالذكاء الاصطناعي</a> (AI literacy)، و<a href="/aied/concepts/misconceptions/">المفاهيم الخاطئة عن الذكاء الاصطناعي</a>، و<a href="/aied/concepts/agentic-ai/">الذكاء الاصطناعي الوكيلي</a>، و<a href="/aied/concepts/cognitive-offloading/">التفريغ المعرفي</a>، و<a href="/aied/concepts/interpreting-and-applying-aied-research/">كيف تقرأ بحوث الذكاء الاصطناعي في التعليم وتطبّقها</a>، بما في ذلك سبب أن بحثًا واحدًا نادرًا ما يحسم مسألة. و<a href="/aied/concepts/">القائمة الكاملة</a> تغطي كل محور.`,
    },
    {
      id: 'instructors',
      heading: 'المعلّمون',
      html: `<a href="/aied/concepts/teacher-role/">دور التدريس المتغيّر</a>، و<a href="/aied/concepts/learning-design/">تصميم التعلّم</a>، و<a href="/aied/concepts/assessment/">التقييم</a>، و<a href="/aied/concepts/feedback/">التغذية الراجعة</a>، و<a href="/aied/concepts/academic-integrity/">النزاهة الأكاديمية</a>، و<a href="/aied/concepts/framing-ai-use-for-students/">تأطير استخدام الذكاء الاصطناعي</a> و<a href="/aied/concepts/reducing-ai-misuse/">تقليل سوء الاستخدام</a>. وللأدوات والأمثلة الخاصة بتخصصك، انظر <a href="/aied/concepts/discipline-specific-aied/">الذكاء الاصطناعي في تخصصك</a>.`,
    },
    {
      id: 'developers',
      heading: 'المطوّرون',
      html: `<a href="/aied/concepts/educational-technology-developers/">البناء من أجل التعليم</a>، و<a href="/aied/concepts/ai-technologies/">التقنيات التي تقوم عليها هذه الأنظمة</a>، و<a href="/aied/concepts/intelligent-tutoring/">التدريس الخصوصي الذكي</a>، و<a href="/aied/concepts/multimodal/">الذكاء الاصطناعي متعدد الوسائط</a>، و<a href="/aied/concepts/student-modeling/">نمذجة المتعلّم</a>، و<a href="/aied/concepts/llm-training-and-fine-tuning/">تدريب نموذج للتدريس وتكييفه</a>.`,
    },
    {
      id: 'administrators',
      heading: 'الإداريون',
      html: `<a href="/aied/concepts/administrator/">دور الإداري</a>، و<a href="/aied/concepts/governance/">حوكمة الذكاء الاصطناعي</a>، و<a href="/aied/concepts/educational-policy-ai/">السياسة المؤسسية</a>، و<a href="/aied/concepts/legal-issues-and-risks/">المسائل والمخاطر القانونية</a>، و<a href="/aied/concepts/change-management/">إدارة التغيير</a>.`,
    },
    {
      id: 'researchers',
      heading: 'الباحثون',
      html: `<a href="/aied/concepts/research-methods-aied/">مناهج البحث في الذكاء الاصطناعي في التعليم</a>، و<a href="/aied/concepts/theories-and-frameworks/">النظريات والأطر</a>، و<a href="/aied/concepts/ai-ed-evaluation/">تقييم تدخّل بالذكاء الاصطناعي في التعليم</a>، و<a href="/aied/concepts/educational-measurement/">القياس التربوي</a>، و<a href="/aied/concepts/learning-gains/">قياس المكاسب التعليمية</a>، و<a href="/aied/concepts/limitations-in-aied-research/">الحدود المشتركة لهذه القاعدة من الأدلة</a>.`,
    },
  ],
  statsHeading: 'ما تحتويه قاعدة المعارف',
  statsIntro:
    'كل صفحة مؤرَّخة، والأعداد أدناه تعكس ما هو منشور الآن؛ وتاريخ «آخر تحديث» في نهاية القائمة هو أحدث تعديل.',
  conceptMap: {
    title: 'خريطة مفاهيم الذكاء الاصطناعي في التعليم',
    desc:
      'خريطة شعاعية يقع «الذكاء الاصطناعي في التعليم» في مركزها، وتتصل باثني عشر محورًا جامعًا: ' +
      'النمذجة، والتعلّم، والإنصاف، والتغذية الراجعة، والثقافة بالذكاء الاصطناعي، والتقييم، ' +
      'والتخصصات، وأصول التدريس، والأخلاقيات، والتقنيات، والتقويم، والبحث.',
    navLabel: 'مفاهيم الذكاء الاصطناعي في التعليم',
    center: 'الذكاء الاصطناعي في التعليم',
    nodes: {
      'student-modeling': 'النمذجة',
      'learning-theories': 'التعلّم',
      'equity-in-ai-education': 'الإنصاف',
      feedback: 'التغذية الراجعة',
      'ai-literacy': 'الثقافة بالذكاء الاصطناعي',
      assessment: 'التقييم',
      'discipline-specific-aied': 'التخصصات',
      pedagogy: 'أصول التدريس',
      ethics: 'الأخلاقيات',
      'ai-technologies': 'التقنيات',
      'ai-ed-evaluation': 'التقويم',
      'research-methods-aied': 'البحث',
    },
  },
  takeawaysHtml:
    `أسرع طريق: <a href="/aied/faqs/takeaways/">أهم الاستنتاجات من البحث</a> — ما ينبغي فعله بشكل مختلف، حسب الدور.`,
  toc: [
    { text: 'التنقّل في الموقع', slug: 'navigating-the-site', depth: 2 },
    { text: 'محادثة قاعدة المعارف', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'نقاط انطلاق مقترحة حسب الفئة', slug: 'starting-points', depth: 2 },
    { text: 'المفاهيم الأساسية', slug: 'essential-concepts', depth: 3 },
    { text: 'المعلّمون', slug: 'instructors', depth: 3 },
    { text: 'المطوّرون', slug: 'developers', depth: 3 },
    { text: 'الإداريون', slug: 'administrators', depth: 3 },
    { text: 'الباحثون', slug: 'researchers', depth: 3 },
    { text: 'ما تحتويه قاعدة المعارف', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default ar;