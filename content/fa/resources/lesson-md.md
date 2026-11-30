---
title: "LESSON.md"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "قالبی باز و متن‌ساده برای درس‌های آموزش الکترونیکی بلوک‌محور، به‌همراه یک مهارت عامل که درس‌ها، سنجش‌ها و بسته‌های کامل درس را در همان قالب می‌نویسد."
url: https://lesson.md/
author: "Dan Bashaw (LXD Integral)"
author_url: https://lxdintegral.com/
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source, multimodal]
resource_type: [open format or specification, agent skill]
access: [free]
last_verified: "2026-09-20"
level: [higher ed]
audience: [instructional designers, curriculum designers, software developers, educational technology developers]
confidence: high
connected_resources: [id-toolbox, liascript]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, open-source, online-teaching-and-learning, multimodal, educational-technology-developers, assessment, edtech-platform]
translation_of: "resources/lesson-md"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**LESSON.md** قالبی باز برای محتوای آموزش الکترونیکی بلوک‌محور است: یک فایل Markdown با فرادادهٔ YAML و دستورهای `:::` برای متن، تصویر و بررسی دانش، که هم انسان می‌تواند بخواندش و هم هر ابزاری می‌تواند تجزیه‌اش کند. دلیل وجودش این است که محتوای درس معمولاً در یک ابزار تألیف قفل می‌شود و [[llm|مدل‌های زبانی بزرگ]] تنها می‌توانند به درس‌هایی کمک کنند که واقعاً بتوانند بخوانند.

## با آن چه می‌توان کرد
یک درس را در هر ویرایشگر متنی بنویسید و بدون کپی‌کردن و قالب‌بندی دوباره در هر ابزاری که از این قالب پشتیبانی می‌کند درون‌ریزی کنید. بخش‌های تعاملی — بررسی‌های دانش چندگزینه‌ای با محدودیت تلاش و بازخورد در سطح پاسخ — به‌صورت ویژگی‌های ساده بیان می‌شوند نه با یک رابط گرافیکی. یک `ASSESSMENT.md` همراه در ریشهٔ بسته به [[assessment|سنجش]] نمره‌دار درس تبدیل می‌شود. پروژه همچنین مهارتی به‌نام `lesson-md` عرضه می‌کند که قالب را به Claude، Codex یا [[agentic-ai|عامل]] دیگری می‌آموزد، پس توصیف یک درس به زبان ساده درس‌ها، سنجش‌ها و یک بستهٔ کامل بازمی‌گرداند.

## برای چه کسانی است
طراحان آموزشی و سازندگان درس که می‌خواهند محتوایشان از تغییر ابزار جان سالم ببرد، فروشندگان آموزش الکترونیکی که قالب درون‌ریزی و برون‌ریزی‌ای می‌خواهند که کاربرانشان پیش‌تر می‌فهمندش، و هر کسی که تألیف به‌کمک AI را روی یک قالب خوانا می‌سازد. مشارکت‌کنندگان شامل Dan Bashaw از LXD Integral است و قالب تا نسخهٔ v1.8 یک تاریخچهٔ تغییر عمومی دارد.
