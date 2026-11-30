---
title: "Skills for Real Engineers"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Збирка малих, састављивих агентских вештина Matt-а Pocock-а у отвореном коду, укључујући вештину подучавања кроз више сесија, вештину немилосрдног испитивања и упутства за писање докумената које агент може да следи."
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
translation_note: "Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник."
---

*Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник.*

**Skills for Real Engineers** је објављени директоријум агентских вештина Matt-а Pocock-а: мале, састављиве датотеке с упутствима које се инсталирају у Claude Code, Codex или другог агента, написане да се прилагоде, а не да се усвоје целе. Већина збирке служи софтверском раду, али неколико вештина су образовни инструменти изграђени за подучавање и испитивање, а не за код.

Најјаснији пример је `teach`, који траје кроз више сесија и третира радни директоријум као радни простор за подучавање који памти стање, па напредак ученика и отворена питања преживе између разговора уместо да почну изнова сваки пут. `grill-me` и његова основна примитива `grilling` немилосрдно испитују корисника о плану док се свака грана не разреши, што је [[socratic-method|сократовско испитивање]] као процедура за вишекратну употребу, а не као разговорно расположење. `wait-what` реагује оног тренутка када порука не успе да пренесе смисао, тако што је поново излаже обичним језиком уз контекст који је недостајао — потез који сваки наставник препознаје из гледања како објашњење промаши из првог покушаја. `writing-for-agents` покрива како писати документе које [[prompt-engineering|агент]] може да следи, што је данас практичан облик писања упутстава за [[pedagogical-agent|AI]] наставни материјал. `to-questionnaire` претвара одлуку у упитник за онога ко може да одговори, `handoff` сажима разговор у документ од ког други агент може да настави, а `wizard` генерише интерактивни водич за кораке које може да обави само човек. Ако желите само петљу подучавања, а не директоријум за прилагођавање, Jane Street објављује наменску [вештину `socratic-tutor`](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) која спроводи дијагностику, мапира сваку подвештину на нивое 0-5, заказује размакнуто понављање и затвара се проценом, без инжењерског оквира и са заштитом од испитивања ученика који је желео само брз одговор.

## Шта знати пре усвајања

Све је [[open-source|отвореног кода]] под MIT лиценцом и бесплатно као полазна тачка за локалну [[ai-literacy|AI писменост]] или [[self-directed-learning|самостално учење]]. Усвајање је велико и брзо: око 270,000 звездица и 23,000 форкова при провери у септембру 2026, с последњим комитом 18. септембра 2026. Ограничење је обим. Вештине претпостављају радни контекст [[human-ai-collaboration|инжењера]], организоване су у корпе за инжењерство, продуктивност, застарело и у изради, па су неке ставке експлицитно незавршене или повучене, а README је уједно и пријава за билтен. Третирајте вештине подучавања и испитивања као преносиви део и очекујте да ћете сваку преписати пре него што је ставите пред студенте.
