---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Kursbyggare med öppen källkod för egen drift som förvandlar ett ämne eller uppladdade dokument till lektioner, övningar, en källförankrad handledare och gränssnitt som genereras i stunden med OpenUI."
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
translation_note: "Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**SkillNet** är ett adaptivt kurssystem med [[open-source|öppen källkod]] från ANFAIA-projektet, släppt under Apache 2.0 och kört på din egen infrastruktur med Docker. Du ger det ett ämne eller laddar upp material i PDF, DOCX, Markdown eller TXT; det bygger en kurs med lektioner och övningar, bemannar den med en handledare som hämtar de inskrivna källorna och returnerar proveniens, och registrerar inskrivningar, försök och behärskning. Webbplatsen märker utgåvan som under utveckling.

## Vad du kan göra med den

Den utmärkande delen är gränssnittet. SkillNet sammanställer varje lärandeupplevelse med [OpenUI](https://github.com/thesysdev/openui), ett generativt UI-ramverk vars OpenUI Lang är ett kompakt, streamingförst-format för gränssnittsmarkup som en modell avger; ett komponentbibliotek förvandlas till promptinstruktioner och en renderare ritar resultatet i takt med att tokens anländer. SkillNet låser de riktiga paketen `@openuidev/react-lang@0.2.9` och `@openuidev/lang-core@0.2.10` vid exakta versioner, genererar prompten från sin egen frontendkomponentkatalog i ett byggsteg och renderar den returnerade dialekten över komponenter som den själv registrerar. Dess anpassningsdokument håller det reaktiva lagret avstängt: ingen verktygsleverantör, inga åtgärder, inga tillståndsuppdateringar som flödar tillbaka till modellen, så gränssnitten varierar per student men för inte dialog med varandra. Lärandekomponenterna kommer från en låst delmängd av Didact, ett React-komponentbibliotek byggt för undervisning. När leverantörer är konfigurerade genererar den också poddar, infografik, bildspel och berättarröstade videor, och ett REST-API plus valfria A2A- och MCP-adaptrar låter andra verktyg styra den.

## Vem den är för

[[adaptive-learning|Adaptivt lärande]]-team som vill granska och vara värd för hela stacken i stället för att anropa ett API; lärare och kursdesigners som hellre laddar upp sina egna material än börjar från en tom modell; och utvecklare som är intresserade av [[generative-ai|generativt gränssnitt]] som ett fungerande mönster, eftersom detta är en släppt lärandeprodukt som renderar modellgenererade gränssnitt i stället för modellgenererad text. Den passar också organisatorisk onboarding, som webbplatsen listar vid sidan av klassrum och individuella studier.

## Anteckningar och förbehåll

Egen drift är åtkomstmodellen: programvaran är gratis, men modellinferensen betalar du själv för, via en OpenAI-kompatibel leverantör eller en lokal modell. OpenUI ligger på ett 0.2.x-API som dess egna integratörer förväntar sig ska gå sönder, vilket är skälet till att SkillNet låser exakta versioner och håller ett driftstest. Att det reaktiva lagret är avstängt är en verklig gräns för [[personalized-learning|personalisering]]: systemet kan ändra vilket gränssnitt en student ser, inte låta dem agera genom det och föra tillbaka det. Webbplatsens egen formulering är att det fortfarande är dyrt och långsamt att generera interaktiva upplevelser väl, och att de tidigaste exemplen är demonstrationer snarare än en allmän förmåga.

## Anslutna begrepp

- [[generative-ai|Generativ AI]]
- [[adaptive-learning|Adaptivt lärande]]
- [[personalized-learning|Personalisering]]
- [[open-source|Öppen källkod]]
