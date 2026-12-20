---
title: "LearnCard"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "W3C Verifiable Credentials کے لیے ایک اوپن سورس والٹ، SDK اور نیٹ ورک، ساتھ CLI اور ایجنٹ اسکل برائے بیج جاری کرنا، اور ایک MCP کنیکٹر جو Claude یا ChatGPT کو سیکھنے والے کی اسناد پڑھنے اور سیشن کے خلاصے قابلِ تصدیق ریکارڈ کے طور پر واپس محفوظ کرنے دیتا ہے۔"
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
translation_note: "انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔"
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

*انگریزی صفحے کا خودکار ترجمہ، جو ابھی تک کسی مقامی بولنے والے کے ذریعے جانچا نہیں گیا۔*

**LearnCard**، Learning Economy Foundation کی طرف سے ایک [[learner-identity|عمر بھر سیکھنے کا ریکارڈ]] بنانے کی اوپن سورس کوشش ہے جو ادارے کے بجائے سیکھنے والے کے پاس ہو اور [[lifelong-learning|عمر بھر سیکھنے]] کو سہارا دے: ویب، iOS اور Android پر ایک والٹ ایپ کے ساتھ W3C Verifiable Credentials، عموماً Open Badges 3.0، جاری کرنے کے لیے ایک SDK اور نیٹ ورک، تاکہ ایک نظام میں حاصل کیا گیا بیج جاری کرنے والے سے رابطہ کیے بغیر دوسرے نظام میں تصدیق ہو سکے۔

## اس سے آپ کیا کر سکتے ہیں

**ای میل پتہ رکھنے والے کسی بھی شخص کو سند جاری کریں۔** بہاؤ یہ ہے: جاری کرنے والا → سند → حامل → تصدیق کرنے والا۔ `send()` کسی پروفائل، DID، یا ای میل یا فون پر Universal Inbox کے ذریعے پہنچاتا ہے جو وصول کنندہ کو دعوے کا لنک دیتا ہے؛ دعوہ کرنے پر سند ایسے DID کے تحت خفیہ محفوظ ہوتی ہے جسے حامل کنٹرول کرتا ہے۔ جاری کرنے والا سند کی حیثیت نشان زد کر سکتا ہے مگر حامل کے ڈیٹا کی نقل تک رسائی نہیں پاتا۔

**AI اسسٹنٹ کو سیکھنے والے کا اصل ریکارڈ دیں۔** `https://mcp.learncard.ai/` پر MCP کنیکٹر Claude (Pro یا اس سے اوپر) یا ChatGPT (Plus یا اس سے اوپر) کو رضامندی کے ساتھ سیکھنے والے کی اسناد پڑھنے دیتا ہے، تاکہ ٹیوشن اُس چیز پر بن سکے جو شخص نے ثابت شدہ طور پر کیا ہے — اور سیشن کا خلاصہ قابلِ تصدیق سند کے طور پر واپس محفوظ ہو۔ سیکھنے والا رابطہ کے وقت رسائی منظور کرتا ہے اور منقطع کر سکتا ہے۔

**ایجنٹ سے اس کے ساتھ تعمیر کریں۔** `npx @learncard/cli skill install` کسی Claude Code، Cursor یا Codex پروجیکٹ میں LearnCard اسکل لکھتا ہے، اور دستاویزات `llms.txt`، `llms-full.txt` اور کوئی بھی صفحہ `.md` کے طور پر شائع کرتی ہیں۔ CLI ہر کمانڈ پر ایک JSON سطر واپس کرتا ہے، `--write` کے بغیر لکھنے سے انکار کرتا ہے، اور ایجنٹ کے لیے رہنمائی واضح ہے: `--network staging` پر رہیں، کبھی پرامپٹ نہ کریں، seed کبھی پرنٹ نہ کریں۔

**[[open-source|اوپن سورس]] حصے میزبانی شدہ حصوں کے بغیر استعمال کریں۔** والٹ، SDK اور نیٹ ورک کے اجزا ایک ہی MIT ریپوزٹری میں ہیں؛ ہم عمر پلیٹ فارم LearnCloud ایک میزبانی شدہ LER سروس ہے۔

## یہ کس کے لیے ہے

وہ رجسٹرار، پروگرام ڈیزائنرز اور [[edtech-platform|پلیٹ فارم]] ٹیمیں جو قابلِ نقل مائیکرو اسناد چاہتی ہیں؛ وہ ڈویلپرز جو سیکھنے والوں کے ریکارڈ پر ٹیوٹرز یا ڈیش بورڈز بناتے ہیں؛ وہ سیکھنے والے جو اسکولوں، کلبوں اور آجروں میں ایک ہی والٹ چاہتے ہیں۔

## نوٹس اور احتیاطیں

AI کی طرف رُخ کرنے والی خصوصیات بامعاوضہ چیٹ ٹیئرز پر ٹکی ہیں، اور کنیکٹر والٹ صرف اُس وقت پڑھتا ہے جب سیکھنے والا اجازت دے۔ پروڈکشن میں جاری کرنا حقیقی دنیا کا عمل ہے: ایجنٹ دستاویزات کہتی ہیں کہ بھیجی گئی چیز واپس نہیں لی جا سکتی، اور کسی فولڈر کے `.env` میں موجود seed جاری کرنے والے کا سارا اختیار ہے، اس لیے CLI کا پہلے staging کا قاعدہ کوئی رسم نہیں۔ ڈیجیٹل بیجز کی کم اپٹیک کی طویل تاریخ ہے، اور معیاری فارمیٹ تصدیق کا مسئلہ حل کرتا ہے، یہ نہیں کہ کوئی تصدیق کرتا ہے یا نہیں۔

یہی فاؤنڈیشن LearnCloud، ScoutPass (World Scouting کا والٹ، جس کے بارے میں وہ کہتی ہے کہ پہلے ہی ہفتے میں 70,000 سے زیادہ بیجز جاری کیے)، LEGO Foundation کے ساتھ SuperSkills!، Metaversity، Skills Bridge اور Internet of Education چلاتی ہے۔

## منسلک تصورات

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
