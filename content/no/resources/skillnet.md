---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Åpen kildekode, selvhostet kursbygger som gjør et tema eller opplastede dokumenter om til leksjoner, øvelser, en kunnskapsforankret veileder og grensesnitt som genereres på stedet med OpenUI."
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
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

**SkillNet** er et [[open-source|åpen kildekode]] adaptivt kurssystem fra ANFAIA-prosjektet, utgitt under Apache 2.0 og kjørt på din egen infrastruktur med Docker. Du gir det et tema eller laster opp PDF-, DOCX-, Markdown- eller TXT-materiale; det bygger et kurs med leksjoner og øvelser, bemannet med en veileder som henter de påmeldte kildene og returnerer opphav, og registrerer påmeldinger, forsøk og mestring. Nettstedet merker utgivelsen som under utvikling.

## Hva du kan gjøre med den

Den særegne delen er grensesnittet. SkillNet setter sammen hver læringsopplevelse med [OpenUI](https://github.com/thesysdev/openui), et generativt UI-rammeverk der OpenUI Lang er et kompakt, strømmeførst format for modellutsendt grensesnittmarkering; et komponentbibliotek gjøres om til promptinstruksjoner, og en renderer tegner resultatet etter hvert som tokens ankommer. SkillNet fester de virkelige pakkene, `@openuidev/react-lang@0.2.9` og `@openuidev/lang-core@0.2.10`, til eksakte versjoner, genererer prompten fra sin egen frontend-komponentkatalog i et byggsteg, og rendrer den returnerte dialekten over komponenter den registrerer selv. Tilpasningsdokumentet holder det reaktive laget avslått: ingen tool provider, ingen handlinger, ingen tilstandsoppdateringer som strømmer tilbake til modellen, slik at grensesnittene varierer per elev men ikke samtaler med hverandre. Læringskomponenter kommer fra et fastsatt delsett av Didact, et React-komponentbibliotek bygget for undervisning. Når leverandører er konfigurert genererer den også podkaster, infografikker, lysbildefremvisninger og fortalte videoer, og et REST-API pluss valgfrie A2A- og MCP-adaptere lar andre verktøy styre den.

## Hvem den er for

[[adaptive-learning|Adaptiv læring]]-team som vil inspisere og hoste hele stakken i stedet for å kalle et API; lærere og kursdesignere som heller laster opp eget materiale enn å starte fra en tom modell; og utviklere som er interessert i [[generative-ai|generativ UI]] som et fungerende mønster, siden dette er et utgitt læringsprodukt som rendrer modellgenererte grensesnitt i stedet for modellgenerert tekst. Det passer også for onboarding i organisasjoner, som nettstedet lister ved siden av klasserom og individuell studium.

## Merknader og forbehold

Selvhosting er tilgangsmodellen: programvaren er gratis, men modellinferensen betaler du for selv, gjennom en OpenAI-kompatibel leverandør eller en lokal modell. OpenUI er på et 0.2.x-API som dets egne integratorer regner med vil bryte, og derfor fester SkillNet eksakte versjoner og holder en driftstest. At det reaktive laget er slått av, er en reell begrensning på [[personalized-learning|personalisering]]: systemet kan endre hvilket grensesnitt en elev ser, ikke la eleven handle gjennom det og føre det tilbake. Nettstedets egen ramme er at det å generere interaktive opplevelser godt fortsatt er dyrt og tregt, og at de tidligste eksemplene er demonstrasjoner snarere enn en generell evne.

## Tilknyttede begreper

- [[generative-ai|Generativ AI]]
- [[adaptive-learning|Adaptiv læring]]
- [[personalized-learning|Personalisering]]
- [[open-source|Åpen kildekode]]
