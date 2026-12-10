---
title: "Knowledge Spaces"
type: resource
summary: "دس Claude Code Agent Skills کا ایک مفت، MIT لائسنس یافتہ مجموعہ جو کورس کے مواد کو Knowledge Space Theory کے علمی گراف، انطباقی جانچ اور ذاتی نوعیت کے تدریسی منصوبوں میں بدل دیتا ہے۔"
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
translation_note: "انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔*

**Knowledge Spaces** Vanderbilt Data Science Institute کی دس Claude Code Agent Skills کا مجموعہ ہے جو کسی کورس کے اپنے مواد پر Knowledge Space Theory کی مکمل پائپ لائن نافذ کرتا ہے۔ اسے کوئی نصاب، درسی کتاب یا معیارات کی دستاویز دیں اور یہ اسکلز جوہری علمی اکائیاں نکالتی ہیں، پیشگی شرط کے تعلقات تجویز کرتی ہیں، ممکن علمی حالتوں کی تعمیر کرتی ہیں، اور پھر اس ڈھانچے کو انطباقی جانچ اور تدریسی منصوبہ بندی کے لیے استعمال کرتی ہیں۔ نتیجہ ایک JSON [[knowledge-graph|علمی گراف]] ہوتا ہے۔

## اس سے آپ کیا کر سکتے ہیں

چار مراحل ان اسکلز کو منظم کرتے ہیں۔ ڈومین تجزیہ اکائیاں نکالتا ہے اور سیکھنے کے اہداف کو جزووں میں تقسیم کرتا ہے؛ ڈھانچے کی تعمیر پیشگی شرط کا تعلق بناتی ہے اور ممکن حالتوں، کناروں اور سیکھنے کے راستوں کی گنتی کرتی ہے؛ اطلاق میں BLIM یا PoLIM کے ساتھ انطباقی جانچ، ذاتی نوعیت کے مواد کی تیاری اور بروقت لیکچر کی منصوبہ بندی شامل ہے؛ دیکھ بھال [[curriculum-design|نصاب]] بدلنے پر ڈھانچے کو اپ ڈیٹ کرتی ہے۔ ایک توثیقی اسکل ڈھانچے کے استعمال سے پہلے اس کی ریاضیاتی اور تعلیمی خصوصیات جانچتی ہے۔ یہ منصوبہ پائپ لائن کو Knowledge Space Theory، Competence-Based KST، Formal Concept Analysis اور Evidence-Centered Design میں پیوست کرتا ہے، اور اس میں 60 سے زیادہ حوالوں کی کتابیات ہے۔

## یہ کس کے لیے ہے

وہ اساتذہ جو کسی کورس کے پیچھے پیشگی شرط کا ڈھانچہ دیکھنا چاہتے ہیں، [[learning-design|انسٹرکشنل ڈیزائنرز]] جو [[adaptive-learning|انطباقی]] راستے بناتے ہیں، اور ڈویلپرز جنہیں بے ترتیب ٹیگنگ کے بجائے کوئی اصولی ماڈل درکار ہے۔ محققین اس پائپ لائن سے مطالعے کے لیے ڈھانچے بنا سکتے ہیں، مگر نتیجے میں ملنے والے گرافس کو مفروضے سمجھیں، تصدیق شدہ ڈومین ماڈل نہیں۔

## نوٹس اور احتیاطیں

ریپوزٹری MIT لائسنس یافتہ ہے اور کلون کرنا مفت ہے، مگر یہ خودمختار اوزار نہیں: اسے Claude Code CLI اور Python 3.9 یا اس سے نیا درکار ہے، اور اسکلز کا استعمال Anthropic ماڈل کا استعمال خرچ کرتا ہے، یعنی سافٹ ویئر مفت ہے مگر انفرنس نہیں۔ پیشگی شرطیں تجویز کرتے وقت Claude ڈومین ماہر کا کردار ادا کرتا ہے، اور توثیقی اسکل صرف اندرونی ریاضیاتی اور تعلیمی خصوصیات جانچتی ہے، یہ نہیں کہ وہ تعلقات کسی مخصوص نصاب کے لیے درست ہیں؛ گراف کا جائزہ پھر بھی ایک استاد کو لینا ہوگا۔ یہ منصوبہ نیا ہے — تین کمٹس، کوئی ریلیز نہیں، اور 2026-11-27 کو جانچے جانے پر 35 اسٹارز اور 5 فورکس — اور اس کے اپنے کنٹریبیوشن نوٹس حقیقی طالب علم ڈیٹا کے خلاف تجرباتی توثیق اور LMS انٹیگریشن کو ابھی باقی کام کے طور پر درج کرتے ہیں۔

## منسلک تصورات

[[adaptive-learning|انطباقی سیکھنا]]، [[knowledge-graph|نالج گراف]]، [[assessment|جانچ]]، [[personalized-learning|ذاتی نوعیت کی سیکھنا]]، [[learning-analytics|لرننگ اینالیٹکس]]، [[curriculum-design|نصاب کی تشکیل]]، [[intelligent-tutoring|ذہین ٹیوٹرنگ]]
