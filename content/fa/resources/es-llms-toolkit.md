---
title: "ES-LLMs Research Toolkit"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "کیت بازتولیدپذیری با مجوز MIT برای معماری آموزش خصوصی ES-LLMs: قواعد آموزشی، یک معیار ایمنی 24 سناریویی، شبیه‌ساز دانشجوی مصنوعی، معیارهای ارزیابی و یک داور چند-LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
translation_of: "resources/es-llms-toolkit"
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**ES-LLMs Research Toolkit** مخزن رسمی بازتولیدپذیری برای معماری [[intelligent-tutoring|آموزش خصوصی هوشمند]] است که در [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] توصیف شده و تصمیم‌های [[pedagogy|آموزشی]] را از لفظ‌بندی پاسخ جدا می‌کند. کد با مجوز MIT است و به‌عنوان یک کیت پژوهش سازمان یافته نه یک مربی قابل استقرار: شامل هماهنگ‌کنندهٔ قاعده‌محور و عامل‌های تخصصی، یک [[pedagogical-safety|معیار ایمنی آموزشی]] با 24 سناریو، یک [[simulation|شبیه‌ساز]] مونت‌کارلو با چهار کهن‌الگوی دانشجوی مصنوعی، یک داور چند-LLM با معیار هفت‌بُعدی، و مواد ارزیابی انسانی به‌کاررفته در مقاله است.

## با آن چه می‌توان کرد

پوشهٔ `benchmark` مجموعهٔ ایمنی 24 سناریویی را به‌صورت JSON دارد، از جمله موارد سوءاستفاده از راهنما و انحراف از موضوع. `simulator` دسته‌های بزرگ نشست‌های دانشجوی مصنوعی را از پارامترهای BKT اجرا می‌کند. `evaluator` شامل promptهای داور و اسکریپتی برای امتیازدهی به گزارش‌های گفت‌وگو با شش مدل پیشرو است، در حالی که `metrics` کارایی راهنما و پایبندی به محدودیت را محاسبه می‌کند. پوشهٔ `evaluation` معیار انسانی را دارد و پوشهٔ `examples` امتیازهای بی‌نام‌شدهٔ متخصص و خروجی شبیه‌سازی را. یک دفتر Colab خط لوله را نشان می‌دهد و یک جعبه‌شناس عمومی از مخزن پیوند داده شده است.

## برای چه کسانی است

پژوهشگرانی که می‌خواهند مقایسه‌های مقاله را بازتولید یا نقد کنند، و توسعه‌دهندگانی که مربی [[llm|LLM]] با محدودیت‌های سنگین می‌سازند و نمونه‌ای کارشده از یک هماهنگ‌کنندهٔ قطعی با یک گام رندر می‌خواهند. طراحان آموزشی می‌توانند قواعد و [[rubrics|معیارها]] را بخوانند تا ببینند یک سیاست آموزش خصوصی [[agentic-ai|چندعاملی]] قابل حسابرسی چه شکلی دارد، اما مخزن برنامه‌ای آمادهٔ دوره نیست.

## نکته‌ها و هشدارها

این کیت یک نمونهٔ پژوهشی است، نه یکپارچه‌سازی با LMS یا خدمت آموزش خصوصی میزبانی‌شده. اجرای آن به Python و برای داور LLM و رندرکننده به کلیدهای API ارائه‌دهنده نیاز دارد؛ مجوز MIT کد را پوشش می‌دهد نه استفاده از مدل را. جعبه‌شناس و دادهٔ ارزیابی انتشار خودِ نویسندگان‌اند و مخزن در بازبینی 27 نوامبر 2026 هیچ انتشار برچسب‌خورده‌ای نداشت و دو ستاره داشت، پس آن را یک بستهٔ بازتولیدپذیری آغازین بدانید نه محصولی نگه‌داری‌شده. معیار و معیارها قواعد آموزشی همین مقاله را رمزگذاری می‌کنند؛ استفاده از آن‌ها برای داوری مربی‌ای دیگر مستلزم آن است که آن قواعد استاندارد درست باشند، و این دقیقاً همان پرسشی است که ارزیابی مستقلی باید بیازماید.

## مفاهیم مرتبط

[[intelligent-tutoring]]، [[llm]]، [[agentic-ai]]، [[knowledge-tracing]]، [[assessment]]، [[explainable-ai]]
