---
title: "پیڈاگوجیکل پرامپٹ بک"
created: "2026-09-24T05:37:41-04:00"
type: resource
summary: "شہادت پر مبنی تدریس اور انسٹرکشنل ڈیزائن کے جانچے گئے پرامپٹس کی کھلی کتاب، جہاں ہر باب پرامپٹ، اس کے بننے کا عمل اور جانچ کے نتائج چھاپتا ہے۔"
url: https://edtechbooks.org/promptbook
author: "David Wiley"
resource_type: [prompt or gem library, ebook or guide]
access: [free]
license: "CC BY"
last_verified: "2026-09-24"
foundations: [learning-design, ai-literacy, critical-thinking]
pedagogy: [scaffolding, metacognition, community-of-inquiry, socratic-method]
technology: [generative-ai, prompt-engineering, pedagogical-agent]
assessment: [formative-assessment, feedback, authentic-assessment, ai-feedback-quality]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [writing-rhetoric-studies-in-the-loop, id-toolbox]
translation_of: resources/pedagogical-promptbook
source_updated: "2026-09-24T05:37:41-04:00"
translation_note: "انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-03"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
connected_concepts: [learning-design, prompt-engineering, generative-ai, pedagogical-agent, formative-assessment, feedback, authentic-assessment, scaffolding, metacognition, community-of-inquiry, socratic-method, ai-literacy]
---

*انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔*

**The Pedagogical Promptbook** ایسے پرامپٹس جمع کرتی ہے جو اپنی شہادت ساتھ لاتے ہیں۔ ہر باب ایک قائم شدہ مشق لیتا ہے، اس کے پیچھے کی تحقیق کا جائزہ لیتا ہے، مصنفین کے ساتھ ان تکراروں میں چلتا ہے جنہوں نے اس تحقیق کو کام کرتے پرامپٹ میں بدلا، بتاتا ہے کہ پرامپٹ کی کارکردگی کیسے جانچی گئی، اور پھر پورا پرامپٹ اور کوئی بھی معاون مواد چھاپتا ہے۔ یہ ڈھانچہ اسے ان پرامپٹ لائبریریوں سے الگ کرتا ہے جو بغیر توجیہہ کے گردش کرتی ہیں: قاری دیکھ سکتا ہے کہ پرامپٹ کس چیز کے سامنے جانچا گیا اور کیسے بدلا، اور طے کر سکتا ہے کہ شہادت اس کے اپنے کورس پر لاگو ہوتی ہے یا نہیں۔

ابواب کسی ایک مضمون کے بجائے [[learning-design|انسٹرکشنل ڈیزائن]] اور تدریسی مشق پر پھیلے ہیں۔ ان میں AI ایجنٹ پرامپٹس میں cognitive apprenticeship بسانا، کورس ڈیزائن کے دوران تدریسی ارادے کو نظر آنے والا بنانا، think-pair-share کا ایسا نسخہ جو [[generative-ai|جنریٹو AI]] کو تعاونی ساتھی سمجھے، زیرِ تربیت اساتذہ کے لیے سیکھنے کے نظریہ سازوں کے ساتھ مکالماتی کردار سازی، [[community-of-inquiry|Community of Inquiry]] فورم کا autograder، ٹیوٹرنگ کے لیے [[formative-assessment|تکوینی]] [[feedback|فیڈبیک]] نظام، ہاتھ سے لکھی ریاضی پر گریڈنگ کی مدد، [[authentic-assessment|مستند جائزے]] کے لیے backward design، ARCS تحریکی ماڈل، [[bloom-taxonomy|Bloom taxonomy]] کے ذریعے تعمیری مطابقت، ذرائع جانچنے کے لیے ہم مرتبہ ٹیوٹرنگ، اور Gagné کے سیکھنے کی شرائط شامل ہیں۔

## استعمال سے پہلے کیا جاننا چاہیے

کتاب CC BY لائسنس کے تحت کھلی رسائی پر ہے، جو تدریسی مواد کے لیے اجازت کی کھلی حد ہے: اساتذہ [[prompt-engineering|پرامپٹس]] کاپی، ڈھال اور استعمال کر سکتے ہیں، تجارتی طور پر بھی، بشرطیکہ مناسب انتساب دیں۔ اس سے کسی مخصوص کورس یا [[pedagogical-agent|ایجنٹ]] ترتیب کے لیے پرامپٹ کو مقامی بنانا سیدھا ہو جاتا ہے، جو ملتی جلتی لائبریریوں کے زیادہ پابند لائسنس اجازت نہیں دیتے۔ یہ 2026 میں EdTech Books پر PDF ڈاؤن لوڈ کے ساتھ شائع ہوئی، DOI 10.59668/2340، اور اسے David Wiley نے مرتب کیا۔ چونکہ ہر باب نتیجے کے ساتھ ساتھ جانچ کا ڈیزائن بھی بتاتا ہے، یہ ان اساتذہ کے لیے نمونہ بھی ہے جو کسی اور کے فیصلے اپنانے کے بجائے اپنے پرامپٹس جانچنا چاہتے ہیں۔
