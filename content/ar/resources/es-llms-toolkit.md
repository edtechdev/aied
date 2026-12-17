---
title: "مجموعة أدوات ES-LLMs البحثية"
type: resource
summary: "مجموعة أدوات إعادة الإنتاج بترخيص MIT لمعمارية التدريس ES-LLMs: قواعد تربوية، ومعيار سلامة من 24 سيناريو، ومحاكي طلاب اصطناعيين، ومعايير تقييم، وحاكم متعدد النماذج اللغوية."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي.*

**مجموعة أدوات ES-LLMs البحثية** هي مستودع إعادة الإنتاج الرسمي لمعمارية [[intelligent-tutoring|التدريس الذكي]] الموصوفة في [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]]، وهي تفصل القرارات [[pedagogy|التربوية]] عن صياغة الرد. والشيفرة بترخيص MIT ومنظَّمة كمجموعة أدوات بحثية لا كمعلّم قابل للنشر: فهي تضم المنسّق القائم على القواعد والوكلاء المتخصصين، ومعيار [[pedagogical-safety|سلامة تربوية]] من 24 سيناريو، و[[simulation|محاكي]] Monte Carlo بأربعة أنماط لطلاب اصطناعيين، وحاكمًا متعدد النماذج اللغوية بمعيار من سبعة أبعاد، ومواد التقييم البشري المستخدمة في الورقة.

## ما يمكنك فعله به

يضم مجلد `benchmark` مجموعة السلامة المكوَّنة من 24 سيناريو، بما فيها حالات إساءة استخدام التلميحات والتشتيت خارج الموضوع، بصيغة JSON. ويشغّل `simulator` دفعات كبيرة من جلسات طلاب اصطناعيين انطلاقًا من معاملات BKT. ويحتوي `evaluator` على مطالبات الحاكم وسكربت لتقييم سجلات الحوار بستة نماذج رائدة، بينما يحسب `metrics` كفاءة التلميحات والالتزام بالقيود. ويضم مجلد `evaluation` المعيار البشري، ويشمل مجلد `examples` درجات خبراء مجهولة الهوية ومخرجات محاكاة. ويوضّح دفتر Colab خطّ الأنابيب، ويُربَط صندوق رمل عام من المستودع.

## لمن هو

الباحثون الذين يريدون إعادة إنتاج مقارنات الورقة أو منازعتها، والمطوّرون الذين يبنون معلّمًا [[llm|LLM]] مشبعًا بالقيود ويريدون مثالًا منجَزًا لمنسّق حتمي بخطوة عرض واحدة. ويستطيع مصمّمو التعليم قراءة القواعد و[[rubrics|المعايير]] ليروا كيف تبدو سياسة تدريس [[agentic-ai|متعددة الوكلاء]] قابلة للتدقيق، لكن المستودع ليس تطبيقًا جاهزًا لمقرر.

## ملاحظات وتحفظات

المجموعة نموذج أولي بحثي لا تكاملًا مع نظام إدارة تعلّم ولا خدمة تدريس مستضافة. وتشغيلها يتطلب Python، وللحاكم والعارض مفاتيح API لمزوّد؛ وترخيص MIT يغطي الشيفرة لا استخدام النماذج. وصندوق الرمل وبيانات التقييم إصدار المؤلفين أنفسهم، ولم يكن للمستودع إصدارات موسومة ولا سوى نجمتين عند الفحص في 27 نوفمبر 2026، فعامله حزمة إعادة إنتاج مبكرة لا منتجًا مُصانًا. والمعيار والمعايير تُرمّز القواعد التربوية لهذه الورقة؛ واستخدامها للحكم على معلّم مختلف يفترض أن تلك القواعد هي المعيار الصحيح، وهو بالضبط السؤال الذي ينبغي لتقييم منفصل أن يختبره.

## المفاهيم المرتبطة

[[intelligent-tutoring|التدريس الذكي]], [[llm|النماذج اللغوية الكبيرة]], [[agentic-ai|الذكاء الاصطناعي الوكيلي]], [[knowledge-tracing|تتبّع المعرفة]], [[assessment|التقويم]], [[explainable-ai|الذكاء الاصطناعي القابل للتفسير]]
