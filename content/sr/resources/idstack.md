---
title: "idstack"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Отворени скуп од једанаест Claude Code вештина које прегледају курс према доказној основи инструкционог дизајна, означавајући сваку препоруку нивоом доказа."
url: https://idstack.org/
source_code: https://github.com/savvides/idstack
author: "savvides"
resource_type: [agent skill, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking, ai-literacy]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source, generative-ai, prompt-engineering]
ethics: [accessibility, universal-design-for-learning, bias-mitigation]
assessment: [assessment, formative-assessment, feedback]
audience: [instructional designers, instructors, curriculum designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, design-thinking, online-teaching-and-learning, accessibility, universal-design-for-learning, assessment, generative-ai, open-source]
translation_of: "resources/idstack"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник."
---

*Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник.*

**idstack** је отворени скуп од једанаест вештина за [[learning-design|инструкциони дизајн]] заснован на доказима, који се дистрибуира као додатак за Claude Code са пратећим проширењем за бочни панел у Chrome-у. Уместо да пише нацрт курса, вештине га прегледају: класификују исходе према ревидираној [[bloom-taxonomy|Блумовој таксономији]], проверавају конструктивно поравнање исхода, активности и оцењивања, означавају проблеме когнитивног оптерећења и прегледају приступачност према WCAG 2.1 AA и Универзалном дизајну за учење. Свака препорука носи ниво доказа, од T1 за мета-анализе и рандомизоване огледе до T5 за стручно мишљење. Пројекат наводи да његови цитати црпе из 108 рецензираних студија у једанаест истраживачких домена; тај број је тврдња самог пројекта, а његова библиографија је објављена у Markdown-у, тако да је рецензент може проверити.

Курсеви улазе преко Canvas API везе, IMS Common Cartridge фајла, SCORM пакета, PDF извоза из алата за израду или налепљених докумената. Заједнички манифест пројекта памти курс кроз сесије, а вештина за ток рада повезује фазе дизајна прескачући завршен посао. Прегледи извештавају према осам Quality Matters стандарда и оквиру Community of Inquiry, одвајајући наставно, друштвено и когнитивно присуство, а затим рангирају препоруке по тежини.

## Шта треба знати пре усвајања

Додатак захтева Claude Code и bash шкољку за инсталацију; PowerShell и cmd не могу да покрену инсталациону скрипту, а Python 3 се препоручује за трендове резултата. Подаци курса остају у фасцикли пројекта на рачунару самог читаоца и напуштају га само кроз интеграцију коју корисник покрене, као што је Canvas API позив. Живо закључивање у Chrome проширењу захтева читаочев сопствени бесплатни Google AI Studio API кључ, иако режим симулације то демонстрира и без њега. Пројекат се означава као бета у верзији 3.5.1.0 и упозорава на промене које ломе компатибилност између мањих верзија, а објављен је под GitHub налогом savvides, а не од именованог аутора.
