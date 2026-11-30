---
title: "Clarity"
created: "2026-11-30T15:07:54-05:00"
updated: "2026-11-30T15:07:54-05:00"
type: resource
summary: "یک Agent Skill متن‌باز و ویرایشگر مرورگری خصوصی که هجده قاعده برای نوشتار روشن‌تر را به حالت‌های پیش‌نویس، بازنویسی و بازبینی برای نثر بدل می‌کند."
url: https://clarity.addy.ie/
source_code: https://github.com/addyosmani/clarity
author: "Addy Osmani"
author_url: https://addyosmani.com/
resource_type: [agent skill, application]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, critical-thinking]
technology: [generative-ai, prompt-engineering, open-source]
assessment: [feedback]
discipline: [writing education]
audience: [instructors, learners, researchers, instructional designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [education-agent-skills, id-toolbox]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, generative-ai, prompt-engineering, feedback, assessment, writing-education]
translation_of: "resources/clarity"
source_updated: "2026-09-24T05:29:55-04:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**Clarity** یک Agent Skill را با یک ویرایشگر مرورگری جفت می‌کند و هر دو حول هجده قاعده برای نوشتاری ساخته شده‌اند که «خوانندهٔ خود را به دست می‌آورد». این مهارت با `npx skills add addyosmani/clarity` در عامل‌های کدنویسی مانند Claude Code و Codex نصب می‌شود و سپس در سه حالت کار می‌کند: حالت بازبینی پیش‌نویس را نقد می‌کند و فایل را دست‌نخورده می‌گذارد، حالت بازنویسی پیش‌نویس را در جا ویرایش می‌کند، و حالت مصاحبه نخست از نویسنده پرسش می‌پرسد و از پاسخ‌ها هم‌نویسندگی می‌کند. [[feedback|بازخوردی]] که نویسنده می‌گیرد پیش از سبک به محتوا نشانه رفته است. قواعد می‌پرسند قطعه برای چه کسی است و او چه چیزی از پیش می‌داند، بر ادعاها به‌جای موضوع‌ها و بر مشخص‌ها به‌جای انتزاع‌ها می‌فشارند، و پرکردن را مسئلهٔ ندانستن هدف قطعه می‌دانند نه مسئلهٔ واژگان.

ویرایشگر مرورگری به‌صورت محلی در صفحه اجرا می‌شود و پیش‌نویس را بارگذاری نمی‌کند. نشانه‌های نثر ماشین‌نوشته، خوانایی و شکاف‌های محتوایی را گزارش می‌کند، که آن را برای بازبینی متنی که [[generative-ai|AI مولد]] تولید کرده پیش از رسیدن به خواننده سودمند می‌سازد. پروژه صریح است که هدف نوشتاری است که به‌طور بازشناختنی از آنِ خود نویسنده بماند، نه نثری که برای گذر از [[ai-detection|تشخیص AI]] مهندسی شده باشد؛ تمایزی که مدرسان هنگام گذاشتن سیاستی دربارهٔ [[writing-education|نوشتن]] با کمک AI آن را بازمی‌شناسند.

## آنچه پیش از پذیرش آن باید دانست

مخزن یک پروتکل ارزیابی، نمونه‌های پیش و پس در `samples/` و فایل‌های مرجع پشت مهارت را منتشر می‌کند، پس بازبین می‌تواند رفتار قواعد را بازرسی کند نه اینکه ادعایی را بر اعتماد بپذیرد؛ صفحهٔ این‌جا هیچ نتیجهٔ سنجیده‌ای را بازگو نمی‌کند. نویسنده Addy Osmani است، مجوز MIT است، و کار مستقل است نه محصول یک نهاد. جوان و فعال است: ساخته‌شده در اوت 2026، 54 commit، سه انتشار که آخرینشان نسخهٔ 0.2.1 در همان سپتامبر بود، و حدود 250 ستاره در بررسی سپتامبر 2026. سه مشارکت‌کننده تغییراتی را وارد کرده‌اند. دستورهای مهارت در عاملی بار می‌شوند که خواننده پیش‌تر اجرا می‌کند، پس هشدارهای معمول [[prompt-engineering|مهندسی prompt]] اعمال می‌شود: کیفیت نقد به پیش‌نویسی بستگی دارد که به آن سپرده می‌شود.
