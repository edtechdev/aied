---
title: "OpenMAIC"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Издање отвореног кода за MAIC: учионица с више агената која тему или документ претвара у слајдове, квизове, интерактивне симулације и активности засноване на пројектима, а изводе је AI наставници и саученици."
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
connected_concepts: [agentic-ai, generative-ai, llm, open-source, project-based-learning, online-teaching-and-learning, personalized-learning, teacher-role, intelligent-tutoring, simulation]
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent

---


*Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник.*

**OpenMAIC** је издање отвореног кода за MAIC учионицу с више агената описану у [[intelligent-tutoring|студији MAIC]]: опишите тему или приложите сопствене материјале и он генерише цео час — слајдове, квизове, интерактивне HTML симулације и активности засноване на пројектима — а затим га изводи уз AI наставнике и AI саученике који говоре, цртају по табли и учествују у дискусији. То је код иза учионице која може да се покрене, а не само да се чита о њој.

## Шта можете да урадите с њим

Генерисање једним кликом прави час за неколико минута из упита или отпремљеног документа, звука или видео-записа. Слој с више агената додаје разговор у учионици коме се ученик може придружити или бити позван, округле столове између персона с илустрацијама на табли и слободна питања и одговоре где наставник одговара слајдовима или дијаграмима. Сесије подржавају низове слајдова, квизове, интерактивне симулације и PBL, а извозе се као `.pptx` који се може уређивати или интерактивни `.html`. Верзија 1.0.0 (август 2026) додала је радну клупу за агенте: радни простор који почиње разговором и планира и преправља целе курсеве, трајне сесије на серверу које можете отказати, наставити или усмерити, и 24 уграђене вештине за слајдове, квизове, интерактивне садржаје, слике, видео и гласове. Пакет `SKILL.md` омогућава да оквир агента прави учионице из апликације за поруке.

## За кога је намењен

За наставнике и курсне тимове који желе генерисане материјале које још могу да уређују, за дизајнере наставе који праве прототипе активности с више агената и за програмере којима је потребна учионица коју могу сами да хостују, а не хостован производ. Школе га могу поставити на Vercel или помоћу Docker-а, а пројекат испоручује хостовану демонстрацију на open.maic.chat.

## Напомене

Под MIT лиценцом, с корисничким упутством на енглеском и кинеском и активном заједницом на Discord-у и Feishu. Неутралан је према моделу: ви обезбеђујете кључ бар једног провајдера LLM-а, а опциони локални делови (Lemonade за локалне моделе, FunASR за препознавање говора) омогућавају да већи део стека ради ван мреже — тако да „бесплатно“ описује софтвер, а не рачун за инференцију. Рад који стоји иза њега објављен је у *Journal of Computer Science and Technology* (2026, DOI 10.1007/s11390-025-6000-0), а репозиторијум је до септембра 2026. имао више од 38,000 звездица.
