---
title: "Skills for Real Engineers"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "مجموعهٔ متن‌باز Matt Pocock از مهارت‌های عامل کوچک و ترکیب‌پذیر، شامل مهارتی برای آموزش در چند نشست، مهارتی برای پرسشگری بی‌امان، و راهنمایی برای نوشتن اسنادی که یک عامل بتواند دنبال کند."
url: https://github.com/mattpocock/skills
source_code: https://github.com/mattpocock/skills
author: "Matt Pocock"
author_url: https://github.com/mattpocock
resource_type: [agent skill, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, human-ai-collaboration, teacher-ai-competency]
pedagogy: [self-directed-learning, metacognition, socratic-method]
technology: [generative-ai, prompt-engineering, pedagogical-agent]
audience: [instructors, learners, software developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [clarity, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [socratic-method, self-directed-learning, metacognition, prompt-engineering, generative-ai, pedagogical-agent, ai-literacy, human-ai-collaboration, open-source, teacher-ai-competency]
translation_of: "resources/matt-pocock-skills"
source_updated: "2026-11-12T16:55:00-05:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**Skills for Real Engineers** فهرست منتشرشدهٔ مهارت‌های عامل Matt Pocock است: فایل‌های دستور کوچک و ترکیب‌پذیر که در Claude Code، Codex یا عامل دیگری نصب می‌شوند و برای اقتباس نوشته شده‌اند نه پذیرش یکجا. بیشتر مجموعه به کار نرم‌افزاری خدمت می‌کند، اما چند مهارت ابزار آموزشی‌اند که برای تدریس و پرسشگری ساخته شده‌اند نه برای کد.

روشن‌ترین نمونه `teach` است که در چند نشست اجرا می‌شود و پوشهٔ کاری را فضای کاری حالتمند آموزشی می‌گیرد، پس پیشرفت یادگیرنده و پرسش‌های بازش میان گفت‌وگوها می‌مانند نه اینکه هر بار از نو آغاز شوند. `grill-me` و اصل زیرینش `grilling` کاربر را دربارهٔ یک برنامه بی‌امان بازپرسی می‌کنند تا هر شاخه حل شود، که [[socratic-method|پرسشگری سقراطی]] به‌صورت رویه‌ای قابل استفادهٔ دوباره است نه حال‌وهوایی گفت‌وگویی. `wait-what` همان لحظه‌ای که پیامی نمی‌نشیند پاسخ می‌دهد و آن را با زبان ساده و زمینهٔ گمشده بازمی‌گوید، حرکتی که هر مدرسی از دیدن توضیحی که بار اول نگرفت می‌شناسد. `writing-for-agents` می‌گوید چگونه اسنادی بنویسیم که یک [[prompt-engineering|عامل]] بتواند دنبالشان کند، که امروز شکل عملی نوشتن دستور برای مواد درسی [[pedagogical-agent|AI]] است. `to-questionnaire` یک تصمیم را به پرسش‌نامه‌ای برای هر کسی که می‌تواند پاسخش را بدهد تبدیل می‌کند، `handoff` یک گفت‌وگو را به سندی فشرده می‌کند که عامل دیگری می‌تواند از آن ادامه دهد، و `wizard` گردشی تعاملی برای گام‌هایی می‌سازد که فقط یک انسان می‌تواند انجام دهد. اگر فقط حلقهٔ آموزش خصوصی را می‌خواهید و نه فهرستی برای اقتباس، Jane Street یک [مهارت `socratic-tutor` تک‌منظوره](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) منتشر می‌کند که تشخیص اجرا می‌کند، هر زیرمهارت را در سطوح 0-5 نگاشت می‌کند، مرور فاصله‌دار را زمان‌بندی می‌کند و با یک سنجش پایان می‌یابد، بدون چارچوب‌بندی مهندسی و با محافظی در برابر آزمون گرفتن از یادگیرنده‌ای که فقط پاسخ سریع می‌خواست.

## آنچه پیش از پذیرش باید دانست

همه‌چیز زیر MIT [[open-source|متن‌باز]] است و آزادانه می‌توان آن را نقطهٔ آغاز [[ai-literacy|سواد AI]] یا [[self-directed-learning|مطالعهٔ خودگردان]] محلی گرفت. پذیرش آن گسترده و به‌سرعت در حال حرکت است: حدود 270,000 ستاره و 23,000 fork در بررسی سپتامبر 2026، با آخرین commit در 18 سپتامبر 2026. هشدار دربارهٔ دامنه است. مهارت‌ها زمینهٔ کاری یک [[human-ai-collaboration|مهندس]] را مفروض می‌گیرند، در سبدهای مهندسی، بهره‌وری، منسوخ و در دست انجام سازمان یافته‌اند، پس برخی مدخل‌ها صریحاً ناتمام یا بازنشسته‌اند، و README هم‌زمان فرم ثبت‌نام خبرنامه است. مهارت‌های تدریس و پرسشگری را بخش قابل انتقال بدانید و انتظار داشته باشید هر یک را پیش از گذاشتن جلوی دانشجویان بازنویسی کنید.
