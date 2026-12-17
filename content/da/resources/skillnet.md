---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
translation_of: "resources/skillnet"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere."
type: resource
summary: "Open source, selvhostet kursusbygger, der omdanner et emne eller uploadede dokumenter til lektioner, øvelser, en kildeforankret tutor og grænseflader, der genereres med det samme med OpenUI."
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
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**SkillNet** er et adaptivt kurssystem med [[open-source|open source]] fra ANFAIA-projektet, udgivet under Apache 2.0 og kørt på din egen infrastruktur med Docker. Du giver det et emne eller uploader materiale i PDF, DOCX, Markdown eller TXT; det bygger et kursus med lektioner og øvelser, bemandet med en tutor, der henter de indskrevne kilder og returnerer deres oprindelse, og registrerer tilmeldinger, forsøg og beherskelsesniveauer. Siden betegner udgivelsen som under udvikling.

## Hvad du kan gøre med det

Det særlige er grænsefladen. SkillNet sammensætter hver læringsoplevelse med [OpenUI](https://github.com/thesysdev/openui), et framework for generativ UI, hvis OpenUI Lang er et kompakt, streaming-først-format til modelgenereret grænseflade-markup; et komponentbibliotek omsættes til promptinstruktioner, og en renderer tegner resultatet, efterhånden som tokens ankommer. SkillNet fastlåser de rigtige pakker `@openuidev/react-lang@0.2.9` og `@openuidev/lang-core@0.2.10` på eksakte versioner, genererer prompten fra sit eget frontend-komponentkatalog i et build-trin og renderer den returnerede dialekt over komponenter, den selv registrerer. Dets tilpasningsdokument holder det reaktive lag slået fra: ingen værktøjsudbyder, ingen handlinger, ingen tilstandsopdateringer, der flyder tilbage til modellen, så grænseflader varierer per lærende, men taler ikke sammen. Læringskomponenterne kommer fra en fastlåst delmængde af Didact, et React-komponentbibliotek bygget til undervisning. Når udbydere er konfigureret, genererer det også podcasts, infografik, slide decks og indtalte videoer, og et REST API plus valgfrie A2A- og MCP-adaptere lader andre værktøjer styre det.

## Hvem det er til

Det er til teams, der arbejder med [[adaptive-learning|adaptiv læring]] og vil undersøge og hoste hele stakken frem for at kalde en API; til undervisere og kursusdesignere, der hellere vil uploade deres egne materialer end begynde fra en tom model; og til udviklere, der interesserer sig for [[generative-ai|generativ UI]] som et fungerende mønster, fordi dette er et udgivet læringsprodukt, der renderer modelgenererede grænseflader frem for modelgenereret tekst. Det egner sig også til organisatorisk onboarding, som siden nævner side om side med klasseværelser og individuelt studie.

## Noter og forbehold

Selvhosting er adgangsmodellen: softwaren er gratis, men modelinferensen betaler du selv for, via en OpenAI-kompatibel udbyder eller en lokal model. OpenUI er på en 0.2.x-API, som dens egne integratører forventer vil gå i stykker, og derfor fastlåser SkillNet eksakte versioner og holder en driftstest. At det reaktive lag er slået fra er en reel grænse for [[personalized-learning|personalisering]]: systemet kan ændre, hvilken grænseflade en lærende ser, men ikke lade vedkommende handle gennem den og føre det tilbage. Siden egen ramme er, at det stadig er dyrt og langsomt at generere interaktive oplevelser godt, og at de tidligste eksempler er demonstrationer frem for en generel formåen.

## Relaterede begreber

- [[generative-ai|generativ AI]]
- [[adaptive-learning|adaptiv læring]]
- [[personalized-learning|personalisering]]
- [[open-source|open source]]
