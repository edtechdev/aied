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

const fa: HomeStrings = {
  title: 'خانه',
  h1: 'پایگاه دانش هوش مصنوعی در آموزش',
  introHtml: `به پایگاه دانش هوش مصنوعی در آموزش خوش آمدید؛ منبعی رایگان و در مالکیت عمومی دربارهٔ <a href="/aied/concepts/ai-education/">هوش مصنوعی در آموزش</a> برای کسانی که آن را آموزش می‌دهند، می‌آموزند، طراحی می‌کنند یا اداره می‌کنند. این پایگاه پژوهش‌های دسترسی‌آزاد اخیر در آموزش را خلاصه و ترکیب می‌کند. یک عامل هوش مصنوعی صفحه‌ها را با راهنمایی تحریریهٔ توسعه‌دهندهٔ سایت می‌نویسد و به‌روزرسانی می‌کند.`,
  navHeading: 'ناوبری در سایت',
  navHtml: `نمایهٔ نوار کناری سمت راست را که بر پایهٔ رشته‌ها سازمان یافته است بگردید، <a href="/aied/concepts/">نمایهٔ مفاهیم</a> را باز کنید، یا موضوعی را <a href="/aied/search">جست‌وجو</a> کنید. صفحه‌های مقاله هر پژوهش را به هدف، روش‌ها و یافته‌هایش فشرده می‌کنند؛ صفحه‌های مفهوم آنچه پژوهش دربارهٔ یک ایده می‌گوید را گرد می‌آورند و به پژوهش‌های پشت آن پیوند می‌دهند. برای آغاز از یک پرسش، <a href="/aied/faq">پرسش‌های متداول</a> آنچه بازدیدکنندگان نخست می‌پرسند را پوشش می‌دهد، مانند سیاست هوش مصنوعی یک درس یا اینکه آیا باید از آشکارسازهای هوش مصنوعی بهره گرفت. برای آغاز از یک ابزار، <a href="/aied/resources">صفحهٔ منابع</a> ابزارها و مجموعه‌های رایگان را با نام سازنده و هزینهٔ هر یک فهرست می‌کند. نقشهٔ بالا این حوزه را در دوازده رشته دسته‌بندی می‌کند و <a href="/aied/concepts/ai-education/">هوش مصنوعی در آموزش</a> گرهٔ مرکزی آن است.`,
  chatHeading: 'گفت‌وگو با پایگاه دانش',
  chatHtml: `تمام پایگاه دانش به‌صورت پرونده‌های خوانا برای ماشین نیز منتشر شده است، پس می‌توانید یک چت‌بات یا عامل هوش مصنوعی را به آن متصل کنید و پاسخ‌هایی بگیرید که به صفحه‌ها ارجاع می‌دهند. <a href="/aied/ai">پرسمان‌ها اینجا هستند</a>. صفحه‌های تازه در <a href="/aied/journal">ژورنال</a> منتشر می‌شوند که یک <a href="/aied/rss.xml">خوراک RSS</a> دارد. یک خبرنامهٔ هفتگی، <a href="/aied/news/">به‌روزرسانی هفتگی پژوهش‌های AIEd</a>، می‌گوید این افزوده‌ها برای مدرسان، توسعه‌دهندگان، پژوهشگران و مدیران چه معنایی دارند. برای خواندن آفلاین، <a href="/aied/aied.epub">EPUB</a> یا <a href="/aied/aied.pdf">PDF</a> را بارگیری کنید.`,
  startingHeading: 'نقاط آغاز پیشنهادی بر پایهٔ مخاطب',
  startingIntro: 'با گروهی آغاز کنید که با نقش شما هم‌خوان است.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'مفاهیم ضروری',
      html: `<a href="/aied/concepts/ai-literacy/">سواد هوش مصنوعی</a>، <a href="/aied/concepts/misconceptions/">برداشت‌های نادرست دربارهٔ هوش مصنوعی</a>، <a href="/aied/concepts/agentic-ai/">هوش مصنوعی عامل</a>، <a href="/aied/concepts/cognitive-offloading/">برون‌سپاری شناختی</a> و <a href="/aied/concepts/interpreting-and-applying-aied-research/">چگونگی تفسیر و به‌کارگیری این پژوهش‌ها</a>، از جمله اینکه چرا یک پژوهش واحد به‌ندرت پرسشی را فیصله می‌دهد. <a href="/aied/concepts/">فهرست کامل</a> همهٔ رشته‌ها را دربر می‌گیرد.`,
    },
    {
      id: 'instructors',
      heading: 'مدرسان',
      html: `<a href="/aied/concepts/teacher-role/">نقش در حال تغییر آموزش</a>، <a href="/aied/concepts/learning-design/">طراحی یادگیری</a>، <a href="/aied/concepts/assessment/">ارزیابی</a>، <a href="/aied/concepts/feedback/">بازخورد</a>، <a href="/aied/concepts/academic-integrity/">صداقت دانشگاهی</a>، <a href="/aied/concepts/framing-ai-use-for-students/">چارچوب‌بندی استفاده از هوش مصنوعی</a> و <a href="/aied/concepts/reducing-ai-misuse/">کاهش سوءاستفاده</a>. برای ابزارها و نمونه‌های وابسته به رشته، <a href="/aied/concepts/discipline-specific-aied/">هوش مصنوعی در رشتهٔ خودتان</a> را ببینید.`,
    },
    {
      id: 'developers',
      heading: 'توسعه‌دهندگان',
      html: `<a href="/aied/concepts/educational-technology-developers/">ساختن برای آموزش</a>، <a href="/aied/concepts/ai-technologies/">فناوری‌های زیربنایی</a>، <a href="/aied/concepts/intelligent-tutoring/">آموزش هوشمند</a>، <a href="/aied/concepts/multimodal/">هوش مصنوعی چندوجهی</a>، <a href="/aied/concepts/student-modeling/">مدل‌سازی یادگیرنده</a> و <a href="/aied/concepts/llm-training-and-fine-tuning/">آموزش و سازگارسازی یک مدل برای تدریس</a>.`,
    },
    {
      id: 'administrators',
      heading: 'مدیران',
      html: `<a href="/aied/concepts/administrator/">نقش مدیر</a>، <a href="/aied/concepts/governance/">راهبری هوش مصنوعی</a>، <a href="/aied/concepts/educational-policy-ai/">سیاست نهادی</a>، <a href="/aied/concepts/legal-issues-and-risks/">مسائل و خطرهای حقوقی</a> و <a href="/aied/concepts/change-management/">مدیریت تغییر</a>.`,
    },
    {
      id: 'researchers',
      heading: 'پژوهشگران',
      html: `<a href="/aied/concepts/research-methods-aied/">روش‌های پژوهش در AIED</a>، <a href="/aied/concepts/theories-and-frameworks/">نظریه‌ها و چارچوب‌ها</a>، <a href="/aied/concepts/ai-ed-evaluation/">ارزیابی یک مداخلهٔ هوش مصنوعی در آموزش</a>، <a href="/aied/concepts/educational-measurement/">سنجش آموزشی</a>، <a href="/aied/concepts/learning-gains/">سنجش دستاوردهای یادگیری</a> و <a href="/aied/concepts/limitations-in-aied-research/">محدودیت‌های فراگیر این پیکرهٔ شواهد</a>.`,
    },
  ],
  statsHeading: 'آنچه در پایگاه دانش هست',
  statsIntro:
    'هر صفحه تاریخ دارد و عددهای زیر نشان می‌دهند که همین اکنون چه چیزهایی منتشر شده است؛ تاریخ «آخرین به‌روزرسانی» در پایان فهرست، تازه‌ترین ویرایش است.',
  conceptMap: {
    title: 'نقشهٔ مفهومی هوش مصنوعی در آموزش',
    desc:
      'نقشه‌ای شعاعی با هوش مصنوعی در آموزش در مرکز، متصل به دوازده مفهوم سطح بالا: ' +
      'مدل‌سازی، یادگیری، برابری، بازخورد، سواد هوش مصنوعی، ارزیابی، رشته‌ها، آموزش‌شناسی، ' +
      'اخلاق، فناوری‌ها، ارزشیابی و پژوهش.',
    navLabel: 'مفاهیم هوش مصنوعی در آموزش',
    center: 'هوش مصنوعی در آموزش',
    nodes: {
      'student-modeling': 'مدل‌سازی',
      'learning-theories': 'یادگیری',
      'equity-in-ai-education': 'برابری',
      feedback: 'بازخورد',
      'ai-literacy': 'سواد هوش مصنوعی',
      assessment: 'ارزیابی',
      'discipline-specific-aied': 'رشته‌ها',
      pedagogy: 'آموزش‌شناسی',
      ethics: 'اخلاق',
      'ai-technologies': 'فناوری‌ها',
      'ai-ed-evaluation': 'ارزشیابی',
      'research-methods-aied': 'پژوهش',
    },
  },
  takeawaysHtml:
    `سریع‌ترین راه: <a href="/aied/faqs/takeaways/">مهم‌ترین یافته‌های پژوهش</a> — اینکه بر اساس نقش خود چه کاری را متفاوت انجام دهید.`,
  toc: [
    { text: 'ناوبری در سایت', slug: 'navigating-the-site', depth: 2 },
    { text: 'گفت‌وگو با پایگاه دانش', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'نقاط آغاز پیشنهادی بر پایهٔ مخاطب', slug: 'starting-points', depth: 2 },
    { text: 'مفاهیم ضروری', slug: 'essential-concepts', depth: 3 },
    { text: 'مدرسان', slug: 'instructors', depth: 3 },
    { text: 'توسعه‌دهندگان', slug: 'developers', depth: 3 },
    { text: 'مدیران', slug: 'administrators', depth: 3 },
    { text: 'پژوهشگران', slug: 'researchers', depth: 3 },
    { text: 'آنچه در پایگاه دانش هست', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default fa;
