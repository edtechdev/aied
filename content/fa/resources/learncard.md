---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "یک کیف پول، SDK و شبکهٔ متن‌باز برای W3C Verifiable Credentials، با یک CLI و مهارت عامل برای صدور نشان و یک کانکتور MCP که به Claude یا ChatGPT اجازه می‌دهد اعتبارنامه‌های یک یادگیرنده را بخوانند و خلاصهٔ جلسه را به‌عنوان پرونده‌های قابل راستی‌آزمایی ذخیره کنند."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**LearnCard** تلاش متن‌باز بنیاد Learning Economy برای یک [[learner-identity|پروندهٔ یادگیری مادام‌العمر]] (با پشتیبانی از [[lifelong-learning|یادگیری مادام‌العمر]]) است که خود یادگیرنده نگه دارد نه مؤسسه: یک برنامهٔ کیف پول روی وب، iOS و Android به‌همراه یک SDK و شبکه برای صدور W3C Verifiable Credentials، معمولاً Open Badges 3.0، تا نشانی که در یک سامانه دریافت شده در سامانهٔ دیگر بدون تماس با صادرکننده قابل راستی‌آزمایی باشد.

## با آن چه می‌توان کرد

**برای هر کسی که نشانی ایمیل دارد یک اعتبارنامه صادر کنید.** جریان چنین است: صادرکننده → اعتبارنامه → دارنده → راستی‌آزما. `send()` به یک پروفایل، یک DID، یا یک ایمیل یا تلفن از طریق یک Universal Inbox تحویل می‌دهد که به گیرنده پیوند مطالبه می‌دهد؛ با مطالبه، اعتبارنامه به‌صورت رمزنگاری‌شده زیر یک DID که دارنده کنترلش می‌کند ذخیره می‌شود. صادرکننده می‌تواند وضعیت یک اعتبارنامه را علامت بزند اما نمی‌تواند به نسخهٔ دارنده از داده دست یابد.

**به یک دستیار AI پروندهٔ واقعی یادگیرنده را بدهید.** کانکتور MCP در `https://mcp.learncard.ai/` به Claude (Pro یا بالاتر) یا ChatGPT (Plus یا بالاتر) اجازه می‌دهد با رضایت، اعتبارنامه‌های یک یادگیرنده را بخوانند، تا مربی‌گری بر آنچه فرد آشکارا انجام داده بنا شود — و خلاصهٔ یک جلسه را به‌عنوان یک اعتبارنامهٔ قابل راستی‌آزمایی ذخیره کند. یادگیرنده در زمان اتصال دسترسی را تأیید می‌کند و می‌تواند قطع کند.

**با آن از یک عامل بسازید.** `npx @learncard/cli skill install` یک مهارت LearnCard را در پروژه‌ای Claude Code، Cursor یا Codex می‌نویسد، و مستندات `llms.txt`، `llms-full.txt` و هر صفحه‌ای را به‌صورت `.md` منتشر می‌کند. CLI برای هر فرمان یک خط JSON برمی‌گرداند، نوشتن بدون `--write` را رد می‌کند، و راهنمای عامل صریح است: روی `--network staging` بمانید، هرگز از کاربر نپرسید، هرگز seed را چاپ نکنید.

**از بخش‌های [[open-source|متن‌باز]] بدون بخش‌های میزبانی‌شده استفاده کنید.** اجزای کیف پول، SDK و شبکه در یک مخزن MIT هستند؛ سکوی خواهر، LearnCloud، یک سرویس LER میزبانی‌شده است.

## برای چه کسانی است

ثبت‌نام‌کنندگان، طراحان برنامه و تیم‌های [[edtech-platform|سکو]] که میکرواعتبارنامه‌های قابل حمل می‌خواهند؛ توسعه‌دهندگانی که مربی یا داشبورد بر پرونده‌های یادگیرنده می‌سازند؛ یادگیرندگانی که یک کیف پول در مدرسه‌ها، باشگاه‌ها و کارفرمایان می‌خواهند.

## نکته‌ها و هشدارها

ویژگی‌های رو به AI بر سطوح پرداختی گفت‌وگو تکیه دارند، و کانکتور کیف پول را فقط اگر یادگیرنده اجازه دهد می‌خواند. صدور در محیط عملیاتی یک کنش در جهان واقعی است: مستندات عامل می‌گویند ارسال قابل بازخوانی نیست، و seed در `.env` یک پوشه تمام اقتدار صادرکننده است، پس قاعدهٔ staging-first در CLI تشریفات نیست. نشان‌های دیجیتال سابقهٔ طولانی پذیرش کم دارند، و یک قالب استاندارد راستی‌آزمایی را حل می‌کند، نه اینکه کسی راستی‌آزمایی کند.

همین بنیاد LearnCloud، ScoutPass (کیف پول World Scouting که می‌گوید در هفتهٔ نخست بیش از 70,000 نشان صادر کرد)، SuperSkills! با بنیاد LEGO، Metaversity، Skills Bridge و Internet of Education را اداره می‌کند.

## مفاهیم مرتبط

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
