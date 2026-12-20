---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Портфейл, SDK и мрежа с отворен код за W3C Verifiable Credentials, с CLI и умение за агент за издаване на значки и MCP конектор, който позволява на Claude или ChatGPT да чете удостоверенията на учещ и да запазва обобщения на сесии като проверими записи."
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
translation_note: "Автоматичен машинен превод на тази английска страница, който още не е проверен от носител на езика."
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

*Автоматичен машинен превод на тази английска страница, който още не е проверен от носител на езика.*

**LearnCard** е опитът с отворен код на Learning Economy Foundation за [[learner-identity|доживотен учебен запис]] в подкрепа на [[lifelong-learning|ученето през целия живот]], който учещият държи, а не институцията: приложение портфейл за уеб, iOS и Android плюс SDK и мрежа за издаване на W3C Verifiable Credentials, обикновено Open Badges 3.0, така че значка, получена в една система, може да се провери в друга, без да се вика издателят.

## Какво можете да правите с него

**Издайте удостоверение на всеки с имейл адрес.** Потокът е издател → удостоверение → притежател → проверител. `send()` доставя до профил, DID или имейл или телефон чрез Universal Inbox, който дава на получателя връзка за предявяване; при предявяване удостоверението се съхранява криптирано под DID, който притежателят контролира. Издателят може да отбележи статуса на удостоверение, но не може да влезе в копието на данните на притежателя.

**Дайте на AI асистент действителния запис на учещия.** MCP конекторът на `https://mcp.learncard.ai/` позволява на Claude (Pro или по-висок) или ChatGPT (Plus или по-висок) да чете удостоверенията на учещия със съгласие, така че обучението да надгражда върху това, което човекът очевидно е направил — и да запази обобщение на сесията обратно като проверимо удостоверение. Учещият одобрява достъпа при свързване и може да се изключи.

**Изграждайте с него от агент.** `npx @learncard/cli skill install` записва умение LearnCard в проект на Claude Code, Cursor или Codex, а документацията публикува `llms.txt`, `llms-full.txt` и всяка страница като `.md`. CLI връща един JSON ред на команда, отказва записи без `--write`, а напътствието за агента е недвусмислено: стойте на `--network staging`, никога не питайте, никога не отпечатвайте seed.

**Използвайте [[open-source|частите с отворен код]] без хостваните.** Компонентите портфейл, SDK и мрежа са в едно MIT хранилище; съпътстващата платформа LearnCloud е хоствана LER услуга.

## За кого е предназначен

Регистратори, дизайнери на програми и екипи на [[edtech-platform|платформи]], които искат преносими микрокредити; разработчици, които изграждат обучители или табла върху учебни записи; учещи, които искат един портфейл през училища, клубове и работодатели.

## Бележки и предупреждения

Функциите, обърнати към AI, почиват на платени нива на чата, а конекторът чете портфейл само ако учещият го разреши. Издаването в продукция е действие в реалния свят: документацията за агента казва, че изпращане не може да бъде оттеглено, а seed в `.env` на папка е цялата власт на издателя, така че правилото на CLI за първо staging не е церемония. Дигиталните значки имат дълга история на слабо приемане, а стандартният формат решава проверката, не дали някой проверява.

Същата фондация ръководи LearnCloud, ScoutPass (портфейлът на World Scouting, за който казва, че е издал над 70,000 значки в първата си седмица), SuperSkills! с LEGO Foundation, Metaversity, Skills Bridge и Internet of Education.

## Свързани понятия

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
