---
title: "OmniEdu"
created: "2026-11-29T11:40:29-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "4B، 9B اور 27B کے کھلے K–12 بنیادی ماڈل، جو ہدایات کے آمیزے، ڈیٹا پائپ لائن، فائن ٹیوننگ کی ترتیب اور ایک تشخیصی ٹول کٹ کے ساتھ جاری کیے گئے ہیں۔"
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
translation_note: "انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔*

**OmniEdu** [[omniedu-open-educational-foundation-models-2026|the OmniEdu paper]] کا جاری شدہ پہلو ہے: Qwen بیک بون پر 4B، 9B اور 27B کے تین K–12 ماڈل، جو 69,999 مثالوں والے ہدایات کے آمیزے، اُسے تیار کرنے والی چھ مرحلوں کی پائپ لائن، فائن ٹیوننگ کی ترتیب اور ایک تشخیصی ٹول کٹ کے ساتھ شائع ہوئے ہیں۔ مقالہ بتاتا ہے کہ ماڈل کتنے نمبر لاتے ہیں؛ ریپوزٹری ہی وہ چیز ہے جو کسی لیب یا اسکول ضلع کو اُن کی میزبانی اور دوبارہ تربیت کی سہولت دیتی ہے۔

## اس سے آپ کیا کر سکتے ہیں

تینوں پیمانوں میں سے کوئی بھی خود چلا لیں۔ BF16 ویٹس safetensors کی صورت میں مجموعی طور پر 8.46، 17.53 اور 50.96 GiB ہیں، اور FP8 بلڈز ڈاؤن لوڈ میں 37–44% کمی کرتے ہیں (5.14، 11.09 اور 28.30 GiB)، جبکہ نومبر 2026 کے Pro ریلیز نے مقامی inference کے لیے GGUF بلڈز بھی شامل کر دیے۔ ریپوزٹری 32,768 ٹوکن کے کانٹیکسٹ پر، thinking غیر فعال رکھتے ہوئے، OpenAI کے ساتھ ہم آہنگ اینڈ پوائنٹ کے لیے vLLM کی ترکیب دیتی ہے، کیونکہ تربیت میں non-thinking ٹیمپلیٹ استعمال ہوا تھا۔ ایک `omniedu` Python پیکیج چیٹ، تصویر کے ان پٹ، کام کے لحاظ سے مخصوص تدریسی ہدایات، JSONL بیچ رنز اور بارہ تعلیمی و عمومی بینچ مارکس پر پھیلے تشخیصی سوٹ کو سمیٹتا ہے، اور کھلے جوابات کی اسکورنگ بھی کرتا ہے۔ ہدایات کا آمیزہ Hugging Face سے `core_v6_full_system_prompted` کے طور پر لوڈ ہوتا ہے، اور `data_preparation/` کے ساتھ `training/` میں وہ پائپ لائن اور LLaMA-Factory کی ترتیب موجود ہے جو مکمل پیرامیٹر [[llm-training-and-fine-tuning|فائن ٹیوننگ]] رن کے پیچھے ہے۔

## یہ کس کے لیے ہے

وہ اساتذہ اور محققین جو API کال کے بجائے ایسا قابلِ تکرار K–12 بنیادی حوالہ چاہتے ہیں جسے وہ خود دیکھ سکیں؛ وہ ڈویلپر جو اپنی میزبانی والی ویٹس پر [[intelligent-tutoring|ذہین ٹیوٹرنگ]] یا [[scaffolding|سکافولڈنگ]] کی تہہ بناتے ہیں؛ اور وہ گروہ جو نگرانی کی تشکیل کا مطالعہ کرتے ہیں، کیونکہ آمیزے کی ہر مثال مضمون یا ماخذ کے بجائے صلاحیت کے لحاظ سے لیبل کی گئی ہے۔

## نوٹس اور احتیاطیں

کوڈ Apache-2.0 ہے؛ ویٹس اور ہر فریقِ ثالث ڈیٹاسیٹ و بینچ مارک اپنے اپنے لائسنس رکھتے ہیں، سو تجارتی تعیناتی کو اپنا الگ جائزہ درکار ہوگا۔ FP8 کا چھوٹا ڈاؤن لوڈ کم سرونگ میموری کی ضمانت نہیں — Transformers لوڈ کے وقت بلاک وار FP8 ویٹس کو ڈی کمپریس کر سکتا ہے، اسی لیے ریپوزٹری اُس فارمیٹ کے لیے vLLM کی طرف اشارہ کرتی ہے، اور ویژن ٹاور غیر کوانٹائزڈ رہتا ہے۔ مصنفین کہتے ہیں کہ [[benchmark|بینچ مارک]] اسکور کلاس روم میں [[learning-gains|سیکھنے کے حصول]] ثابت نہیں کرتے، اور نتیجہ خیز استعمال سے پہلے آؤٹ پٹ کا ماہرِ تعلیم جائزہ ضروری ہے۔ اُن کے اپنے نتائج ناہموار ہیں: ایک ملکیتی ماڈل اب بھی سکافولڈ جیت کی شرح میں آگے ہے، اور علمی حالت کی تشخیص تقریباً 54% سے آگے نہیں جاتی۔
