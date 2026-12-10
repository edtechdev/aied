---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "نماذج أساس مفتوحة للتعليم من الروضة إلى الصف الثاني عشر بأحجام 4B و9B و27B، تُنشر مع خليط التعليمات وخط أنابيب البيانات وإعدادات الضبط الدقيق ومجموعة أدوات التقييم."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي.*

**OmniEdu** هو الجانب المنشور من [[omniedu-open-educational-foundation-models-2026|ورقة OmniEdu]]: ثلاثة نماذج للتعليم من الروضة إلى الصف الثاني عشر بأحجام 4B و9B و27B على هياكل Qwen الأساسية، نُشرت مع خليط التعليمات ذي 69,999 مثالًا، وخط الأنابيب ذي المراحل الست التي أنتجته، وإعدادات الضبط الدقيق، ومجموعة أدوات التقييم. والورقة تُبلغ عمّا تحرزه النماذج من درجات؛ أما المستودع فهو ما يتيح لمختبر أو منطقة تعليمية استضافتها وإعادة تدريبها.

## ما يمكنك فعله بها

شغّل أيًّا من الأحجام الثلاثة بنفسك. تبلغ أوزان BF16 في صيغة safetensors 8.46 و17.53 و50.96 GiB، وتقلّل نسخ FP8 التنزيل بنسبة 37–44% (5.14 و11.09 و28.30 GiB)، مع إصدار Pro في نوفمبر 2026 يضيف نسخ GGUF للاستدلال المحلي. ويشحن المستودع وصفة vLLM لنقطة وصول متوافقة مع OpenAI بسياق 32,768 رمزًا مع تعطيل التفكير، لأن التدريب استخدم قالبًا غير مفكِّر. وتغلّف حزمة Python باسم `omniedu` المحادثة وإدخال الصور وتعليمات تدريس خاصة بالمهمة وتشغيلات JSONL الدُّفعية ومجموعة تقييم تمتد على اثني عشر معيارًا مرجعيًا تعليميًا وعامًا، مع تنقيط للإجابات المفتوحة. ويُحمَّل خليط التعليمات من Hugging Face باسم `core_v6_full_system_prompted`، ويضم `data_preparation/` و`training/` خط الأنابيب وإعداد LLaMA-Factory وراء تشغيل [[llm-training-and-fine-tuning|تدريب النماذج اللغوية الكبيرة والضبط الدقيق]] بالمعلمات الكاملة.

## لمن هي

المدرّسون والباحثون الذين يريدون خط أساس قابلًا لإعادة الإنتاج للتعليم من الروضة إلى الصف الثاني عشر يستطيعون فحصه بدلًا من استدعاء API؛ والمطوّرون الذين يبنون طبقة [[intelligent-tutoring|التدريس الذكي]] أو طبقة [[scaffolding|السقالة]] على أوزان يستضيفونها بأنفسهم؛ والفرق التي تدرس تصميم الإشراف، لأن كل مثال في الخليط موسوم حسب القدرة لا حسب المادة أو المصدر.

## ملاحظات وتحفظات

الشيفرة بترخيص Apache-2.0؛ أما الأوزان وكل مجموعة بيانات ومعيار مرجعي من أطراف ثالثة فتحتفظ بتراخيصها، فالنشر التجاري يحتاج مراجعة خاصة به. وتنزيل FP8 أصغر لا يضمن ذاكرة خدمة أقل — فقد يفكّ Transformers ضغط أوزان FP8 الكتلية عند التحميل، ولهذا يشير المستودع إلى vLLM لهذه الصيغة، وتبقى طبقة الرؤية غير مكمَّمة. ويذكر المؤلفون أن درجات [[benchmark|المعيار المرجعي (Benchmark)]] لا تثبت [[learning-gains|مكاسب تعلّم صفّية]]، وأن المخرجات تحتاج مراجعة معلّم قبل أي استخدام ذي عواقب. ونتائجهم هم أنفسهم غير متساوية: فلا يزال نموذج مملوك يتصدّر معدّل الفوز في السقالة، وتشخيص حالة المعرفة يبلغ ذروته قرب 54%.
