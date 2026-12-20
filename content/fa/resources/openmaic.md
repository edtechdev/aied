---
title: "OpenMAIC"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "انتشار متن‌باز MAIC: یک کلاس چندعاملی که یک موضوع یا سند را به اسلاید، آزمون، شبیه‌سازی تعاملی و فعالیت پروژه‌محور بدل می‌کند و آن را با معلمان و هم‌کلاسی‌های AI عرضه می‌کند."
url: https://github.com/THU-MAIC/OpenMAIC
author: "Tsinghua University MAIC team"
resource_type: [custom app builder, developer tool, collection of tools, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-09-20"
foundations: [agentic-ai, learning-design]
pedagogy: [project-based-learning, online-teaching-and-learning]
technology: [generative-ai, llm, multimodal, conversational-ai]
assessment: [automated-question-generation]
level: [higher ed, k 12]
audience: [instructors, curriculum designers, instructional designers, learners, educational technology developers]
confidence: high
connected_resources: [deeptutor, lesson-md]
connected_videos: [openmaic-one-click-classroom]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [agentic-ai, generative-ai, llm, open-source, project-based-learning, online-teaching-and-learning, personalized-learning, teacher-role, intelligent-tutoring, simulation]
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."

---


*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**OpenMAIC** انتشار متن‌باز کلاس چندعاملی MAIC است که در [[intelligent-tutoring|مطالعهٔ MAIC]] توصیف شده: موضوعی را توصیف کنید یا مواد خود را پیوست کنید و یک درس کامل تولید می‌شود — اسلاید، آزمون، شبیه‌سازی تعاملی HTML و فعالیت پروژه‌محور — و سپس از راه معلمان و هم‌کلاسی‌های AI عرضه می‌شود که سخن می‌گویند، روی وایت‌برد می‌کشند و در بحث شرکت می‌کنند. این همان کد پشت کلاسی است که می‌توان اجرایش کرد نه فقط دربارهٔ آن خواند.

## با آن چه می‌توان کرد

تولید یک‌کلیکی در چند دقیقه از یک prompt یا سند، صدا یا ویدئوی بارگذاری‌شده یک درس می‌سازد. لایهٔ چندعاملی بحث کلاسی می‌افزاید که یادگیرنده می‌تواند به آن بپیوندد یا به آن فراخوانده شود، مناظرهٔ میزگرد میان شخصیت‌ها با تصویرسازی وایت‌برد، و پرسش‌وپاسخ آزاد که در آن معلم با اسلاید یا نمودار پاسخ می‌دهد. جلسه‌ها دستهٔ اسلاید، آزمون، شبیه‌سازی تعاملی و PBL را پشتیبانی می‌کنند و به‌صورت `.pptx` قابل ویرایش یا `.html` تعاملی صادر می‌شوند. نسخهٔ 1.0.0 (اوت 2026) یک میز کار عاملی افزود: فضایی گفت‌وگومحور که دوره‌های کامل را برنامه‌ریزی و بازنگری می‌کند، جلسه‌های ماندگار با پشتوانهٔ سرور که می‌توانید لغو، از سر بگیرید یا هدایت کنید، و 24 مهارت درونی برای اسلاید، آزمون، تعاملی، تصویر، ویدئو و صدا. بستهٔ `SKILL.md` به یک بستر عاملی امکان می‌دهد از یک برنامهٔ پیام‌رسان کلاس بسازد.

## برای چه کسانی است

استادان و تیم‌های درس که مواد تولیدشده می‌خواهند و هنوز می‌توانند آن را ویرایش کنند، طراحان آموزشی که فعالیت چندعاملی را نمونه‌سازی می‌کنند، و توسعه‌دهندگانی که به کلاسی خودمیزبان نیاز دارند نه محصولی میزبانی‌شده. مدارس می‌توانند آن را روی Vercel یا با Docker مستقر کنند، و پروژه یک نمایش میزبانی‌شده در open.maic.chat عرضه می‌کند.

## نکته‌ها

با مجوز MIT، همراه با راهنمای کاربر انگلیسی و چینی و جامعه‌ای فعال در Discord و Feishu. مدل‌بی‌طرف است: شما دست‌کم یک کلید ارائه‌دهندهٔ LLM عرضه می‌کنید، و اجزای محلی اختیاری (Lemonade برای مدل‌های محلی، FunASR برای تشخیص گفتار) به شما امکان می‌دهند بخش بیشتری از پشته را برون‌خط اجرا کنید — پس «رایگان» نرم‌افزار را توصیف می‌کند، نه صورت‌حساب استنتاج را. مقالهٔ پشت آن در *Journal of Computer Science and Technology* (2026، DOI 10.1007/s11390-025-6000-0) منتشر شد، و مخزن تا سپتامبر 2026 بیش از 38,000 ستاره داشت.
