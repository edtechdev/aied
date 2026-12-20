---
title: "DeepTutor"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "نسخهٔ متن‌باز چارچوب آموزش خصوصی عاملی DeepTutor: یک فضای کاری برای آموزش خصوصی، تولید پرسش، تمرین تسلط، پژوهش و مصورسازی، با حافظهٔ یادگیرندهٔ بازرسی‌پذیر."
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
connected_videos: [deeptutor-ollama-lifelong-tutoring]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
translation_of: "resources/deeptutor"
source_updated: "2026-09-20T17:30:00-04:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."

---


*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**DeepTutor** پیاده‌سازی متن‌باز چارچوب آموزش خصوصی است که در [[intelligent-tutoring|مطالعهٔ DeepTutor]] ارزیابی شده و امروز بسیار فراتر از دامنهٔ آن مقاله، به یک فضای کاری عمومی یادگیریِ عامل‌محور گسترش یافته است. آموزش خصوصی، حل مسئله، تولید آزمون، تمرین تسلط، پژوهش و مصورسازی یک زمان‌اجرای قابلیت و یک بافت نشست مشترک دارند، پس نمایهٔ یادگیرنده‌ای که در جریان حل مسئله ساخته می‌شود، توضیح‌ها و پرسش‌های تمرینی بعدی را شکل می‌دهد.

## با آن چه می‌توان کرد

ده حالت — Chat، Ask Questions، Quiz، Research، Visualize، Solve، Course Study، Mastery Path، Immersive Reading و Immersive Watching — روی همان زمان‌اجرا کار می‌کنند و از پایگاه‌های دانش، کتاب‌ها، پیش‌نویس‌ها، دفترها، بانک‌های پرسش و پرسوناهای قابل استفادهٔ مجدد تغذیه می‌شوند. بازیابی به‌عمد چندموتوره است: کتابخانه‌های RAG نسخه‌بندی‌شده روی LlamaIndex، PageIndex، GraphRAG، LightRAG یا یک سرور LightRAG از راه دور، به‌همراه یک پایگاه خودمیزبان WeKnora، یک کتابخانهٔ Tencent IMA یا MarginNote، یا یک خزانهٔ Obsidian پیوندشده. حافظه بازرسی‌پذیر است نه مبهم: ردهای L1، خلاصه‌های سطحی L2 و ترکیب L3 دیده و ویرایش می‌شوند و یک Memory Graph هر خلاصه را به شواهد پشت آن پیوند می‌دهد. یک فایل اجرایی `deeptutor` یک REPL ترمینالی می‌دهد و برای هر عاملی که بخواهد آن را به‌عنوان ابزار به کار ببرد NDJSON منتشر می‌کند، و یک جامعهٔ EduHub مهارت‌های نصب‌شدنی را توزیع می‌کند.

## برای چه کسانی است

مدرسان و پژوهشگران آموزش عالی که نسخه‌ای قابل استقرار از چارچوبی را می‌خواهند که مقاله گزارش می‌کند، توسعه‌دهندگانی که روی یک زمان‌اجرای اتصال‌پذیر می‌سازند، و یادگیرندگان خودراهبری که حاضرند نمونهٔ خود را اجرا کنند. مستندات در deeptutor.info قرار دارد.

## نکته‌ها و هشدارها

دارای مجوز Apache 2.0 است، در سپتامبر 2026 نسخهٔ 1.6.9 با حدود 40,000 ستارهٔ GitHub. ارزیابی منتشرشدهٔ پشت آن — بهبود میانگین 10.8% در سنجه‌های شخصی‌سازی‌شده نسبت به خطوط پایهٔ قوی و استدلال عاملی عمومی 29.4% قوی‌تر در پنج مدل ستون‌فقرات، روی معیار TutorBench — در [[zhao-deeptutor-agentic-personalized-tutoring-2026|صفحهٔ مقاله]] خلاصه شده است و محدودیت‌های آن مقاله اینجا هم صدق می‌کند. مانند هر پشتهٔ AI متن‌باز، کلیدهای ارائه‌دهندهٔ مدل را خودتان تأمین می‌کنید و استقرار رومیزی یا سروری به Python 3.11 و Node نیاز دارد.
