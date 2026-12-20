---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Новчаник, SDK и мрежа отвореног кода за W3C Verifiable Credentials, са CLI-јем и вештином за агенте за издавање значкова и MCP конектором који омогућава Claude-у или ChatGPT-у да чита ученикове акредитиве и сачува сажетке сесија назад као проверљиве записе."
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
translation_note: "Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник."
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

*Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник.*

**LearnCard** је покушај Learning Economy Foundation-а да направи [[learner-identity|доживотни запис о учењу]] отвореног кода који подржава [[lifelong-learning|целоживотно учење]] и који држи ученик, а не институција: апликација новчаника на вебу, iOS-у и Android-у, плус SDK и мрежа за издавање W3C Verifiable Credentials, обично Open Badges 3.0, тако да значок преузет у једном систему може бити проверен у другом без позивања издаваоца.

## Шта можете да урадите с њим

**Издајте акредитив било коме са имејл адресом.** Ток је издавалац → акредитив → држалац → проверавач. `send()` доставља на профил, DID, или имејл или телефон преко Universal Inbox-а који примаоцу даје линк за преузимање; при преузимању, акредитив се чува шифрован под DID-ом који држалац контролише. Издавалац може да означи статус акредитива, али не може да зађе у држалачеву копију података.

**Дајте AI асистенту стварни учеников запис.** MCP конектор на `https://mcp.learncard.ai/` омогућава Claude-у (Pro или виши) или ChatGPT-у (Plus или виши) да уз пристанак чита ученикове акредитиве, па подучавање може да се надовеже на оно што је особа доказано урадила — и да сачува сажетак сесије назад као проверљив акредитив. Ученик одобрава приступ при повезивању и може да се одвоји.

**Градите са њим из агента.** `npx @learncard/cli skill install` уписује LearnCard вештину у пројекат Claude Code, Cursor или Codex, а документација објављује `llms.txt`, `llms-full.txt` и било коју страницу као `.md`. CLI враћа један JSON ред по команди, одбија уписе без `--write`, а упутство за агенте је недвосмислено: остани на `--network staging`, никада не питај, никада не штампај seed.

**Користите [[open-source|делове отвореног кода]] без хостованих.** Новчаник, SDK и мрежне компоненте су у једном MIT репозиторијуму; сестринска платформа, LearnCloud, је хостована LER услуга.

## За кога је

За службенике за упис и евиденцију, дизајнере програма и [[edtech-platform|тимова платформи]] који желе преносиве микроакредитиве; програмере који граде туторе или контролне табле на ученичким записима; ученике који желе један новчаник кроз школе, клубове и послодавце.

## Напомене и ограничења

Функције окренуте AI-ју почивају на плаћеним нивоима разговора, а конектор чита новчаник само ако му ученик то одобри. Издавање у продукцији је стварна радња: документација за агенте каже да се послати акредитив не може опозвати, а seed у `.env` датотеци неког фолдера је цео ауторитет издаваоца, па CLI правило „прво staging“ није церемонија. Дигитални значкови имају дугу историју слабог прихватања, а стандардни формат решава проверу, не и питање да ли је ико проверава.

Иста фондација води LearnCloud, ScoutPass (новчаник World Scouting-а, за који наводи да је издао преко 70,000 значкова у првој недељи), SuperSkills! са LEGO Foundation-ом, Metaversity, Skills Bridge и Internet of Education.

## Повезани појмови

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
