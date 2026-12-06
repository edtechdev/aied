---
title: "Knowledge Spaces"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "مجموعه‌ای رایگان و با مجوز MIT از ده Claude Code Agent Skill که مواد درسی را به یک گراف دانش نظریهٔ فضاهای دانش، سنجش‌های انطباقی و طرح‌های آموزش شخصی‌سازی‌شده تبدیل می‌کند."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
translation_of: "resources/knowledge-spaces"
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**Knowledge Spaces** مجموعه‌ای از ده Claude Code Agent Skill از مؤسسهٔ علم دادهٔ Vanderbilt است که یک خط تولید کامل نظریهٔ فضاهای دانش را روی مواد خودِ یک درس پیاده می‌کند. یک برنامهٔ درسی، کتاب درسی یا سند استانداردها به آن بدهید و مهارت‌ها واحدهای دانش اتمی را استخراج می‌کنند، روابط پیش‌نیاز را پیشنهاد می‌دهند، حالت‌های دانش ممکن را می‌سازند و سپس از آن ساختار برای سنجش انطباقی و برنامه‌ریزی آموزش استفاده می‌کنند. خروجی یک [[knowledge-graph|گراف دانش]] JSON است.

## با آن چه می‌توان کرد

چهار مرحله مهارت‌ها را سازمان می‌دهد. تحلیل دامنه واحدها را استخراج و اهداف یادگیری را تجزیه می‌کند؛ ساخت ساختار رابطهٔ پیش‌نیاز را می‌سازد و حالت‌های ممکن، حاشیه‌ها و مسیرهای یادگیری را برمی‌شمارد؛ کاربرد شامل سنجش انطباقی با BLIM یا PoLIM، تولید مواد شخصی‌سازی‌شده و برنامه‌ریزی درجا برای سخنرانی است؛ نگهداری ساختار را هنگام تغییر [[curriculum-design|برنامهٔ درسی]] به‌روز می‌کند. یک مهارت اعتبارسنجی پیش از استفاده از ساختار، ویژگی‌های ریاضی و آموزشی آن را بررسی می‌کند. این پروژه خط تولید را در نظریهٔ فضاهای دانش، KST مبتنی بر شایستگی، تحلیل مفهوم صوری و طراحی شواهدمحور لنگر می‌اندازد و کتابشناسی‌ای با بیش از 60 مرجع دارد.

## برای چه کسانی است

مدرسانی که می‌خواهند ساختار پیش‌نیازِ پشت یک درس را ببینند، [[learning-design|طراحان آموزشی]] که مسیرهای [[adaptive-learning|انطباقی]] می‌سازند، و توسعه‌دهندگانی که به مدلی اصولی نیاز دارند نه برچسب‌گذاری موردی. پژوهشگران می‌توانند از خط تولید برای ساختن ساختارها برای مطالعه بهره ببرند، اما باید گراف‌های حاصل را فرضیه بدانند نه مدل‌های اعتبارسنجی‌شدهٔ دامنه.

## نکته‌ها و هشدارها

مخزن مجوز MIT دارد و کلون کردنش آزاد است، اما یک ابزار مستقل نیست: به Claude Code CLI و Python 3.9 یا بالاتر نیاز دارد و استفاده از مهارت‌ها مصرف مدل Anthropic را می‌بلعد، پس نرم‌افزار رایگان است در حالی که استنتاج رایگان نیست. Claude هنگام پیشنهاد پیش‌نیازها نقش متخصص دامنه را بازی می‌کند و مهارت اعتبارسنجی ویژگی‌های ریاضی و آموزشی درونی را بررسی می‌کند، نه درستی آن روابط برای یک برنامهٔ درسی مشخص را؛ مدرس همچنان باید گراف را بازبینی کند. این پروژه جوان است — سه commit، بدون انتشار، و 35 ستاره و 5 fork در بررسی 27 نوامبر 2026 — و یادداشت‌های مشارکت خودش اعتبارسنجی تجربی با دادهٔ واقعی دانشجو و یکپارچگی با LMS را کارهای باقی‌مانده می‌داند.

## مفاهیم مرتبط

[[adaptive-learning]]، [[knowledge-graph]]، [[assessment]]، [[personalized-learning]]، [[learning-analytics]]، [[curriculum-design]]، [[intelligent-tutoring]]
