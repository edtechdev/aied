---
title: "Knowledge Spaces"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Бесплатан скуп од десет Claude Code Agent Skills под MIT лиценцом који претвара материјале курса у граф знања теорије знанствених простора, адаптивне процене и персонализоване планове наставе."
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
translation_note: "Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник."
---

*Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник.*

**Knowledge Spaces** је скуп од десет Claude Code Agent Skills које је објавио Vanderbilt Data Science Institute и које примењују целовит ток рада теорије знанствених простора (Knowledge Space Theory) на материјале самог курса. Дајте му силабус, уџбеник или документ са стандардима и вештине извлаче атомске јединице знања, предлажу релације предуслова, конструишу могућа стања знања и затим користе ту структуру за адаптивну процену и планирање наставе. Резултат је [[knowledge-graph|граф знања]] у JSON-у.

## Шта можете да радите с њим

Вештине организују четири фазе. Анализа домена извлачи јединице и разлаже циљеве учења; изградња структуре гради релацију предуслова и набраја изводљива стања, рубове и путеве учења; примена покрива адаптивну процену с BLIM-ом или PoLIM-ом, генерисање персонализованих материјала и планирање предавања „тачно на време“; одржавање ажурира структуру када се [[curriculum-design|курикулум]] промени. Вештина валидације проверава математичка и образовна својства пре него што се структура употреби. Пројекат утемељује ток рада у теорији знанствених простора, компетенцијски заснованој KST, формалној анализи појмова и пројектовању вођеном доказима, уз библиографију од више од 60 референци.

## За кога је

Наставнике који желе да виде структуру предуслова иза курса, [[learning-design|дизајнере наставе]] који граде [[adaptive-learning|адаптивне]] путеве и програмере којима је потребан модел заснован на принципима, а не ад хок означавање. Истраживачи могу да користе ток рада за генерисање структура у истраживању, али резултујуће графове треба да третирају као хипотезе, а не као валидиране моделе домена.

## Белешке и ограничења

Репозиторијум је под MIT лиценцом и бесплатан за клонирање, али није самосталан алат: захтева Claude Code CLI и Python 3.9 или новији, а употреба вештина троши коришћење Anthropic модела, па је софтвер бесплатан, а инференција није. Claude делује као стручњак за домен када предлаже предуслове, а вештина валидације проверава унутрашња математичка и образовна својства, не то да ли су те релације тачне за одређени курикулум; наставник ипак мора да прегледа граф. Пројекат је млад — три комита, ниједно издање, 35 звездица и 5 форкова при провери 27. новембра 2026. — а његове властите белешке о доприносу наводе емпиријску валидацију на стварним подацима студената и интеграцију с LMS-ом као посао који тек треба обавити.

## Повезани појмови

[[adaptive-learning|адаптивно учење]], [[knowledge-graph|граф знања]], [[assessment|оцењивање]], [[personalized-learning|персонализовано учење]], [[learning-analytics|аналитика учења]], [[curriculum-design|дизајн курикулума]], [[intelligent-tutoring|интелигентно подучавање]]
