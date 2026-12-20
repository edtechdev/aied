---
title: "EmbedMy Lesson"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-13T14:30:00-05:00"
type: resource
summary: "تطبيق ومِوصِل مفتوحا المصدر لـChatGPT وClaude وGrok يحوّل درسًا موصوفًا إلى نشاط H5P قابل للتشغيل — أيًّا من 55 نوعًا من أنواع المحتوى — داخل ردّ المحادثة، ويعيد ملف .h5p لـMoodle أو WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي.*

**EmbedMy Lesson** يضع تأليف H5P داخل محادثة ذكاء اصطناعي. صِف اختبارًا أو فيديو تفاعليًا أو سيناريو متشعّبًا، فيحمل الردّ نشاطًا جاهزًا يعمل في مكانه، إضافة إلى ملف `.h5p` لإسقاطه في Moodle أو WordPress أو أي موقع H5P آخر. ويعمل كمِوصِل لـChatGPT وClaude وGrok؛ وعنوان المحادثة التي تقبل مِوصِلات مخصّصة هو `https://mcp.embed-my.org/mcp`.

## ما يمكنك فعله به

**ابنِ [[formative-assessment|اختبارًا]] دون تثبيت H5P.** يحتاج نشاط H5P عادةً إلى موقع H5P لتأليفه عليه. وهنا تُكتب المحادثة النشاط ويُبنى في المتصفح، فيصل في الردّ اختبار من خمسة أسئلة، أو مهمة سحب الكلمات، أو مجموعة بطاقات حوار، أو كتاب تفاعلي، دون أي شيء يُستضاف. ويعرف التطبيق 55 نوعًا من أنواع محتوى H5P، ويطلبها بالاسم أو يختار واحدًا من وصف.

**حوّل موادّك إلى نشاط.** يمكن أن يكون المنطلق موضوعًا أو نصًا ملصقًا أو ملف PDF أو فيديو من YouTube أو Vimeo. وفي حالة الفيديو لا تشاهد المحادثة المقطع: أنت تذكر طوله وما يقوله، وهي تضع الأسئلة عند أزمنة تتحقق منها أنت بعد ذلك بتشغيل النشاط كاملًا.

**خذ النتيجة إلى مكان آخر.** كل بطاقة تنزّل حزمة `.h5p` قياسية، لذا يمكن تسليم عمل صُنع في محادثة عبر [[learning-design|تصميم المقرر]] ونظام إدارة التعلّم في المؤسسة نفسها.

**كرّر بالسؤال.** «اجعل السؤال الثاني أسهل» ينتج بطاقة جديدة بالنشاط المعدّل بدلًا من جلسة تحرير.

## لمن هو

المعلّمون ومصمّمو التعليم الذين يريدون تفاعلية على طراز H5P من دون خادم أو تثبيت إضافة أو محرّر H5P يتعلّمونه. ويناسب أيضًا كل من يستخدم [[generative-ai|الذكاء الاصطناعي التوليدي]] أصلًا لمواد الدروس ويريد المخرجات بصيغة محمولة لا جدارًا من النص. تطبيق محادثة يقبل المِوصِلات هو الشرط المسبق الوحيد، وذاك الاشتراك هو الكلفة الحقيقية.

## ملاحظات وتحفظات

إنه مجاني بترخيص MIT ولا يحتاج حسابًا؛ ويقول الموقع إن الملفات تبقى على الجهاز وإن الخادم لا يحتفظ بشيء، والتفاصيل في صفحة الخصوصية. ودعوى الكفاءة — أن نحو 70% من النشاط يكتبه بناء المتصفح، 1,730 رمزًا مقابل 5,680 للدرس نفسه إذا طُلب ببساطة — هي قياس المشروع نفسه لمخرجات [[llm|النموذج]]، وتفيد كاتجاه لا كمعيار. والأسئلة المولّدة هي أسئلة المحادثة، لذا يحتاج كل نشاط إلى مراجعة قبل أن يصل إليه المتعلمون. وتُبنى الحزم بمكتبات H5P الحالية وتحتاج Moodle 4.5.11 أو 5.0.7 أو 5.1.4 أو أحدث، أو إضافة H5P لـWordPress 1.17 أو أحدث. والموقع غير منتسب إلى H5P Group.

## المفاهيم المرتبطة

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
