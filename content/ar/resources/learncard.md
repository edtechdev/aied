---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "محفظة وSDK وشبكة مفتوحة المصدر لـW3C Verifiable Credentials، مع CLI ومهارة وكيل لإصدار الشارات ومِوصِل MCP يتيح لـClaude أو ChatGPT قراءة بيانات اعتماد المتعلم وحفظ ملخّصات الجلسات كسجلات قابلة للتحقق."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*ترجمة آلية للصفحة الإنجليزية، لم يراجعها بعد متحدث أصلي.*

**LearnCard** هو محاولة Learning Economy Foundation مفتوحة المصدر لـ[[learner-identity|سجل تعلّم مدى الحياة]] الذي يدعم [[lifelong-learning|التعلّم مدى الحياة]] ويحمله المتعلم لا المؤسسة: تطبيق محفظة على الويب وiOS وAndroid، مع SDK وشبكة لإصدار W3C Verifiable Credentials، وهي عادةً Open Badges 3.0، بحيث يمكن التحقق من شارة مُطالَب بها في نظام ما في نظام آخر دون الاتصال بالمُصدِر.

## ما يمكنك فعله به

**أصدِر بيان اعتماد لأي شخص لديه عنوان بريد إلكتروني.** المسار هو المُصدِر → بيان الاعتماد → الحائز → المتحقِّق. ويوصّل `send()` إلى ملف تعريفي أو DID أو بريد إلكتروني أو هاتف عبر صندوق وارد عالمي Universal Inbox يمنح المستلم رابط مطالبة؛ وعند المطالبة يُخزَّن بيان الاعتماد مشفّرًا تحت DID يتحكم به الحائز. ويستطيع المُصدِر وسم حالة بيان الاعتماد لكنه لا يستطيع الوصول إلى نسخة الحائز من البيانات.

**أعطِ مساعدًا للذكاء الاصطناعي سجل المتعلم الفعلي.** يتيح مِوصِل MCP على `https://mcp.learncard.ai/` لـClaude (Pro أو أعلى) أو ChatGPT (Plus أو أعلى) قراءة بيانات اعتماد المتعلم بموافقته، فيستطيع التدريس البناء على ما أنجزه الشخص فعلًا — ويحفظ ملخّص الجلسة كبيان اعتماد قابل للتحقق. ويوافق المتعلم على النفاذ عند الاتصال ويمكنه قطع الاتصال.

**ابنِ به من وكيل.** يكتب `npx @learncard/cli skill install` مهارة LearnCard في مشروع Claude Code أو Cursor أو Codex، وتنشر الوثائق `llms.txt` و`llms-full.txt` وأي صفحة كـ`.md`. ويعيد CLI سطر JSON واحدًا لكل أمر، ويرفض الكتابات دون `--write`، وإرشاد الوكيل صريح: ابقَ على `--network staging`، ولا تطالب أبدًا، ولا تطبع البذرة أبدًا.

**استخدم أجزاء [[open-source|المصدر المفتوح]] دون المستضافة.** مكوّنات المحفظة وSDK والشبكة في مستودع MIT واحد؛ أما المنصة الشقيقة LearnCloud فهي خدمة LER مستضافة.

## لمن هو

مسجّلو السجلات ومصمّمو البرامج وفرق [[edtech-platform|المنصات]] الذين يريدون شهادات مصغّرة محمولة؛ والمطوّرون الذين يبنون مدرّسين أو لوحات معلومات على سجلات المتعلمين؛ والمتعلمون الذين يريدون محفظة واحدة عبر المدارس والأندية وأصحاب العمل.

## ملاحظات وتحفظات

تقوم الميزات الموجّهة إلى الذكاء الاصطناعي على طبقات محادثة مدفوعة، ولا يقرأ المِوصِل محفظة إلا إذا منح المتعلم ذلك. والإصدار في بيئة الإنتاج فعل واقعي: تقول وثائق الوكيل إن الإرسال لا يمكن استرجاعه، وإن البذرة في `.env` لمجلد ما هي سلطة المُصدِر كلها، لذا فقاعدة CLI التي تبدأ بـstaging ليست شكليات. وللشارات الرقمية تاريخ طويل من ضعف الإقبال، والصيغة القياسية تحل التحقق لا مسألة هل يتحقق أحد.

وتدير المؤسسة نفسها LearnCloud وScoutPass (محفظة World Scouting، التي تقول إنها أصدرت أكثر من 70,000 شارة في أسبوعها الأول)، وSuperSkills! مع LEGO Foundation، وMetaversity، وSkills Bridge، وInternet of Education.

## المفاهيم المرتبطة

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
