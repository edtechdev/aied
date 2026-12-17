---
title: "LiaScript"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "یک گویش باز Markdown که یک فایل متن ساده را به درسی تعاملی در مرورگر تبدیل می‌کند، با آزمون و کد قابل اجرا، به‌همراه دستیار چندعاملی برای ساختن درس با آن."
url: https://liascript.github.io/
source_code: https://github.com/LiaScript/LiaScript
author: "André Dietrich and contributors"
resource_type: [open format or specification, developer tool, collection of tools]
access: [free]
license: "BSD-3-Clause"
last_verified: "2026-09-24"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source]
audience: [instructors, learners, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [lesson-md]
connected_videos: [liascript-hello]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, open-source, online-teaching-and-learning, active-learning, cs-education, edtech-platform]
translation_of: "resources/liascript"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."

---


*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**LiaScript** یک گویش گستردهٔ Markdown به‌همراه مفسری برای آن است. یک فایل متن ساده به درسی تعاملی تبدیل می‌شود: همان سند می‌تواند به‌صورت روایت خوانده شود، به‌صورت اسلاید پخش شود، یا به‌صورت درس کار شود، همه در مرورگر. برای نوشتن یا خواندن هیچ چیز نصب نمی‌خواهد.

## با آن چه می‌توان کرد

آزمون‌ها در قالب‌هایی می‌آیند که معلم انتظار دارد، از جمله چندگزینه‌ای، پرسش ماتریسی، ورودی متن، فهرست کشویی و متن با جای خالی، که مستقیماً در Markdown نوشته می‌شوند. بلوک‌های کد را می‌توان برای آموزش [[cs-education|برنامه‌نویسی]] قابل ویرایش و اجرا کرد، و یک سامانهٔ ماکرو کتابخانه‌های JavaScript را به بلوک‌های قابل استفادهٔ دوباره می‌پیچد تا نمودارهای تعاملی به کدِ هر نویسنده نیازی نداشته باشند. درس هر جا که نویسنده پیش‌تر متنش را نگه می‌دارد میزبانی می‌شود، بدون سرویسی که به آن قفل شوید، و همه‌چیز سمت کاربر اجرا می‌شود، پس درس بارگذاری‌شده آفلاین کار می‌کند. LiaScript Exporter یک درس را به‌صورت SCORM برای Moodle، ILIAS و دیگر [[edtech-platform|سامانه‌های مدیریت یادگیری]] بسته‌بندی می‌کند.

## عامل آموزشی برای ساختن درس

این پروژه همچنین یک **[عامل آموزشی](https://github.com/LiaScript/teaching-agent)** برای تألیف درس‌های LiaScript منتشر می‌کند که زیر مجوز Boost Software License 1.0 است. چهار عامل برای آموزش، طراحی دیداری، بازبینی یادگیرنده و انتشار حول یک فایل پروژهٔ واحد کار می‌کنند که وضعیت درس را نگه می‌دارد، با گردش‌کاری تعریف‌محور: اهداف، مخاطب و روش‌شناسی پیش از نوشتن هر ماده‌ای تثبیت می‌شوند و دروازه‌های اعتبارسنجی پس از آن می‌آیند. یک پیش‌نویس را می‌توان از دید یک شخصیت یادگیرندهٔ نام‌دار بازبینی کرد تا [[cognitive-load-theory|بار شناختی]] و دانش پیشین مفروض بررسی شود. این عامل مستقل از ویرایشگر است و از یک مشخصه پیکربندی‌هایی برای Claude Code، Copilot، Codex، Cursor یا یک چت وب تولید می‌کند، و مخزن خودش نیز نمونه‌ای کارشده است: دربردارندهٔ یک درس شش‌واحدی دربارهٔ دستورالعمل NIS2 اتحادیهٔ اروپا و سندی که توصیف می‌کند چگونه تولید شده است.

## نکته‌ها و هشدارها

LiaScript رایگان است، بدون لایهٔ پولی و بدون نیاز به حساب کاربری، و به‌صورت باز زیر BSD-3-Clause توسعه می‌یابد، پس نهادها می‌توانند خودشان میزبانی و تغییرش دهند. ویژگی Live Classroom پیش از تکیه بر آن در مقیاس بزرگ ارزش یک نگاه را دارد، چون همگام‌سازی زمان‌واقعی از یک سرویس مشترک استفاده می‌کند نه رندر کردن کاملاً محلی. عامل آموزشی جوان است و پذیرش کمی دارد، پس آن را نمونهٔ کاری بدانید نه محصولی پشتیبانی‌شده.
