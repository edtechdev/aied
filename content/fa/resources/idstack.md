---
title: "idstack"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "مجموعه‌ای متن‌باز از یازده مهارت Claude Code که یک دوره را در برابر پایگاه شواهد طراحی آموزشی می‌سنجد و هر توصیه را با ردهٔ شواهدش برچسب می‌زند."
url: https://idstack.org/
source_code: https://github.com/savvides/idstack
author: "savvides"
resource_type: [agent skill, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking, ai-literacy]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source, generative-ai, prompt-engineering]
ethics: [accessibility, universal-design-for-learning, bias-mitigation]
assessment: [assessment, formative-assessment, feedback]
audience: [instructional designers, instructors, curriculum designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, design-thinking, online-teaching-and-learning, accessibility, universal-design-for-learning, assessment, generative-ai, open-source]
translation_of: "resources/idstack"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**idstack** مجموعه‌ای متن‌باز از یازده مهارت برای [[learning-design|طراحی آموزشی]] شواهدمحور است که به‌صورت افزونهٔ Claude Code با یک افزونهٔ همراهِ پنل کناری Chrome توزیع می‌شود. این مهارت‌ها به‌جای پیش‌نویس کردن یک دوره، آن را می‌سنجند: هدف‌ها را در برابر [[bloom-taxonomy|طبقه‌بندی بازنگری‌شدهٔ Bloom]] دسته‌بندی می‌کنند، هم‌راستایی سازنده میان هدف‌ها، فعالیت‌ها و سنجش‌ها را بررسی می‌کنند، مسائل بار شناختی را علامت می‌زنند و دسترس‌پذیری را در برابر WCAG 2.1 AA و طراحی همگانی برای یادگیری بازبینی می‌کنند. هر توصیه یک ردهٔ شواهد دارد، از T1 برای فراتحلیل‌ها و کارآزمایی‌های تصادفی تا T5 برای نظر متخصص. پروژه می‌گوید استنادهایش بر 108 مطالعهٔ داوری‌شده در یازده حوزهٔ پژوهشی تکیه دارد؛ این شمارش ادعای خود پروژه است و کتاب‌شناسی آن به‌صورت Markdown منتشر شده تا بازبین بتواند بررسی‌اش کند.

دوره‌ها از راه اتصال API کانواس، یک فایل IMS Common Cartridge، یک بستهٔ SCORM، یک خروجی PDF از ابزار تألیف، یا سندهای چسبانده‌شده وارد می‌شوند. یک مانیفست پروژهٔ مشترک دوره را در میان نشست‌ها به یاد می‌سپارد و یک مهارت خط لوله، مراحل طراحی را زنجیره می‌کند و از کارهای انجام‌شده می‌گذرد. بازبینی‌ها بر پایهٔ هشت استاندارد Quality Matters و چارچوب Community of Inquiry گزارش می‌شوند، حضور آموزشی، اجتماعی و شناختی را جدا می‌کنند و سپس توصیه‌ها را بر پایهٔ شدت رتبه‌بندی می‌کنند.

## آنچه پیش از پذیرش آن باید دانست

افزونه برای نصب به Claude Code و یک پوستهٔ bash نیاز دارد؛ PowerShell و cmd نمی‌توانند اسکریپت راه‌اندازی را اجرا کنند و Python 3 برای روندهای امتیاز توصیه می‌شود. داده‌های دوره در پوشهٔ پروژه روی ماشین خود خواننده می‌مانند و فقط از راه یکپارچه‌سازی‌ای که کاربر فراخوانی می‌کند، مانند یک فراخوان API کانواس، بیرون می‌روند. استنتاج زندهٔ افزونهٔ Chrome به کلید رایگان API خودِ خواننده در Google AI Studio نیاز دارد، هرچند یک حالت شبیه‌سازی آن را بدون کلید نشان می‌دهد. پروژه خود را در نسخهٔ 3.5.1.0 بتا می‌نامد و دربارهٔ تغییرات شکننده میان نسخه‌های کوچک هشدار می‌دهد، و زیر حساب GitHub با نام savvides منتشر شده نه با نام نویسنده‌ای مشخص.
