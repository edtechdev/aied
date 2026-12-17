---
title: "Claw-ED"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "دستیار تدریس AI محلی‌محور که برنامهٔ درسی خودتان را با مدلی که خودتان برمی‌گزینید به پیش‌نویس‌های درس قابل‌ویرایش، مواد دانشجو و اسلاید بدل می‌کند."
url: https://sirhanmacx.github.io/Claw-ED
source_code: https://github.com/SirhanMacx/Claw-ED
author: "SirhanMacx (MacxLabs)"
author_url: https://macxlabs.app/
resource_type: [custom app builder, developer tool, application, collection of tools]
access: [free]
license: "MIT (original code; third-party components keep their own terms)"
last_verified: "2026-09-23"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source]
audience: [instructors]
level: [k 12]
confidence: high
connected_resources: [education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, online-teaching-and-learning, open-source, teacher-ai-competency]
translation_of: "resources/claw-ed"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**Claw-ED** یک دستیار تدریس محلی‌محور است که از مواد برنامهٔ درسی خودتان درس پیش‌نویس می‌کند. معلم منابع خود را وارد می‌کند، درسی می‌خواهد و پیش‌نویس‌های قابل‌ویرایش به‌همراه مواد رو به دانشجو و اسلایدها می‌گیرد، که با هر مدلی که معلم برگزیند تولید می‌شود نه با یک فروشندهٔ ثابت.

## با آن چه می‌توان کرد

گردش کار از ورود داده تا پیش‌نویس، بازبینی و خروجی می‌رود، و پیش‌نویس‌ها نقطهٔ شروع برای ویرایش معلم تلقی می‌شوند نه جزوه‌های تمام‌شده. کارهای درس در صف قرار می‌گیرند و بازیابی‌پذیرند، پس تولید طولانی‌ای که شکست بخورد را می‌توان ادامه داد نه از نو آغاز، و مصنوعات تولیدشده بارگیری‌شدنی‌اند. همچنین ابزارهایش را از راه یک سرور MCP در اختیار یک [[agentic-ai|عامل]] می‌گذارد و می‌تواند به Google Drive وصل شود، پس یک مدرسه می‌تواند آن را به ذخیره‌سازی و زمان‌بندی موجود خود سیم‌کشی کند.

پروژه آگاهانه مدل‌نابسته است. مدل‌های محلی Ollama، مسیرهای کم‌هزینهٔ OpenRouter و گزینه‌های میزبانی‌شده را کنار هم مستند می‌کند، و راهنمای مدل آن تاریخ‌دار است، که روشن می‌کند توصیه‌ها نقطه‌های شروع مبتنی بر فهرست‌اند نه داوری‌های کیفیت امتیازداده‌شده توسط معلمان.

## نکته‌ها و هشدارها

نرم‌افزار رایگان و [[open-source|متن‌باز]] است و کد اصلی آن زیر مجوز MIT است، هرچند اجزای ثالث شرایط خودشان را نگه می‌دارند، و اجرای آن یعنی پرداخت برای استنتاج مدل خودتان اگر از مدل میزبانی‌شده استفاده کنید. پروژه خود را بتای بازبینی‌شده توسط معلم می‌نامد و در README صریح می‌گوید که گذر از CI آن کیفیت تدریس را در مدل‌های زنده ثابت نمی‌کند، که همان شیوهٔ درست خواندن یک مجموعهٔ آزمون سبز در این حوزه است: نرم‌افزار را راستی‌آزمایی می‌کند، نه [[pedagogy|پداگوژی]] را. توسط MacxLabs نگهداری می‌شود و درس‌های نمونهٔ بازبینی‌شده توسط معلم را به‌عنوان مشارکت می‌پذیرد.
