---
title: "مساحات المعرفة"
type: resource
summary: "مجموعة مجانية من عشر مهارات وكيل في Claude Code بترخيص MIT تحوّل مواد المقرر إلى مخطّط معرفي وفق نظرية مساحات المعرفة، وتقييمات تكيفية، وخطط تعليم مخصّصة."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي.*

**مساحات المعرفة** مجموعة من عشر مهارات وكيل في Claude Code من Vanderbilt Data Science Institute تُنفّذ خطّ أنابيب كاملًا لنظرية مساحات المعرفة على مواد المقرر نفسها. أعطها خطة مقرر أو كتابًا أو وثيقة معايير، فتستخرج المهارات عناصرَ معرفية ذرّية، وتقترح علاقات المتطلّبات السابقة، وتبني حالات المعرفة الممكنة، ثم تستخدم هذه البنية في التقييم التكيفي وتخطيط التدريس. والناتج [[knowledge-graph|مخطّط معرفي]] بصيغة JSON.

## ما يمكنك فعله به

أربع مراحل تنظّم المهارات. تحليل المجال يستخرج العناصر ويحلّل أهداف التعلّم إلى مكوّنات؛ وبناء البنية يبني علاقة المتطلّبات السابقة ويعدّد الحالات الممكنة والأطراف ومسارات التعلّم؛ والتطبيق يغطّي التقييم التكيفي بـBLIM أو PoLIM، وتوليد مواد مخصّصة، وتخطيط المحاضرات في حينه؛ والصيانة تحدّث البنية عند تغيّر [[curriculum-design|المنهج]]. ومهارة تحقّق تفحص الخصائص الرياضية والتربوية قبل استخدام البنية. ويؤسّس المشروع خطّ الأنابيب على نظرية مساحات المعرفة، ونظرية مساحات المعرفة القائمة على الكفاءة، وتحليل المفاهيم الصوري، والتصميم المتمركز على الأدلة، مع ببليوغرافيا تزيد على 60 مرجعًا.

## لمن هو

المعلّمون الذين يريدون رؤية بنية المتطلّبات السابقة خلف مقرر، و[[learning-design|مصمّمو التعليم]] الذين يبنون مسارات [[adaptive-learning|تكيفية]]، والمطوّرون الذين يحتاجون نموذجًا مؤسَّسًا لا وسمًا ارتجاليًا. ويستطيع الباحثون استخدام خطّ الأنابيب لتوليد بنى للدراسة، لكن عليهم أن يعاملوا المخطّطات الناتجة فرضياتٍ لا نماذج مجالية مُتحقَّقًا منها.

## ملاحظات وتحفظات

المستودع بترخيص MIT ومتاح للاستنساخ مجانًا، لكنه ليس أداة قائمة بذاتها: فهو يتطلب Claude Code CLI وPython 3.9 أو أحدث، واستخدام المهارات يستهلك حصة استخدام نماذج Anthropic، فالبرمجيات مجانية بينما الاستدلال ليس كذلك. ويعمل Claude خبيرًا مجاليًا عند اقتراح المتطلّبات السابقة، ومهارة التحقّق تفحص خصائص رياضية وتربوية داخلية لا صحة تلك العلاقات لمنهج بعينه؛ فلا يزال على المعلّم مراجعة المخطّط. والمشروع حديث — ثلاثة إيداعات، ولا إصدارات، و35 نجمة و5 تفرّعات عند الفحص في 27 نوفمبر 2026 — وملاحظات المساهمة فيه تدرج التحقّق التجريبي على بيانات طلاب حقيقية والتكامل مع نظام إدارة التعلّم عملًا لم يُنجز بعد.

## المفاهيم المرتبطة

[[adaptive-learning|التعلّم التكيفي]], [[knowledge-graph|المخطّط المعرفي]], [[assessment|التقويم]], [[personalized-learning|التعلّم المخصّص]], [[learning-analytics|تحليلات التعلّم]], [[curriculum-design|تصميم المنهج الدراسي]], [[intelligent-tutoring|التدريس الذكي]]
