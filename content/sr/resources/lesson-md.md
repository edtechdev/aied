---
title: "LESSON.md"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Отворен формат обичног текста за блоковске eLearning лекције, уз агентску вештину која у том формату пише лекције, процене и целе пакете курсева."
url: https://lesson.md/
author: "Dan Bashaw (LXD Integral)"
author_url: https://lxdintegral.com/
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source, multimodal]
resource_type: [open format or specification, agent skill]
access: [free]
last_verified: "2026-09-20"
level: [higher ed]
audience: [instructional designers, curriculum designers, software developers, educational technology developers]
confidence: high
connected_resources: [id-toolbox, liascript]
connected_concepts: [learning-design, open-source, online-teaching-and-learning, multimodal, educational-technology-developers, assessment, edtech-platform]
translation_of: "resources/lesson-md"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
---

*Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник.*

**LESSON.md** је отворен формат за блоковски eLearning садржај: Markdown датотека с YAML уводним блоком и `:::` директивама за текст, слике и провере знања, коју човек може да чита, а било који алат да је парсира. Постоји зато што је садржај курса обично закључан у једном алату за ауторство и зато што [[llm|велики језички модели]] могу да помогну само с лекцијама које заиста могу да прочитају.

## Шта можете да радите с њим
Напишите лекцију у било ком текстуалном уређивачу и увезите је у било који алат који подржава формат, без копирања и преформатирања. Интерактивни делови — питања са вишеструким избором с ограничењима покушаја и повратном информацијом на нивоу одговора — изражавају се као једноставна својства, а не као графички интерфејс. Пратећа датотека `ASSESSMENT.md` у корену пакета постаје бодована [[assessment|процена]] курса. Пројекат испоручује и вештину `lesson-md` која учи Claude, Codex или другог [[agentic-ai|агента]] формату, па опис курса обичним језиком враћа лекције, процене и цео пакет.

## За кога је
Дизајнере наставе и творце курсева који желе да њихов садржај преживи промену алата, добављаче eLearning решења којима је потребан формат за увоз и извоз који њихови корисници већ разумеју и свакога ко гради писање уз помоћ AI на читљивом формату. Међу сарадницима је Dan Bashaw из LXD Integral-а, а формат има јавни дневник измена до верзије 1.8.
