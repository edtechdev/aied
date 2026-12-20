---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Открытый кошелёк, SDK и сеть для W3C Verifiable Credentials с CLI и навыком агента для выпуска значков и MCP-коннектор, который позволяет Claude или ChatGPT читать удостоверения учащегося и сохранять итоги сессий обратно как верифицируемые записи."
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
translation_note: "Автоматический перевод данной английской страницы, не проверенный носителем языка."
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

*Автоматический перевод данной английской страницы, не проверенный носителем языка.*

**LearnCard** — открытая попытка Learning Economy Foundation сделать [[learner-identity|запись]] об [[lifelong-learning|обучении через всю жизнь]], которой владеет учащийся, а не учреждение: приложение-кошелёк для веба, iOS и Android плюс SDK и сеть для выпуска W3C Verifiable Credentials, обычно Open Badges 3.0, чтобы значок, полученный в одной системе, можно было проверить в другой, не обращаясь к эмитенту.

## Что с ним можно делать

**Выпустите удостоверение любому, у кого есть адрес электронной почты.** Поток такой: эмитент → удостоверение → держатель → проверяющий. `send()` доставляет на профиль, DID или на e-mail либо телефон через Universal Inbox, которая даёт получателю ссылку на получение; при получении удостоверение хранится зашифрованным под DID, которым управляет держатель. Эмитент может отметить статус удостоверения, но не может заглянуть в копию данных у держателя.

**Дайте ИИ-ассистенту реальную запись учащегося.** MCP-коннектор по адресу `https://mcp.learncard.ai/` позволяет Claude (Pro или выше) или ChatGPT (Plus или выше) с согласия читать удостоверения учащегося, чтобы репетиторство опиралось на то, что человек действительно сделал, — и сохранять итог сессии обратно как верифицируемое удостоверение. Учащийся подтверждает доступ при подключении и может отключиться.

**Стройте с его помощью из агента.** `npx @learncard/cli skill install` записывает навык LearnCard в проект Claude Code, Cursor или Codex, а документация публикует `llms.txt`, `llms-full.txt` и любую страницу как `.md`. CLI возвращает одну строку JSON на команду, отказывается писать без `--write`, а указания агенту однозначны: оставайтесь на `--network staging`, никогда не запрашивайте ввод, никогда не печатайте seed.

**Используйте [[open-source|открытые]] части без размещённых.** Компоненты кошелька, SDK и сети лежат в одном репозитории MIT; родственная платформа LearnCloud — размещённый сервис LER.

## Для кого это

Для сотрудников учебного офиса, проектировщиков программ и команд [[edtech-platform|платформ]], которым нужны переносимые микрокредиты; разработчиков, строящих репетиторов или дашборды на записях учащихся; учащихся, которым нужен один кошелёк для школ, клубов и работодателей.

## Примечания и оговорки

Функции, обращённые к ИИ, опираются на платные тарифы чатов, а коннектор читает кошелёк, только если учащийся это разрешил. Выпуск в рабочем режиме — действие в реальном мире: документация для агентов говорит, что отправку нельзя отозвать, а seed в файле `.env` папки — это вся власть эмитента, так что правило CLI «сначала staging» не церемония. У цифровых значков долгая история низкого охвата, и стандартный формат решает проверяемость, а не то, станет ли кто-то проверять.

Тот же фонд ведёт LearnCloud, ScoutPass (кошелёк World Scouting, который, по его словам, выпустил более 70,000 значков за первую неделю), SuperSkills! вместе с LEGO Foundation, Metaversity, Skills Bridge и Internet of Education.

## Связанные концепции

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
