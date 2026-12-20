---
title: "LearnCard"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Відкритий гаманець, SDK і мережа для W3C Verifiable Credentials, з CLI та навичкою для агентів, щоб видавати значки, і MCP-конектор, який дає Claude чи ChatGPT змогу читати облікові дані учня й зберігати підсумки сесій назад як верифіковані записи."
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
translation_note: "Автоматичний переклад цієї англійської сторінки, не перевірений носієм мови."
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

*Автоматичний переклад цієї англійської сторінки, не перевірений носієм мови.*

**LearnCard** — це відкрита спроба Learning Economy Foundation створити [[learner-identity|запис учня]], який підтримує [[lifelong-learning|навчання впродовж життя]] і який тримає сам учень, а не заклад: застосунок-гаманець у вебі, на iOS та Android, а також SDK і мережа для видачі W3C Verifiable Credentials, зазвичай Open Badges 3.0, тож значок, отриманий в одній системі, можна перевірити в іншій, не звертаючись до видавця.

## Що з цим можна робити

**Видавайте облікові дані будь-кому з електронною адресою.** Потік такий: видавець → облікові дані → власник → верифікатор. `send()` доставляє на профіль, DID або на електронну пошту чи телефон через Universal Inbox, що дає одержувачу посилання на отримання; після отримання облікові дані зберігаються зашифрованими під DID, який контролює власник. Видавець може позначити статус облікових даних, але не має доступу до копії даних у власника.

**Дайте ШІ-асистенту справжній запис учня.** MCP-конектор за адресою `https://mcp.learncard.ai/` дозволяє Claude (Pro або вище) чи ChatGPT (Plus або вище) читати облікові дані учня за згодою, тож репетиторство може спиратися на те, що людина доведено зробила, — і зберегти підсумок сесії назад як верифіковані облікові дані. Учень схвалює доступ під час підключення і може від’єднатися.

**Будуйте з ним від агента.** `npx @learncard/cli skill install` записує навичку LearnCard у проєкт Claude Code, Cursor чи Codex, а документація публікує `llms.txt`, `llms-full.txt` і будь-яку сторінку як `.md`. CLI повертає один рядок JSON на команду, відмовляється писати без `--write`, а настанова для агента однозначна: лишайтеся на `--network staging`, ніколи не запитуйте підтверджень, ніколи не друкуйте seed.

**Використовуйте [[open-source|відкриті]] частини без розміщених.** Гаманець, SDK і компоненти мережі — в одному репозиторії MIT; сусідня платформа LearnCloud — це розміщений сервіс LER.

## Для кого це

Для реєстраторів, проєктувальників програм і команд [[edtech-platform|платформ]], які хочуть переносні мікросертифікати; розробників, що будують репетиторів чи панелі на записах учнів; учнів, які хочуть один гаманець для шкіл, гуртків і роботодавців.

## Зауваження та обмеження

Функції, орієнтовані на ШІ, спираються на платні тарифи чатів, і конектор читає гаманець, лише якщо учень це дозволив. Видача в продакшені — це реальна дія: документація для агентів каже, що надсилання не можна відкликати, а seed у `.env` теки — це вся влада видавця, тож правило CLI «спершу staging» не є церемонією. Цифрові значки мають довгу історію низького впровадження, а стандартний формат вирішує перевірку, а не те, чи хтось перевіряє.

Та сама фундація веде LearnCloud, ScoutPass (гаманець World Scouting, який, за її словами, видав понад 70,000 значків за перший тиждень), SuperSkills! з LEGO Foundation, Metaversity, Skills Bridge та Internet of Education.

## Пов’язані поняття

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
