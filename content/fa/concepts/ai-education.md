---
title: "هوش مصنوعی در آموزش (AI in Education)"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-12T16:49:09-05:00"
type: concept
foundations: [ai-education, ai-literacy, teacher-role]
technology: [generative-ai, intelligent-tutoring, llm]
assessment: [assessment, feedback, ai-feedback-quality, feedback-literacy, dialogic-feedback, feedback-uptake, formative-assessment, peer-assessment, automated-assessment]
ethics: [equity-in-ai-education]
audience: [instructors, learners, faculty developers, administrators]
level: [higher ed, k 12]
connected_faqs: [top-10-findings-ai-education-instructors]

confidence: high
institutions: [educational-policy-ai]
connected_concepts: [primary-education, secondary-education, undergraduate-education, graduate-education, pedagogical-patterns, ai-literacy, automation-bias, human-ai-collaboration, pedagogy, case-based-learning, metaphors-and-analogies, learning-theories, ai-technologies, discipline-specific-aied, assessment, feedback, stakeholders, learners, ai-ed-evaluation, research-methods-aied, ai-assisted-educational-research, governance, educational-policy-ai, equity-in-ai-education, learning-sciences, ethics, misconceptions, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, history-of-aied, philosophy-of-ai-in-education, theories-and-frameworks, theory-development-aied, sensor-and-gaze-analytics, ai-avatars-and-synthetic-instructors, civic-and-political-education, expectancy-value-theory, achievement-goal-theory, prerequisite-skills, cognitive-apprenticeship, ai-feedback-quality, feedback-literacy, dialogic-feedback, feedback-uptake, formative-assessment, peer-assessment, automated-assessment, discourse-analysis, audio-and-podcasts]
connected_articles: [rismanchian-ai-education-four-decades-aixed-2026, mishra-control-vs-agency-history-2025, genai-higher-education-systematic-review-2026, stanford-evidence-base-ai-k12-2026, genai-educational-outcomes-meta-analysis, perez-montesdeoca-genai-secondary-systematic-review-2026, luo-ai-readiness-graduate-research-self-efficacy-2026, guanilo-pareja-genai-doctoral-supervision-2026, chen-genai-self-directed-learning-graduate-seminar-2026, zaripova-genai-self-regulation-neuroai-competence-2026, ohaka-non-llm-ai-classroom-workflows-scoping-2026]
connected_notebooks:
  - title: "AI in Education"
    url: https://notebooklm.link.google/YWqTAVViBwzo

translation_of: "concepts/ai-education"
source_updated: "2026-12-11T21:48:23-05:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

> **هوش مصنوعی در آموزش (AIED)** — حوزهٔ گسترده و میان‌رشته‌ای که هوش مصنوعی را برای تدریس و یادگیری به کار می‌گیرد و طراحی، استفاده، ارزشیابی و پیامدهای آن را مطالعه می‌کند. این مفهوم چتر حوزه، **AI برای آموزش** (به‌کارگیری AI برای بهبود تدریس و ارزیابی) و **آموزش دربارهٔ AI** (پرورش [[ai-literacy-development|سواد هوش مصنوعی]] و درک انتقادی) را در بر می‌گیرد. این حوزه در تلاقی فناوری آموزشی، [[learning-sciences|علوم یادگیری]] — حوزهٔ پژوهشی تجربی که می‌پرسد آیا یادگیرنده تغییر کرده است، نه فقط اینکه ابزاری عملکرد خوبی داشته یا نه — علوم رایانه، [[educational-policy-ai|سیاست آموزشی]]، [[ethics|اخلاق]] و [[equity-in-ai-education|برابری]] قرار دارد. این صفحه درآمدی بر این حوزه و نقشه‌ای برای همهٔ مفاهیم درون آن است.

## پرسش‌هایی برای اندیشیدن

- «هوش مصنوعی در آموزش» دو جهت را در بر می‌گیرد: AI برای آموزش (به‌کارگیری AI برای بهبود تدریس) و آموزش دربارهٔ AI (ساختن سواد و درک انتقادی). کدام‌یک برای شما آشناتر است، و کدام‌یک را گرایش دارید نادیده بگیرید؟
- تاریخ این حوزه در قالب تنشی تکرارشونده میان کنترل و عاملیت یادگیرنده روایت می‌شود. هم‌چنان‌که پذیرش ابزارهای AI را می‌بینید، کجا همان تنش را امروز در جریان می‌یابید؟
- هوش مصنوعی در آموزش در تلاقی فناوری، علوم یادگیری، سیاست، اخلاق و برابری قرار دارد. وقتی ابزاری AI را ارزشیابی می‌کنید، کدام‌یک از این عدسی‌ها را به‌طور طبیعی به کار می‌برید — و کدام‌یک را احتمالاً فراموش می‌کنید؟
- این حوزه به رشته‌هایی تقسیم می‌شود: پداگوژی، نظریه‌های یادگیری، فناوری‌ها، رشته‌ها، ارزیابی، بازخورد، ذی‌نفعان و حکمرانی. اگر می‌خواستید استفادهٔ خودتان از AI را نقشه‌برداری کنید، خود را در کدام رشته می‌یافتید؟
- AIED آموزش دادن به دانشجویان برای استفادهٔ انتقادی از AI را خودش هدفی مستقل می‌داند. در بافت شما، AI بیشتر موضوعی برای آموزش است یا ابزاری برای استفاده — و آیا این توازن بازتاب نیاز واقعی یادگیرندگان است؟
- دانشجویان ممکن است سواد هوش مصنوعی را با استفادهٔ انتقادی از AI بیاموزند، نه فقط با آموختن *دربارهٔ* AI. استفادهٔ عملی و انتقادی چگونه می‌تواند درکی بسازد که آموزش منفعل نمی‌تواند؟

## مقدمه

هوش مصنوعی در آموزش همان چتری است که همهٔ صفحه‌های مفهوم دیگر بر روی هم آن را تعریف می‌کنند. این حوزه به رشته‌های اصلی زیر تقسیم می‌شود که هر یک به صفحه‌های مفهوم مربوط پیوند دارد.

**[[mishra-control-vs-agency-history-2025|Mishra و همکاران]]** در یک چشم‌انداز [[history-of-aied|تاریخی]] شاخص، AIED را از سایبرنتیک و کنفرانس دارتموث 1956 تا [[intelligent-tutoring|مربیان شناختی]] و [[constructivist|سازه‌گرایی]] Papert ردگیری می‌کنند و استدلال می‌کنند که بحث‌های امروز دربارهٔ [[generative-ai|GenAI]] تنش بنیادین کنترل در برابر [[agency|عاملیت]] را در این حوزه بازپیدا می‌کنند.

## چگونه این حوزه سازمان می‌یابد: صفحه‌های چتر

پوشش مفهومی این حوزه بر چند **صفحهٔ چتر** استوار است که مفاهیم مرتبط را در رشته‌هایی قابل‌پیمایش گروه‌بندی می‌کنند. این صفحه‌ها نقطه‌های ورود خوبی برای کاوش در حوزه‌اند:

- **هوش مصنوعی در آموزش** — نمای کلی حوزه و نقشه‌ای به همهٔ پوشش آن.
- **[[ai-literacy|سواد هوش مصنوعی]]** — چتر درک، استفاده و ارزشیابی انتقادی AI، شامل [[prompt-engineering|مهندسی prompt]]، [[critical-thinking|تفکر انتقادی]]، [[ethics|اخلاق AI]] و [[reducing-ai-misuse|استفادهٔ مسئولانه]]. در کنار آن، [[human-ai-collaboration|همکاری انسان–AI]] و [[agentic-ai|AI عاملیتی]] چارچوب می‌دهند که انسان و AI چگونه با هم کار می‌کنند. رشتهٔ قدرت و مقاومتش [[critical-ai-literacy|سواد هوش مصنوعی انتقادی]] است.
- **[[pedagogy|پداگوژی‌ها و راهبردهای تدریس]]** — چتر چگونگی تدریس: روش‌ها و راهبردهای تدریسی که AI درون آن‌ها عمل می‌کند ([[active-learning|فعال]]، [[collaborative-learning|مشارکتی]]، [[project-based-learning|پروژه‌محور]]، [[problem-based-learning|مسئله‌محور]]، [[experiential-learning|تجربی]]، [[game-based-learning|بازی‌محور]]، [[socratic-method|سقراطی]]، [[scaffolding|داربست‌بندی]] و بیشتر)، از جمله بافت متمایز [[online-teaching-and-learning|تدریس و یادگیری آنلاین]].
- **[[learning-theories|نظریه‌های یادگیری]]** — چتر چگونگی یادگیری: چارچوب‌های نظری ([[behaviorism|رفتارگرایی]]، [[cognitive-psychology|شناخت‌گرایی]]، [[constructivist|سازه‌گرایی]]، [[sociocultural-learning|اجتماعی‌فرهنگی]]، شناختی، [[motivation|انگیزشی]]) که طراحی و ارزشیابی AI را شکل می‌دهند.
- **[[ai-technologies|فناوری‌ها]]** — چتر لایهٔ فنی: سامانه‌های AI ([[llm|LLMها]]، [[generative-ai|AI مولد]]، [[multimodal|چندوجهی]]، [[educational-robotics|رباتیک]]) و روش‌هایی ([[rag|RAG]]، [[prompt-engineering|مهندسی prompt]]، [[reinforcement-learning|یادگیری تقویتی]]، [[llm-training-and-fine-tuning|آموزش مدل]]، [[agentic-ai|هماهنگ‌سازی عاملیتی]]) که AIED را توان می‌دهند. خانوادهٔ مدل‌سازی یادگیرنده — [[knowledge-tracing|ردگیری دانش]]، [[cognitive-diagnosis|تشخیص شناختی]]، [[simulating-students|شبیه‌سازی دانشجویان]] و سامانه‌هایی که آن‌ها را مصرف می‌کنند ([[intelligent-tutoring|آموزش هوشمند]]، [[adaptive-learning|یادگیری انطباقی]]، [[personalized-learning|یادگیری شخصی‌سازی‌شده]]) — زیر چتر [[student-modeling|مدل‌سازی یادگیرنده و آموزش انطباقی]] درون همین رشتهٔ فنی گروه‌بندی می‌شود.
- **[[discipline-specific-aied|AI در رشته‌ها]]** — چتر نحوهٔ به‌کارگیری AI در حوزه‌های موضوعی، گروه‌بندی‌شده در چهار خوشه. [[humanities-education|علوم انسانی و هنر]] تاریخ، فلسفه، ادبیات و زبان‌ها را پوشش می‌دهد، با [[arts-and-media-education|هنر و رسانه]] و [[music-education|موسیقی]] در کنارشان. [[social-sciences-education|علوم اجتماعی]] مدنی، کسب‌وکار و اقتصاد، و مطالعات محیطی را در بر می‌گیرد. [[stem-education|STEM]] ریاضی، فیزیک، شیمی، زیست‌شناسی، رایانش و مهندسی را پوشش می‌دهد. [[professions-education|حرفه‌ها]] برنامه‌های اعتباربخشی‌شده را در بر می‌گیرد — [[medical-education|حرفه‌های پزشکی و سلامت]]، [[nursing-education|پرستاری]]، [[legal-education|آموزش حقوق]]، [[teacher-education|تربیت معلم]]، [[design-education|آموزش طراحی]] و [[libraries|کتابداری]] — جایی که ارزیابی باید نشان دهد داوری گواهی‌شده از خودِ داوطلب بوده است. این خوشه‌ها علاوه بر رشته‌ها، در سطوح تحصیلی نیز جاری‌اند. یک گروه [[writing-education|نگارش و ارتباطات]] در کنار آن‌ها می‌نشیند — [[composition|ترکیب‌بندی]]، [[creative-writing|نگارش خلاق]]، [[technical-and-professional-writing|نگارش فنی و حرفه‌ای]] و [[speaking-and-presentation|سخنرانی و ارائه]] — زیرا این ژانرها در هر برنامه‌ای ارزیابی می‌شوند نه درون یک خوشه.
- **[[assessment|ارزیابی]]** (با رشته‌های [[formative-assessment|تکوینی]]، [[summative-assessment|تراکمی]]، [[authentic-assessment|اصیل]]، [[oral-assessment|شفاهی]] و [[automated-assessment|خودکار]]) — چتر این‌که AI هم یادگیرندگان را ارزیابی می‌کند و هم روایی و یکپارچگی ارزیابی را از نو شکل می‌دهد.
- **[[feedback|بازخورد]]** — چتر چگونگی تولید، ارائه و استفاده از بازخورد: حلقهٔ بازخورد، [[ai-feedback-quality|کیفیت بازخورد]]، [[feedback-literacy|سواد بازخورد]] و بافت‌های ارزیابی آن ([[formative-assessment|تکوینی]]، [[peer-assessment|همتا]]، [[automated-assessment|خودکار]]).
- **[[stakeholders|ذی‌نفعان در آموزش AI]]** — چتر این‌که کنشگران چه کسانی‌اند: یادگیرندگان، [[teacher-role|معلمان]]، [[learning-design|طراحان یادگیری]]، [[administrator|مدیران]] و [[educational-policy-ai|سیاست‌گذاران]].
- **[[ai-ed-evaluation|ارزشیابی آموزش AI]]** و **[[research-methods-aied|روش‌های پژوهش]]** — چترهای این‌که از کجا بدانیم AI کار می‌کند یا نه: مطالعات اثربخشی، [[benchmark|معیارها]]، [[rct|کارآزمایی‌های تصادفی‌شده]]، [[meta-analysis-systematic-review|فراتحلیل]] و [[learning-gains|دستاوردهای یادگیری]] به‌عنوان سنجهٔ برآیند اصلی. خوانندگان باید [[limitations-in-aied-research|محدودیت‌های میان‌برشی این شواهد]] را نیز بسنجند.
- **[[governance|حکمرانی AI]]**، **[[educational-policy-ai|سیاست AI آموزشی]]** و **[[equity-in-ai-education|برابری]]** — چترهای لایهٔ نهادی، تنظیمی و انصاف (نگاه کنید به [[regulation|تنظیم‌گری]] و [[privacy|حریم خصوصی]]).

این صفحه‌های چتر در سراسر بخش‌های زیر پیوند داده شده‌اند؛ هر رشته در ادامه هم چتر خود و هم مفاهیم سازندهٔ آن را نام می‌برد.

## دو بُعد هوش مصنوعی در آموزش

پژوهش هوش مصنوعی در آموزش دو جهت به‌هم‌پیوسته را در بر می‌گیرد:

- **AI برای آموزش** — به‌کارگیری سامانه‌های AI برای بهبود تدریس، یادگیری، ارزیابی و مدیریت. این شامل [[intelligent-tutoring|آموزش با AI]]، [[adaptive-learning|یادگیری انطباقی]]، [[personalized-learning|یادگیری شخصی‌سازی‌شده]]، [[automated-essay-scoring|نمره‌گذاری خودکار مقاله]]، [[automated-question-generation|تولید خودکار پرسش]]، [[automated-assessment|ارزیابی خودکار]]، [[formative-assessment|ارزیابی تکوینی]]، [[learning-analytics|تحلیل یادگیری]] و [[feedback|حلقه‌های بازخورد]] است.
- **آموزش دربارهٔ AI** — آموختن به یادگیرندگان و مدرسان برای درک، استفاده و ارزشیابی انتقادی AI. هستهٔ آن [[ai-literacy|سواد هوش مصنوعی]] است که [[prompt-engineering|مهندسی prompt]]، [[critical-thinking|تفکر انتقادی]]، [[ethics|اخلاق AI]]، [[governance|آموزش حکمرانی]]، سواد دیجیتال و [[reducing-ai-misuse|استفادهٔ مسئولانه]] پشتیبانی‌اش می‌کنند.

این دو بُعد جدا از هم نیستند: [[ai-literacy|استفادهٔ خوب از AI]] مستلزم درک آن است، و آموزش دربارهٔ AI با به‌کارگیری آن غنی‌تر می‌شود. این [[human-ai-collaboration|همکاری انسان–AI]] مضمونی محوری است.

## مبانی هوش مصنوعی در آموزش

مفاهیم بنیادین و میان‌برشی این حوزه پوشش آن را لنگر می‌اندازند و نخست در نوار کنار می‌آیند. با گروهی از **مبانی ضروری** آغاز می‌شوند — مفاهیمی که هر خواننده باید با آن‌ها شروع کند: خودِ چتر، [[misconceptions|تصورات نادرست دربارهٔ AI]]، [[ai-literacy|سواد هوش مصنوعی]]، [[agentic-ai|AI عاملیتی]]، [[cognitive-offloading|تخلیهٔ شناختی]]، [[framing-ai-use-for-students|نحوهٔ چارچوب‌بندی استفاده از AI برای دانشجویان]]، [[reducing-ai-misuse|کاهش سوءاستفاده از AI]]، [[academic-integrity|صداقت علمی]]، [[teacher-role|تدریس]]، [[learning-design|طراحی یادگیری]] و [[educational-development|توسعهٔ آموزشی]]. رشتهٔ **این حوزه** سپس [[history-of-aied|تاریخ حوزه]]، [[limitations-in-aied-research|محدودیت‌های میان‌برشی پایهٔ شواهد]]، [[philosophy-of-ai-in-education|فلسفهٔ آن]]، نقشهٔ [[theories-and-frameworks|نظریه‌ها و چارچوب‌ها]]، [[theory-development-aied|توسعهٔ نظریه]] و [[learning-environments-as-systems|محیط‌های یادگیری به‌مثابه سامانه]] را پوشش می‌دهد؛ دومی محیط یادگیری را سامانه‌ای چندسطحی می‌بیند که اجزایش با هم کنش دارند. ابزار یا سیاستی که در یک سطح معرفی شود، در سطوح دیگر اثر می‌گذارد. مضامین میان‌برشی — [[human-ai-collaboration|همکاری انسان–AI]]، [[agency|عاملیت یادگیرنده]]، [[learner-identity|هویت یادگیرنده]]، [[design-thinking|تفکر طراحی]]، [[curriculum-design|طراحی برنامهٔ درسی]]، [[critical-thinking|تفکر انتقادی]] و [[computational-thinking|تفکر رایانشی]] — از هر رشته‌ای می‌گذرند، زیرا مدل‌های ذهنی نادرستی که مردم دربارهٔ AI دارند بالادست [[ai-misuse-learning-harm|سوءاستفاده]] و [[trust-calibration|اعتمادِ]] بدکالیبره‌شده قرار دارند.

## یادگیری و آموزش

چگونگی پشتیبانی AI از تدریس و یادگیری قلب این حوزه است. مفاهیم کلیدی عبارت‌اند از:

- **پداگوژی‌های اصلی:** [[pedagogy|پداگوژی‌ها و راهبردهای تدریس]] — چتر روش‌های تدریس — همراه با [[pedagogical-patterns|الگوهای پداگوژیک]] (توالی‌های آزموده‌شده‌ای که آن روش‌ها به آن‌ها می‌رسند)، [[active-learning|یادگیری فعال]]، [[collaborative-learning|یادگیری مشارکتی]]، [[group-work|کار گروهی]]، [[project-based-learning|یادگیری پروژه‌محور]]، [[problem-based-learning|یادگیری مسئله‌محور]]، [[productive-failure|شکست مولد]]، [[inquiry-based-learning|یادگیری کاوش‌محور]]، [[experiential-learning|یادگیری تجربی]]، [[game-based-learning|یادگیری بازی‌محور]]، [[learning-by-teaching|یادگیری با تدریس]]، [[scaffolding|داربست‌بندی]]، [[worked-examples|نمونه‌های کارشده]]، [[socratic-method|روش سقراطی]]، [[critical-pedagogy|پداگوژی انتقادی]]، [[pedagogical-partnerships|شراکت‌های پداگوژیک]]، [[storytelling-in-education|داستان‌گویی]]، [[learning-design|طراحی یادگیری]]، [[online-teaching-and-learning|تدریس و یادگیری آنلاین]] و [[video-education|ویدیو در آموزش]].
- **نظریه‌ها و فرایندهای یادگیری:** چتر [[learning-theories|نظریه‌های یادگیری]] ([[behaviorism|رفتارگرایی]]، [[cognitive-psychology|شناخت‌گرایی]]، [[constructivist|سازه‌گرایی]]، [[sociocultural-learning|اجتماعی‌فرهنگی]]، [[distributed-cognition|شناخت توزیع‌شده]]، [[situated-learning|یادگیری موقعیتی]]، [[embodied-learning|یادگیری بدنمند]]، [[community-of-inquiry|جامعهٔ کاوش]]) در کنار فرایندهای رو به یادگیرنده‌ای چون [[self-regulated-learning|یادگیری خودتنظیم]]، [[self-determination-theory|نظریهٔ خودتعیین‌گری]]، [[motivation|انگیزش]]، [[self-efficacy|خودکارآمدی]]، [[self-directed-learning|یادگیری خودراهبر]]، [[metacognition|فراشناخت]]، [[desirable-difficulties|دشواری‌های مطلوب]]، [[transfer-of-learning|انتقال یادگیری]]، [[prior-knowledge|دانش پیشین]]، [[icap-framework|درگیری شناختی ICAP]]، [[reflection|بازاندیشی]]، [[refutation-text|متن ردّیه]]، [[retrieval-spacing-interleaving|بازیابی، فاصله‌گذاری و درهم‌آمیزی]] و [[activity-theory-aied|نظریهٔ فعالیت]] می‌نشیند. چارچوب رشدی از میان این‌ها می‌گذرد: [[developmental-psychology|روان‌شناسی رشد]] توضیح می‌دهد چرا همان فرایند در پنج، پانزده و بیست‌وپنج سالگی متفاوت به نظر می‌رسد.
- **مشارکت و تجربهٔ یادگیرنده:** [[student-engagement|مشارکت دانشجو]]، [[help-seeking|کمک‌خواهی]]، [[social-emotional-learning|یادگیری اجتماعی-هیجانی]]، [[well-being|بهزیستی]]، [[creativity|خلاقیت]]، [[problem-solving|حل مسئله]]، [[mastery-learning|یادگیری تسلط‌محور]] و [[student-ai-interaction|تعامل دانشجو–AI]] شکل می‌دهند که یادگیرندگان واقعاً چگونه با AI روبه‌رو می‌شوند و از آن اثر می‌گیرند، با [[empathy|همدلی]] به‌عنوان برآیند عاطفی‌ای که اغلب ادعا می‌شود و به‌ندرت سنجیده، در حالی که [[social-norms-ai-use|هنجارهای اجتماعی‌ای که پیرامون استفاده از AI جا می‌افتند]] تصمیم می‌گیرند هیچ‌یک از این‌ها تا چه حد می‌تواند آشکارا بحث شود. فراتر از درس، [[student-support-and-success|پشتیبانی و موفقیت دانشجو]] کار سمت نهاد را پوشش می‌دهد — مشاوره، پیگیری، ارجاع و تخصیص پشتیبانی کم‌یاب — جایی که AI به‌طور قابل‌اعتماد تکمیل تکلیف را جابه‌جا می‌کند اما نه پایداری یا فارغ‌التحصیلی را.

## فناوری‌ها و روش‌ها

صفحهٔ [[ai-technologies|فناوری‌ها]] چتر لایهٔ فنی است:

- **مدل‌ها و روش‌ها:** [[generative-ai|AI مولد]]، [[llm|مدل‌های زبانی بزرگ]]، [[rag|تولید تقویت‌شده با بازیابی]]، [[multimodal|مدل‌های چندوجهی]]، [[educational-nlp|پردازش زبان طبیعی آموزشی]]، [[reinforcement-learning|یادگیری تقویتی]]، [[knowledge-graph|گراف‌های دانش]]، [[educational-robotics|ربات‌ها در آموزش]]، [[conversational-ai|AI گفت‌وگویی]]، [[simulation|شبیه‌سازی]] و [[llm-training-and-fine-tuning|آموزش و ریزتنظیم LLM]]. روش‌های زیربنایی هم مهم‌اند: [[machine-learning|یادگیری ماشین]] جایی است که این سامانه‌ها ساخته می‌شوند، [[speech-and-voice-technologies|فناوری‌های گفتار و صدا]] آموزش گفتاری و تمرین زبان را حمل می‌کنند، [[visualization|تجسم]] داشبوردها و تحلیل‌های دیداری برای یادگیرندگان و مدرسان را پوشش می‌دهد، و [[virtual-and-augmented-reality|واقعیت مجازی و افزوده]] میزبان تمرین غوطه‌ورانه‌ای است که لایهٔ دیداری‌اش را مدل اکنون می‌تواند تولید کند. سبک‌های تعامل تازه‌تر هم به همین‌جا تعلق دارند — برجسته‌تر از همه [[vibe-coding|vibe coding]]، جریان کار مبتنی بر زبان طبیعی که کاربر در آن برنامه‌ای را با prompt دادن به یک LLM مشخص می‌کند و رفتار حاصل را داوری می‌کند نه اینکه کد منبع را بخواند یا ویرایش کند. این [[cs-education|برنامه‌نویسی]] را به عملی از بیان و راستی‌آزمایی بازچارجوب‌بندی می‌کند و سدِ [[teacher-role|کاربران نهایی]] برای ساختن ابزارهای خودشان را پایین می‌آورد. چارچوب‌های عمق ادغام مانند [[samr-model|SAMR]] و نظریه‌های پذیرش مانند [[technology-acceptance-model|TAM]] طبقه‌بندی می‌کنند AI تا چه عمقی پذیرفته می‌شود و تکلیف را تا چه حد دگرگون می‌کند.
- **مدل‌سازی یادگیرنده و سامانه‌های انطباقی:** سامانه‌های فنی‌ای که یادگیرنده را بازنمایی می‌کنند و خود را با او انطباق می‌دهند زیر چتر [[student-modeling|مدل‌سازی یادگیرنده و آموزش انطباقی]] گروه می‌گیرند — [[knowledge-tracing|ردگیری دانش]]، [[cognitive-diagnosis|تشخیص شناختی]]، [[simulating-students|شبیه‌سازی دانشجویان]]، [[intelligent-tutoring|آموزش هوشمند]]، [[adaptive-learning|یادگیری انطباقی]]، [[personalized-learning|یادگیری شخصی‌سازی‌شده]]، [[recommender-systems-and-learning-paths|سامانه‌های توصیه‌گر و مسیرهای یادگیری]]، [[pedagogical-agent|عامل‌های پداگوژیک]]، [[affective-tutoring|آموزش عاطفی]]، [[affective-computing|رایانش عاطفی]]، [[sensor-and-gaze-analytics|تحلیل حسگر و نگاه]]، [[ai-avatars-and-synthetic-instructors|آواتارهای AI و مدرسان مصنوعی]]، [[human-in-the-loop-ai|AI با انسان در حلقه]] و [[learning-analytics|تحلیل یادگیری]]. این‌ها در لایهٔ فنی می‌نشینند چون خودِ سامانه‌های AI هستند، متمایز از پداگوژی‌هایی که اجرا می‌کنند.

- **سکوها، بازبودن و پذیرش:** لایهٔ پیرامون مدل، جایی که یک منبع آموزشی مجوز می‌گیرد، میزبانی می‌شود و هزینه‌اش پرداخت می‌شود، نه این‌که ساخته شود. [[open-education|آموزش باز]] تدریس با محتوای بازمجوز و پداگوژی‌ای را پوشش می‌دهد که دانشجویان را تولیدکنندهٔ آن می‌داند، و همان‌جایی است که پرسش‌های مجوز و اقتباسِ برخاسته از مواد تولیدشده اکنون در آن طرح می‌شود. این در کنار بازبودن به معنای نرم‌افزاری، تحلیل سطح سکو در [[edtech-platform|سکوهای فناوری آموزشی]] و پژوهش پذیرشی که [[technology-acceptance-model|TAM]] حمل می‌کند می‌نشیند.

## هوش مصنوعی در رشته‌ها

پوشش حوزه‌های موضوعی بزرگ‌ترین بخش این حوزه است. [[discipline-specific-aied|AIEd در رشته‌ها]] آن را نگه می‌دارد، در کنار [[learning-sciences|علوم یادگیری]] که موضوعی آموزش‌دادنی نیست بلکه حوزهٔ پژوهشی میان‌برشی‌ای است که خودِ یادگیری را مطالعه می‌کند و مادهٔ درسی را یکی از متغیرها در میان دیگران می‌داند. چهار خوشه صفحه‌های موضوعی را سازمان می‌دهند:

- **علوم انسانی و هنر:** [[humanities-education|آموزش علوم انسانی]]، [[arts-and-media-education|آموزش هنر و رسانه]]، [[music-education|آموزش موسیقی]]، [[writing-education|آموزش نگارش]]، [[reading-education|آموزش خواندن]]، [[language-learning|یادگیری زبان]] و [[english-education|آموزش انگلیسی (EAP/EFL/ESL)]].
- **علوم اجتماعی:** [[social-sciences-education|آموزش علوم اجتماعی]]، [[civic-and-political-education|آموزش مدنی و سیاسی]]، [[business-education|کسب‌وکار، اقتصاد و مدیریت]] و [[environmental-education|آموزش محیطی]].
- **STEM:** [[stem-education|آموزش STEM]]، [[science-education|آموزش علوم]]، [[math-education|ریاضیات]]، [[statistics-and-data-science-education|آمار و علم داده]]، [[physics-education|فیزیک]]، [[chemistry-education|شیمی]]، [[biology-education|زیست‌شناسی]]، [[cs-education|علوم رایانه]]، [[engineering-education|مهندسی]] و [[information-technology|فناوری اطلاعات]].
- **حرفه‌ها:** [[professions-education|آموزش حرفه‌ها]]، [[medical-education|حرفه‌های پزشکی و سلامت]]، [[nursing-education|پرستاری]]، [[legal-education|آموزش حقوق]]، [[teacher-education|تربیت معلم]]، [[design-education|آموزش طراحی]] و [[libraries|کتابداری و علم اطلاعات]].

خوشه‌ای که یک موضوع در آن می‌افتد همچنین تعیین می‌کند کدام صفحه مالک شواهد آن است. [[vocational-education|آموزش و پرورش فنی‌وحرفه‌ای]] به‌جای این‌جا در سطوح ثبت شده است، چون بیش از یک رشته، مسیری برای دریافت صلاحیت را نام می‌برد.

## سطوح و زمینه‌ها

همان ابزار AI به محیط‌های بسیار متفاوتی برمی‌خورد. سطح تحصیلی از پداگوژی جدا نگه داشته می‌شود تا یافته‌ها بی‌صدا از یکی به دیگری منتقل نشوند: [[k-12|مدارس K-12]] که اکنون به [[early-childhood-elementary-ai-education|دوران اول کودکی]]، [[primary-education|آموزش ابتدایی]] و [[secondary-education|آموزش متوسطه]] تقسیم می‌شود؛ [[higher-ed|آموزش عالی]] که به [[undergraduate-education|کارشناسی]] و [[graduate-education|تحصیلات تکمیلی]] تقسیم می‌شود؛ و محیط‌های بیرون این نردبان‌ها: [[adult-learning|یادگیری بزرگسالان]]، [[vocational-education|آموزش و پرورش فنی‌وحرفه‌ای]]، [[special-education|آموزش استثنایی]] و [[teacher-education|تربیت معلم]]. [[education-levels|سطوح آموزش]] آن‌ها را مقایسه می‌کند.

[[rural-education|آموزش روستایی]] محیطی است که از این سطوح می‌گذرد و محدودیت‌های دسترسی، نیروی انسانی و جامعهٔ خود را دارد. مفاهیم هم‌جوار با حوزه که از سطوح می‌گذرند شامل [[universal-design-for-learning|طراحی همگانی برای یادگیری]]، [[neurodiversity|تنوع عصبی]]، [[multilingual-learning|یادگیری چندزبانه]] و [[social-emotional-learning|یادگیری اجتماعی-هیجانی]] است.

## یک ابزار، انتخاب‌های طراحی متضاد

سطح همان متغیری است که توصیهٔ طراحی را به‌تمیزی وارونه می‌کند. شواهد متوسطه معلم را میان دانشجو و ابزار می‌گذارد: در 33 مطالعه، بهره‌ها آنجا حاصل شد که دانشجویان خروجی را مقایسه کردند، و آنجا کم‌رنگ شد که ابزار کار را تولید کرد ([[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca و همکاران (2026)]]).

شواهد تحصیلات تکمیلی به سوی دیگر اشاره می‌کند، به شراکت با انسانی پاسخ‌گو. تسهیل‌گرهای آمادگی، [[self-efficacy|خودکارآمدی]] پژوهشی را از راه پشتیبانی استاد راهنما به دست آوردند (β = 0.201 غیرمستقیم)، نه از راه استفاده از ابزار ([[luo-ai-readiness-graduate-research-self-efficacy-2026|Luo و همکاران (2026)]]). یک مرور دورهٔ دکتری به همان نتیجهٔ طراحی از مسیر اخلاق می‌رسد: مشروعیت به تکلیف وابسته است نه به ابزار، افشا متناسب با اهمیت فکری است، و حکمرانی در نقطه‌های عطف بازبینی می‌شود ([[guanilo-pareja-genai-doctoral-supervision-2026|Guanilo Pareja و همکاران (2026)]]).

آنچه تغییر نمی‌کند این است که انسان داوری را در دست دارد. دانشجویان یک سمینار تحصیلات تکمیلی خروجی AI را تنها پس از بازبینی آن توسط دروازه‌بانی آگاه پذیرفتند، که Chen آن را عاملیت سپرده‌شده می‌خواند نه تسلیم‌شده ([[chen-genai-self-directed-learning-graduate-seminar-2026|Chen (2026)]]). بسامد سنجهٔ نادرست میان‌سطحی است: وقتی اخلاق و خودتنظیمی به مدل وارد شدند، بسامد شایستگی تحصیلات تکمیلی را با β = 0.030 پیش‌بینی کرد ([[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova و همکاران (2026)]]).

## ارزیابی و سنجش

AI هم چگونگی ارزیابی ما از یادگیرندگان و هم چگونگی ارزشیابی ما از خودِ سامانه‌های AI را دگرگون می‌کند:

- **ارزیابی و بازخورد:** [[assessment|ارزیابی]]، [[formative-assessment|ارزیابی تکوینی]]، [[summative-assessment|ارزیابی تراکمی]]، [[authentic-assessment|ارزیابی اصیل]]، [[eportfolio|کارپوشهٔ الکترونیکی]]، [[feedback|بازخورد]] و [[feedback-literacy|سواد بازخورد]]، [[ai-feedback-quality|کیفیت بازخورد AI]]، [[peer-assessment|ارزیابی همتا]]، [[oral-assessment|ارزیابی شفاهی]]، [[automated-assessment|ارزیابی خودکار]]، [[automated-essay-scoring|نمره‌گذاری خودکار مقاله]] و [[automated-question-generation|تولید خودکار پرسش]]، و [[rubrics|روبریک‌ها]]. روبریک همان ابزاری است که معیارها را حمل می‌کند: ابعاد اعلام‌شده و توصیفگرهای سطحی که خواندن یک اثر را بازتولیدپذیر می‌کنند، و مشخصاتی که مدل هنگام نمره‌گذاری می‌خواند. چون مدل اکنون می‌تواند به‌درخواست کاری تمام‌شده و موجه تولید کند، توجه حوزه به توانمندی‌ای می‌چرخد که همچنان از خود یادگیرنده است: [[evaluative-judgment|داوری ارزشیاب]]، ظرفیت سنجش کیفیت کار خود، کار همتایان و خروجی AI در برابر معیارهای مستدل. این همان سازه‌ای است که چند مطالعهٔ بازخورد و ارزیابی اصیل بر آن هم‌گرا می‌شوند: برتری شرط بازخورد ترکیبی بر بازخورد مستقیم AI در آزمایشی چندسایتی، شکاف پایداری در بازخورد تکوینی AI، و حرکت عملی به سوی ارزیابی تصمیم‌هایی که دانشجویان می‌گیرند نه فقط مصنوع. همچنین دلیلی محوری است که بازطراحی عصر AI را از [[ai-detection|تشخیص]] به سوی تکالیفی می‌برد که یکپارچگی‌شان از بازرسی جان به‌در می‌برد. [[group-work|کار گروهی]] نیز به همین ترتیب هم بر فرایند و هم بر محصول ارزیابی می‌شود، جایی که تیم‌ها باید بر سر اینکه چه کسی و چه نوع درگیری با AI پذیرفته است مذاکره کنند.
- **سنجش و روایی:** [[assessment-validity|روایی ارزیابی]]، [[psychometrically-aware-ai|AI روان‌سنجانه‌آگاه]]، [[educational-measurement|سنجش آموزشی]]، [[item-response-theory|نظریهٔ پاسخ گویه]]، [[self-report-measures|سنجه‌های خودگزارشی]] (ابزاری که پشت سهم بزرگی از این شواهد است، و محدودیتی تکرارشونده)، [[ai-detection|تشخیص AI]]، [[remote-proctoring|نظارت از راه دور]] و [[academic-integrity|صداقت علمی]].

## روش‌های پژوهش و ارزشیابی

این‌که از کجا بدانیم AI کار می‌کند، رشتهٔ خودش است و این حوزه آن را چنین می‌بیند:

- **روش‌های پژوهش:** [[research-methods-aied|روش‌های پژوهش در AIED]] به‌عنوان چتر، با رویکردهای [[qualitative-research|کیفی]]، [[quantitative-research|کمی]]، [[mixed-methods-research|ترکیبی]]، [[design-based-research|طراحی‌محور]]، [[usability-research|کاربردپذیری]] و [[longitudinal-research|طولی]]، به‌همراه [[rct|کارآزمایی‌های تصادفی‌شده]]، [[meta-analysis-systematic-review|فراتحلیل و مرور نظام‌مند]] و [[network-analysis|تحلیل شبکه]].

کار پژوهشی خود این حوزه اکنون موضوعی به‌حق خود است. [[ai-assisted-educational-research|پژوهش آموزشی با کمک AI]] کاربرد AI را به‌عنوان ابزاری برای جست‌وجوی ادبیات، غربالگری، کدگذاری کیفی، تحلیل و نگارش پوشش می‌دهد، از جمله پژوهش عملی مانند پژوهش تدریس و یادگیری. این از طرح‌هایی که برای مطالعهٔ اثر AI بر یادگیرندگان به کار می‌روند متمایز می‌ماند.

- **ارزشیابی سامانه‌های AI:** [[ai-ed-evaluation|ارزشیابی آموزش AI]] و [[benchmark|معیارها]] برای داوری توانمندی یک سامانه، با [[learning-gains|دستاوردهای یادگیری]] به‌عنوان برآیندی که اهمیت دارد، و [[limitations-in-aied-research|محدودیت‌های میان‌برشی]] این شواهد و [[interpreting-and-applying-aied-research|چگونگی خواندن یک مطالعهٔ واحد]] به‌عنوان وزنهٔ هشداردهندهٔ مقابل.

## افراد

هوش مصنوعی در آموزش نقش‌های هر ذی‌نفع را تغییر می‌دهد. صفحهٔ [[stakeholders|ذی‌نفعان در آموزش AI]] چتری است که همهٔ آن‌ها را در بر می‌گیرد:

- **یادگیرندگان:** [[student-experience|تجربهٔ دانشجو]]، [[career-development-and-readiness|توسعه و آمادگی شغلی]] و [[anxiety-and-stress|اضطراب و فشار AI]] شکل می‌دهند که دانشجویان چگونه با AI روبه‌رو می‌شوند.
- **خانواده‌ها و جوامع:** [[parents-and-families|والدین و خانواده‌ها]] مخاطبی هستند که مدارس بیشتر از همه دربارهٔ AI با آن‌ها سخن می‌گویند و راهنمایی‌های مربوط به آنان کمترین پژوهش را پشت خود دارد، پس دغدغه‌هایشان به تصویر ذی‌نفعان تعلق دارد، نه بیرون آن.
- **مدرسان و چارچوب‌های تدریس:** [[teacher-ai-competency|شایستگی AI معلم]]، [[tpack|دانش محتوایی-پداگوژیک-فناورانه (TPACK)]]، [[samr-model|SAMR]] و [[educational-development|توسعهٔ آموزشی]] آماده‌سازی و پشتیبانی مدرسان را می‌پوشانند.
- **سازندگان:** [[educational-technology-developers|توسعه‌دهندگان فناوری آموزشی]] — طراحان محصول، توسعه‌دهندگان نرم‌افزار، مهندسان یادگیری و طراحان تحلیل که توانمندی یک مدل را به چیزی بدل می‌کنند که نهاد بتواند تأمین کند. آنان مخاطبی متمایز از کنشگران و مدیران بالا هستند و بیرون از نهادهایی می‌نشینند که ابزارهایشان را می‌پذیرند؛ همین است که پیش‌فرض‌ها، هم‌طراحی و نگهداشت پس از پایان بودجه پرسش‌هایی پداگوژیک‌اند، نه تجاری.

## نهادها و سیاست‌گذاری

لایهٔ نهادی همان‌جایی است که تصمیم‌های AI واقعاً گرفته و دفاع می‌شوند: [[administrator|مدیران]] و رهبران نهادی، [[educational-policy-ai|سیاست AI آموزشی]]، [[governance|حکمرانی AI]]، [[change-management|مدیریت تغییر]] به‌عنوان کار تثبیت یک پذیرش، [[regulation|تنظیم‌گری AI]]، و پرسش‌های تأمین و سکو که از [[technology-acceptance-model|پذیرش فناوری]]، [[open-source|منبع‌باز]] و [[edtech-platform|سکوهای فناوری آموزشی]] برمی‌آیند، در کنار [[lifelong-learning|یادگیری حرفه‌ای و مادام‌العمر]] و [[professional-training|آموزش حرفه‌ای]].

## برابری، اخلاق و استفادهٔ مسئولانه

انصاف، دسترسی و مسئولیت در هوش مصنوعی در آموزش محوری‌اند:

- **برابری و دسترسی:** [[equity-in-ai-education|برابری]]، [[differential-effects-across-learner-groups|اثرهای متفاوت در گروه‌های یادگیرنده]] (پرسش این‌که یک یافته برای چه کسی برقرار است)، [[digital-divide|شکاف دیجیتال]]، [[bias-mitigation|کاهش سوگیری]]، [[culturally-relevant-pedagogy|پداگوژی فرهنگ‌مرتبط]]، [[multilingual-learning|یادگیری چندزبانه]]، [[inclusive-learning|یادگیری فراگیر]]، [[accessibility|دسترس‌پذیری]]، [[assistive-technology|فناوری کمکی]]، [[neurodiversity|تنوع عصبی]]، [[universal-design-for-learning|طراحی همگانی برای یادگیری]] و مطالعات [[global-south|جنوب جهانی]]. [[rural-education|آموزش روستایی]] محیطی مرتبط است.
- **اخلاق و مسئولیت:** [[ethics|اخلاق AI]]، [[ai-misuse-learning-harm|سوءاستفاده از AI و آسیب یادگیری]]، [[legal-issues-and-risks|مسائل و ریسک‌های حقوقی]]، [[ai-use-disclosure|افشای استفاده از AI]]، [[guardrails|خطوط راهنما]]، [[privacy|حریم خصوصی]]، [[hallucination-risk|ریسک توهم‌زنی]]، [[ai-sycophancy|چاپلوسی AI]]، [[trust|اعتماد]]، [[trust-calibration|کالیبراسیون اعتماد]]، [[automation-bias|سوگیری خودکارسازی]]، [[reducing-ai-misuse|کاهش سوءاستفاده از AI]]، [[framing-ai-use-for-students|نحوهٔ چارچوب‌بندی استفاده از AI برای دانشجویان]]، [[pedagogical-safety|ایمنی پداگوژیک]]، [[sustainability|پایداری]] و [[cognitive-offloading|تخلیهٔ شناختی]].

یک [[meta-analysis-systematic-review|مرور نظام‌مند]] ادبیات اخلاق این حوزه ([[agarwal-ethical-values-norms-aied-2026|Agarwal و همکاران 2026]]، 25 مقاله) اخلاق AIED را در شش ارزش اخلاقی اصلی تجمیع می‌کند — عدم‌تبعیض، سرپرستی داده، نظارت انسانی، حسن نیت، تبیین‌پذیری و تناسب آموزشی — و هنجارهای اخلاقی را بر ماتریسی از ذی‌نفع در برابر ارزش نقشه می‌کند. این مرور کاربران نهایی را در ادبیات اخلاق تا حد زیادی منفعل می‌یابد (صدای دانشجویان عملاً غایب است) و خواستار ادغام اخلاق در طراحی AIED و توجه بیشتر به بُعد آموزشی (پداگوژیک) اخلاق AIED می‌شود.

## مضامین نوظهور و میان‌برشی

چند مضمون از سراسر این حوزه می‌گذرد:

- **اعتماد و استفادهٔ انتقادی:** [[trust|اعتماد]]، [[trust-calibration|کالیبراسیون اعتماد]]، [[ai-sycophancy|چاپلوسی AI]]، [[critical-thinking|تفکر انتقادی]]، [[cognitive-offloading|تخلیهٔ شناختی]]، [[critical-pedagogy|پداگوژی انتقادی]] و [[reducing-ai-misuse|کاهش سوءاستفاده از AI]] (نگاه کنید به [[framing-ai-use-for-students|نحوهٔ چارچوب‌بندی استفاده از AI برای دانشجویان]]). اینکه یادگیرندگان و معلمان چگونه تصمیم می‌گیرند AI را بپذیرند و بر آن تکیه کنند با پژوهش [[technology-acceptance-model|پذیرش فناوری]] مدل می‌شود، در حالی که مطالعات [[global-south|جنوب جهانی]] برابری و بافت فرهنگی را در پذیرش برجسته می‌کنند. به‌لحاظ تجربی، اینکه AI چگونه خود را تبیین می‌کند این اعتماد را شکل می‌دهد: [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor و همکاران (2025)]] نشان دادند [[explainable-ai|AI تبیین‌پذیر]] اعتماد معلمان به توصیه‌های AI را از راه فهم‌پذیری می‌سازد، و تبیین‌های حوزه‌محور (به زبان برنامهٔ درسی) بیش از خروجی اهمیت‌ویژگی داده‌محور مورد اعتماد و پذیرش قرار گرفتند.

- **قصد، باور و تعلق:** اینکه دانشجویان بر پایهٔ آنچه می‌گویند ارزش می‌دهند عمل می‌کنند یا نه با [[theory-of-planned-behavior|نظریهٔ رفتار برنامه‌ریزی‌شده]] مدل می‌شود، که نگرش، انتظار اجتماعی و کنترل ادراک‌شده را جدا می‌کند؛ اینکه در دشواری پای می‌فشارند یا نه به [[mindset|ذهنیت]] بسته است، و اینکه در رشته می‌مانند یا نه به [[belonging|تعلق]]. هر سه بیشتر برای تبیین رفتار پس از وقوع به کار می‌روند تا برای طراحی برای آن.
- **AI چگونه تصور می‌شود:** [[metaphors-and-analogies|استعاره‌ها و قیاس‌ها]] شکل می‌دهند که مدرسان و دانشجویان از AI چه انتظاری دارند و می‌توانند روشی تدریسی برای [[ai-literacy|سواد هوش مصنوعی]] باشند، چنان‌که [[roe-perkins-furze-metaphors-critical-ai-literacy-2025|Roe، Perkins و Furze (2025)]] نشان می‌دهند.
- **تحول این حوزه:** مسیر از [[intelligent-tutoring|سامانه‌های آموزش هوشمند]] و [[knowledge-tracing|ردگیری دانش]] اولیه تا [[intelligent-tutoring|آموزش]]، [[pedagogical-agent|عامل‌ها]] و [[agentic-ai|AI عاملیتی]] مبتنی بر LLM می‌رود. این چرخش از مطالعات ابزارمحور به چارچوب‌های اجتماعی‌فنی ([[design-thinking|تفکر طراحی]]، [[curriculum-design|طراحی برنامهٔ درسی]]، [[institutional-change-framework-ai|تغییر نهادی]]) و از سامانه‌های دست‌ساز به جریان‌های کار کاربرمحور رفت که در آن‌ها یادگیرنده یا [[teacher-role|غیربرنامه‌نویس]] رفتار را به زبان طبیعی مشخص می‌کند ([[vibe-coding|vibe coding]]). [[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian و Doroudi]] این مسیر را با چارچوب AI×Ed خود صورت‌بندی می‌کنند و مقاله‌ها را در چهار دهه مجموعه‌مقالات ردگیری می‌کنند تا نشان دهند این حوزه از ترکیبی متنوع — شامل پژوهش قابل‌توجهی که AI را قیاسی از هوش و یادگیری انسانی می‌دید — به تمرکزی تقریباً انحصاری بر کاربردهای کاربردی، داده‌محور و رو به پژوهشگر حرکت کرده است. ظهور [[llm|LLMها]] اکنون به‌نظر تا حدی آن چرخش را وارونه می‌کند: سه مورد از چهار مقالهٔ «AI به‌عنوان قیاس» در AIED 2024 بر LLM مبتنی بودند.
- **هیجان، اضطراب و آیندهٔ شغلی:** AI پاسخ‌های هیجانی برمی‌انگیزد و شکل می‌دهد — [[anxiety-and-stress|اضطراب و فشار AI]] از نظارت در آزمون‌ها تا ترس‌های یکپارچگی و جابه‌جایی شغلی — در حالی که [[career-development-and-readiness|توسعه و آمادگی شغلی]] می‌پردازد به اینکه آموزش چگونه یادگیرندگان را برای بازار کاری آشفته از AI آماده می‌کند (نگاه کنید به [[well-being|بهزیستی]]).

## بلوغ حوزه

این حوزه در تحولی سریع است — از سامانه‌های آموزش هوشمند اولیه تا آموزش و AI عاملیتی مبتنی بر LLM؛ از ابزارهای تشخیص‌محور صداقت علمی تا بازطراحی ارزیابی؛ از مطالعات ابزارمحور تا چارچوب‌های اجتماعی‌فنی و برابری‌محور. پایهٔ شواهد هرچه بیشتر بر [[research-methods-aied|روش‌های پژوهش]] دقیق، [[ai-ed-evaluation|ارزشیابی]]، [[rct|طرح‌های آزمایشی]] و برآیندهای بلندمدت تأکید می‌کند.

## پیوندها

هوش مصنوعی در آموزش به هر مفهوم دیگری در این حوزه پیوند دارد، چون هر یک از آن‌ها بخشی از آن را توصیف می‌کند. این صفحه نقطهٔ آغازی سودمند برای پیمایش مجموعهٔ کامل مفاهیم است.

## تصورات نادرست رایج

**«هوش مصنوعی در آموزش یک حوزه با یک پایهٔ شواهد است.»** این حوزه چتری بر رشته‌های متمایز است — رشته‌ها، سطوح، ارزیابی، روش‌های پژوهش، نهادها، برابری — که در روش‌ها، سنجه‌های برآیند و بلوغشان تفاوت دارند. یافته‌ای از یک رشته به رشتهٔ دیگر منتقل نمی‌شود، و همین است که رشته‌ها جدا نگه داشته می‌شوند نه در یک ادبیات واحد ادغام.

**«ابزاری که برآیندهای درس را بهتر می‌کند، موفقیت دانشجو را بهتر می‌کند.»** رشتهٔ نهادی الگوی معکوس را نشان می‌دهد: در [[student-support-and-success|پشتیبانی و موفقیت دانشجو]]، AI **به‌طور قابل‌اعتماد تکمیل تکلیف را جابه‌جا می‌کند اما نه پایداری یا فارغ‌التحصیلی را**. یک مداخله می‌تواند در هر سنجهٔ درون‌دوره‌ای ببرد و برآیند تکمیل را تخت بگذارد.

**«عملکرد فناوری شواهدی دربارهٔ یادگیری است.»** این حوزه در تلاقی فناوری آموزشی و [[learning-sciences|علوم یادگیری]] می‌نشیند، و تفاوت این دو دقیقاً همین است: آیا یادگیرنده تغییر کرد، نه فقط اینکه ابزاری عملکرد خوبی داشت. یک نمایش، ادعایی دربارهٔ ابزار است.

**«چون AI همه‌منظوره است، یافته‌ای در هر جا به هر جا تعمیم می‌یابد.»** عمومیت فناوری عمومیت شواهد را نمی‌سازد. رشته‌های رشتهٔ درسی، سطح و بافت وجود دارند چون همان ابزار در آن‌ها متفاوت رفتار می‌کند، و یافته‌ای که بدون تغییر از مرزی می‌گذرد، برون‌یابی است.

**«بلوغ این حوزه را می‌توان از حجم انتشارات آن خواند.»** حجم و بلوغ واگرا می‌شوند؛ رشتهٔ روش‌های پژوهش ضعف‌های طراحی تکرارشونده‌ای را مستند می‌کند که حجم آن‌ها را برطرف نمی‌کند، و چارچوب‌ها سریع‌تر از آنکه آزموده شوند تکثیر می‌شوند.
