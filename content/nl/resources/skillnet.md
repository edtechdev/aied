---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Open source, zelf gehoste cursusbouwer die een onderwerp of geüploade documenten omzet in lessen, oefeningen, een gegronde tutor en interfaces die ter plekke met OpenUI worden gegenereerd."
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
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**SkillNet** is een [[open-source|open source]] adaptief cursussysteem uit het ANFAIA-project, uitgegeven onder Apache 2.0 en gedraaid op uw eigen infrastructuur met Docker. U geeft het een onderwerp of uploadt PDF-, DOCX-, Markdown- of TXT-materiaal; het bouwt een cursus met lessen en oefeningen, voorziet die van een tutor die de ingeschreven bronnen ophaalt en herkomst teruggeeft, en registreert inschrijvingen, pogingen en beheersing. De site bestempelt de release als in ontwikkeling.

## Wat u ermee kunt doen

Het onderscheidende deel is de interface. SkillNet stelt elke leerervaring samen met [OpenUI](https://github.com/thesysdev/openui), een generatief UI-raamwerk waarvan OpenUI Lang een compacte, streaming-first notatie is voor door modellen uitgezonden interface-opmaak; een componentenbibliotheek wordt omgezet in promptinstructies, en een renderer tekent het resultaat terwijl de tokens binnenkomen. SkillNet pint de echte pakketten, `@openuidev/react-lang@0.2.9` en `@openuidev/lang-core@0.2.10`, op exacte versies, genereert de prompt in een buildstap uit zijn eigen frontend-componentencatalogus, en rendert het teruggegeven dialect boven componenten die het zelf registreert. Het adaptatiedocument houdt de reactieve laag uitgeschakeld: geen toolprovider, geen acties, geen state-updates die naar het model terugstromen, zodat interfaces per lerende verschillen maar niet met elkaar in gesprek gaan. Leercomponenten komen uit een vastgezette subset van Didact, een React-componentenbibliotheek die voor instructie is gebouwd. Wanneer providers zijn geconfigureerd genereert het ook podcasts, infographics, slidedecks en ingesproken video's, en een REST-API plus optionele A2A- en MCP-adapters laten andere tools het aansturen.

## Voor wie het is

[[adaptive-learning|Adaptief leren]]-teams die de hele stack willen inspecteren en hosten in plaats van een API aan te roepen; docenten en cursusontwerpers die liever hun eigen materiaal uploaden dan met een leeg model te beginnen; en ontwikkelaars die [[generative-ai|generatieve UI]] als werkpatroon interesseren, omdat dit een uitgebracht leerproduct is dat door modellen gegenereerde interfaces rendert in plaats van door modellen gegenereerde tekst. Het past ook bij onboarding in organisaties, die de site naast klaslokalen en individueel studeren noemt.

## Opmerkingen en kanttekeningen

Zelf hosten is het toegangsmodel: de software is gratis, maar de modelinferentie betaalt u zelf, via een OpenAI-compatibele provider of een lokaal model. OpenUI zit op een 0.2.x-API waarvan zijn eigen integratoren verwachten dat hij breekt, en daarom pint SkillNet exacte versies en houdt het een drift-test aan. Dat de reactieve laag uit staat, is een echte beperking op [[personalized-learning|personalisering]]: het systeem kan veranderen welke interface een lerende ziet, maar een lerende niet via die interface laten handelen en dat terugkoppelen. De eigen framing van de site is dat interactieve ervaringen goed genereren nog duur en traag is, en dat de vroegste voorbeelden demonstraties zijn en geen algemene capaciteit.

## Gerelateerde concepten

- [[generative-ai|Generatieve AI]]
- [[adaptive-learning|Adaptief leren]]
- [[personalized-learning|Gepersonaliseerd leren]]
- [[open-source|Open source]]
