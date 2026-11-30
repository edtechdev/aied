---
title: "Building Intelligent Textbooks"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "راهنمای متن‌باز Dan McCreary برای ساختن کتاب‌های درسی هوشمند: کتاب‌های درسی برخط با جست‌وجو، ناوبری، واژه‌نامه، آزمون، گراف مفهومی و شبیه‌سازی‌های جاسازی‌شده، ساخته‌شده با MkDocs Material و AI مولد، همراه با کتابخانه‌ای از MicroSimهای تعاملی تولیدشده با AI."
url: https://dmccreary.github.io/intelligent-textbooks/
source_code: https://github.com/dmccreary/intelligent-textbooks
author: "Dan McCreary"
resource_type: [ebook or guide, collection of activities]
access: [free]
license: "MIT (site content); CC BY-SA for MicroSims"
last_verified: "2026-10-10"
foundations: [curriculum-design, learning-design, design-thinking, misconceptions]
pedagogy: [active-learning, constructivist, self-directed-learning]
technology: [generative-ai, simulation, knowledge-graph, open-source, vibe-coding]
ethics: [accessibility]
assessment: [formative-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
connected_resources: [pedagogical-promptbook, id-toolbox, claw-ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [curriculum-design, learning-design, pedagogical-patterns, generative-ai, simulation, knowledge-graph, vibe-coding, open-source, design-thinking, educational-development]
translation_of: "resources/intelligent-textbooks"
source_updated: "2026-10-10T11:10:00-04:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

سایت **Intelligent Textbooks** راهنمای گام‌به‌گام Dan McCreary برای ساختن *کتاب‌های درسی هوشمند* است — کتاب‌های درسی برخطی که از PDFهای ایستا فراتر می‌روند و جست‌وجو، ناوبری سایت، واژه‌نامهٔ اصطلاحات، فهرست مطالب، مدیریت آزمون، فرمول‌های رندرشده، پیش‌نمایش‌های شبکه‌های اجتماعی، بررسی پیوندها و یک **گراف مفهومی** آسان برای تجسم اضافه می‌کنند که همهٔ مفاهیم یک درس و وابستگی‌هایشان را نشان می‌دهد. راهنما استدلال می‌کند که بسیاری از درس‌های امروزی می‌توانند از کتاب‌های درسی برخط باکیفیت با این ویژگی‌ها بهره ببرند و نشان می‌دهد چگونه آن‌ها را با سامانهٔ ساخت [MkDocs](http://mkdocs.com/) همراه با قالب Material و AI مولد برای تولید و نگهداری محتوا بسازیم.

حرکت تعیین‌کننده این است که کتاب درسی *در Markdown نوشته و با AI تولید می‌شود*، مصداقی عینی از الگوی [[vibe-coding|تألیف به‌کمک AI]] که بر [[curriculum-design|محتوای درس]] اعمال می‌شود: به‌جای نگهداری دستی یک سایت بزرگ، درس را توصیف می‌کنید و می‌گذارید AI مولد صفحه‌ها را تولید و نگهداری کند، در حالی که زنجیرهٔ ابزار ناوبری، جست‌وجو و گراف مفهومی را بر عهده دارد. کتابخانهٔ همراه [Claude Code Skills](https://dmccreary.github.io/ibook-skills/) ادعا می‌کند بیش از 90% کارهای لازم برای ساخت یک کتاب درسی سطح 2 از یک توصیف درس را خودکار می‌کند.

## منبعی فرعی: MicroSims

همراه طبیعی این راهنما کتابخانهٔ **MicroSims** مک‌کریری در <https://dmccreary.github.io/microsims/> است (منبع: [github.com/dmccreary/microsims](https://github.com/dmccreary/microsims)) که شبیه‌سازی‌های تعاملی‌ای را تأمین می‌کند که یک کتاب درسی هوشمند در خود جاسازی می‌کند. *MicroSim* (ریز-شبیه‌سازی) شبیه‌سازی تعاملی ساده‌ای است که با AI تولید می‌شود تا به معلمان در توضیح یک مفهوم کمک کند و می‌تواند در یک کتاب درسی هوشمند یا هر سایتی که `iframe` را می‌پذیرد جاسازی شود. MicroSimها به سه دلیل متمایزند: **تولید به‌کمک AI** (الگوهای طراحی استانداردشده یک توصیف زبانی از شبیه‌سازی را به دارایی قابل اشتراک تبدیل می‌کنند)، **جاسازی جهانی** (یک عنصر واحد HTML به‌نام `iframe` یکی از آن‌ها را در هر صفحه‌ای می‌نشاند)، و **کد شفاف و قابل تغییر** (بدون جعبهٔ سیاه — یک کلیک شبیه‌سازی را در ویرایشگر وب باز می‌کند و مجوز Creative Commons به بیشتر معلمان اجازه می‌دهد بدون هزینهٔ مجوز از آن‌ها استفاده کنند). این اصطلاح را Valerie Lockhart در 2023 پس از آن ساخت که دید معلمان و دانشجویان می‌توانند با کتابخانهٔ JavaScript به‌نام p5.js با آموزش کم یا هیچ، شبیه‌سازی بسازند.

این پروژه همچنین یک JSON Schema برای فرادادهٔ MicroSim منتشر می‌کند تا ابزارهای AI بتوانند توصیف‌گرهای قابل جست‌وجو تولید کنند، و یک فهرست وجهی MicroSim در نقشهٔ راه آن قرار دارد. مقالهٔ پژوهشی‌ای که این چارچوب را توصیف می‌کند — *MicroSims: A Framework for AI-Generated, Scalable Educational Simulations with Universal Embedding and Adaptive Learning Support* — در arXiv است ([2511.19864](https://arxiv.org/abs/2511.19864)). شبیه‌سازی‌های نمونه شامل Bouncing Ball، Projectile Motion، String Harmonics، Conway's Game of Life، Euler's Formula و یک نمودار بازده بازار سهام است که هر یک به‌صورت زنده روی سایت اجرا می‌شوند.

## برای چه کسانی است

مدرسان و طراحان آموزشی که می‌خواهند کتاب درسی یک درس را بسازند یا نگهداری کنند، به‌ویژه در آموزش عالی و آموزش حرفه‌ای، به‌همراه توسعه‌دهندگان هیئت علمی و هر کسی که با AI مولد محتوای آموزشی می‌نویسد. برای آموزشگرانی مناسب است که با گردش‌کار Markdown-and-Git راحت‌اند (یا آماده‌اند آن را بیاموزند) و می‌خواهند AI لوله‌کشی سایت — جست‌وجو، ناوبری، گراف مفهومی — را بر عهده بگیرد تا آن‌ها بر آموزش تمرکز کنند.

## نکته‌ها و هشدارها

این یک راهنمای کارورز و یک زنجیرهٔ ابزار است، نه پژوهشی داوری‌شده — یک گردش‌کار و منطق آموزشی خودش را عرضه می‌کند («کتاب‌های درسی هوشمند دانشجویان را در جست‌وجوی دانش از میان مفاهیم راه می‌برند») و نه شواهدی از نتایج یادگیری. مقالهٔ پژوهشی MicroSims نزدیک‌ترین چیز به پشتوانهٔ تجربی است و آن هم خودمنتشرشده در arXiv است. هر دو پروژه متن‌بازند (مخزن intelligent-textbooks مجوز MIT و 38 ستاره گزارش می‌کند؛ MicroSims مجوز Creative Commons و 13 ستاره) و فعالانه نگهداری می‌شوند. گراف‌های مفهومی و ساختار واژه‌نامه‌محور برای یافت‌پذیری واقعاً سودمندند، اما راهنما گردش‌کاری نسبتاً فنی برای تألیف مفروض می‌گیرد — MkDocs، Git و ابزارهای AI مولد — که می‌تواند برای برخی اعضای هیئت علمی مانع باشد. در زمان درون‌ریزی، فهرست MicroSimها هنوز فقط در نقشهٔ راه است، پس یافتن یک شبیه‌سازی مشخص موجود به جست‌وجو و ناوبری خود سایت وابسته است.
