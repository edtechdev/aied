---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Kijenga kozi cha chanzo huria kinachopangishwa mwenyewe ambacho hubadilisha mada au nyaraka zilizopakiwa kuwa masomo, mazoezi, mwalimu wa ziada anayetegemea vyanzo na violesura vinavyozalishwa papo hapo kwa OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

**SkillNet** ni mfumo wa kozi unaobadilika wa [[open-source|chanzo huria]] kutoka mradi wa ANFAIA, uliotolewa chini ya Apache 2.0 na unaoendeshwa kwenye miundombinu yako mwenyewe kwa Docker. Unampa mada au unapakia nyenzo za PDF, DOCX, Markdown au TXT; hujenga kozi yenye masomo na mazoezi, huijaza mwalimu wa ziada anayepata vyanzo vilivyosajiliwa na kurudisha asili yake, na hurekodi usajili, majaribio na umahiri. Tovuti inaonyesha toleo hili kama likiwa katika maendeleo.

## Unachoweza kufanya nayo

Sehemu inayotofautisha ni kiolesura. SkillNet huunganisha kila uzoefu wa kujifunza kwa [OpenUI](https://github.com/thesysdev/openui), mfumo wa UI unaozalisha ambao OpenUI Lang wake ni muundo mfupi unaotanguliza utiririshaji kwa alama za kiolesura zinazotolewa na modeli; maktaba ya vipengele hubadilishwa kuwa maagizo ya prompt, na kionyeshi huchora matokeo kadri tokeni zinavyofika. SkillNet hubandika vifurushi halisi, `@openuidev/react-lang@0.2.9` na `@openuidev/lang-core@0.2.10`, kwenye matoleo kamili, huzalisha prompt kutoka orodha yake ya vipengele vya mbele katika hatua ya ujenzi, na huonyesha lahaja inayorudishwa juu ya vipengele ambavyo yenyewe husajili. Hati yake ya urekebishaji huweka tabaka tendaji limezimwa: hakuna mtoa zana, hakuna vitendo, hakuna masasisho ya hali yanayotiririka kurudi kwenye modeli, kwa hivyo violesura hutofautiana kwa kila mwanafunzi lakini haviongei kwa pamoja. Vipengele vya kujifunza vinatoka kwenye sehemu ndogo iliyobandikwa ya Didact, maktaba ya vipengele vya React iliyoundwa kwa ajili ya kufundisha. Watoa huduma wanapowekwa, pia huzalisha podikasti, michoro ya taarifa, seti za slaidi na video zenye simulizi, na REST API pamoja na adapta za hiari za A2A na MCP huruhusu zana nyingine kuiongoza.

## Ni kwa ajili ya nani

Timu za [[adaptive-learning|kujifunza kufaa]] zinazotaka kuchunguza na kupangisha steki yote badala ya kupiga API; walimu na wabunifu wa kozi ambao wangependelea kupakia nyenzo zao wenyewe kuliko kuanza na modeli tupu; na watengenezaji wanaovutiwa na [[generative-ai|kiolesura cha kizalishaji]] kama mtindo unaofanya kazi, kwa kuwa hii ni bidhaa ya kujifunza iliyotolewa inayoonyesha violesura vilivyozalishwa na modeli badala ya maandishi yaliyozalishwa na modeli. Inafaa pia kwa uingizaji wa kitaasisi, ambao tovuti inautaja pamoja na madarasa na masomo ya mtu binafsi.

## Vidokezo na tahadhari

Kupanga mwenyewe ndiyo mtindo wa ufikiaji: programu ni bure, lakini uamuzi wa modeli ni wako kulipia, kupitia mtoa huduma anayeoana na OpenAI au modeli ya ndani. OpenUI iko kwenye API ya 0.2.x ambayo waunganishaji wake wenyewe wanatarajia itavunjika, ndiyo sababu SkillNet hubandika matoleo kamili na kuweka jaribio la mseto. Tabaka tendaji kuzimwa ni kikomo halisi kwa [[personalized-learning|ubinafsishaji]]: mfumo unaweza kubadilisha kiolesura ambacho mwanafunzi anaona, si kumruhusu kufanya kazi kupitia hicho na kurudisha hilo. Uwekaji wa tovuti wenyewe ni kwamba kuzalisha uzoefu tendaji vizuri bado ni ghali na wa polepole, na kwamba mifano ya awali zaidi ni maonyesho badala ya uwezo wa jumla.

## Dhana Zilizounganishwa

- [[generative-ai|AI ya kizalishaji]]
- [[adaptive-learning|Kujifunza kufaa]]
- [[personalized-learning|Ubinafsishaji]]
- [[open-source|Chanzo huria]]
