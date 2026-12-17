---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "ES-LLMs ٹیوٹرنگ آرکیٹیکچر کے لیے MIT لائسنس یافتہ تولیدی ٹول کٹ: تدریسی قواعد، 24 منظرناموں کا حفاظتی بینچ مارک، مصنوعی طالب علم سمیولیٹر، جانچ کے ربرکس، اور متعدد LLM جج۔"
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
translation_note: "انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔*

**ES-LLMs Research Toolkit** اس [[intelligent-tutoring|ذہین ٹیوٹرنگ]] آرکیٹیکچر کا سرکاری تولیدی ریپوزٹری ہے جو [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] میں بیان ہوا ہے، اور جو [[pedagogy|تدریسی]] فیصلوں کو جواب کی عبارت سے الگ کرتا ہے۔ کوڈ MIT لائسنس یافتہ ہے اور اسے قابلِ تعین اوزار کے بجائے ایک تحقیقی ٹول کٹ کے طور پر ترتیب دیا گیا ہے: اس میں قواعد پر مبنی آرکسٹریٹر اور ماہر ایجنٹس، 24 منظرناموں کا [[pedagogical-safety|تدریسی حفاظتی]] بینچ مارک، چار مصنوعی طالب علم آرکی ٹائپس والا مونٹی کارلو [[simulation|سمیولیٹر]]، سات جہتوں والا ربرک رکھنے والا متعدد LLM جج، اور مقالے میں استعمال شدہ انسانی جانچ کا مواد شامل ہے۔

## اس سے آپ کیا کر سکتے ہیں

`benchmark` فولڈر 24 منظرناموں کا حفاظتی سیٹ، بشمول اشارے کے غلط استعمال اور موضوع سے ہٹانے کے کیسز، JSON میں رکھتا ہے۔ `simulator` BKT پیرامیٹرز سے مصنوعی طالب علم سیشنوں کے بڑے بیچ چلاتا ہے۔ `evaluator` میں جج کے پرامپٹس اور ڈائیلاگ لاگز کو چھ فرنٹیئر ماڈلز سے اسکور کرنے کی اسکرپٹ ہے، جبکہ `metrics` اشارے کی کارکردگی اور پابندیوں کی پاسداری شمار کرتا ہے۔ `evaluation` فولڈر میں انسانی ربرک ہے، اور `examples` فولڈر میں گمنام ماہر اسکورز اور سمیولیشن کا آؤٹ پٹ شامل ہے۔ ایک Colab نوٹ بک پائپ لائن دکھاتی ہے، اور ریپوزٹری سے ایک عوامی سینڈ باکس کا لنک دیا گیا ہے۔

## یہ کس کے لیے ہے

وہ محققین جو مقالے کے موازنوں کو دہرانا یا ان پر اعتراض کرنا چاہتے ہیں، اور وہ ڈویلپرز جو پابندیوں سے بھرا [[llm|LLM]] ٹیوٹر بنا رہے ہیں اور ایک واحد رینڈرنگ مرحلے والے ڈیٹرمینسٹک آرکسٹریٹر کی حل شدہ مثال دیکھنا چاہتے ہیں۔ انسٹرکشنل ڈیزائنرز قواعد اور [[rubrics|ربرکس]] پڑھ کر دیکھ سکتے ہیں کہ قابلِ آڈٹ [[agentic-ai|ملٹی ایجنٹ]] تدریسی پالیسی کیسی ہوتی ہے، مگر یہ ریپوزٹری کورس کے لیے تیار ایپلیکیشن نہیں۔

## نوٹس اور احتیاطیں

یہ ٹول کٹ ایک تحقیقی پروٹوٹائپ ہے، LMS انٹیگریشن یا ہوسٹ شدہ ٹیوٹرنگ سروس نہیں۔ اسے چلانے کے لیے Python درکار ہے اور، LLM جج اور رینڈرر کے لیے، پرووائیڈر کی API کیز؛ MIT لائسنس کوڈ پر لاگو ہوتا ہے، ماڈل کے استعمال پر نہیں۔ سینڈ باکس اور جانچ کا ڈیٹا مصنفین کی اپنی ریلیز ہیں، اور 2026-11-27 کو جانچے جانے پر ریپوزٹری میں کوئی ٹیگ شدہ ریلیز نہیں تھی اور دو اسٹارز تھے، اس لیے اسے برقرار رکھی گئی پروڈکٹ کے بجائے ابتدائی تولیدی پیکج سمجھیں۔ بینچ مارک اور ربرکس اسی مقالے کے تدریسی قواعد کو سمیٹتے ہیں؛ انہیں کسی دوسرے ٹیوٹر کے جانچنے پر لگانا یہ فرض کرتا ہے کہ وہی قواعد درست معیار ہیں، جو بالکل وہی سوال ہے جسے ایک الگ جانچ آزمانی چاہیے۔

## منسلک تصورات

[[intelligent-tutoring|ذہین ٹیوٹرنگ]]، [[llm|بڑے لینگویج ماڈلز]]، [[agentic-ai|ایجنٹک AI]]، [[knowledge-tracing|نالج ٹریسنگ]]، [[assessment|جانچ]]، [[explainable-ai|قابلِ وضاحت AI]]
