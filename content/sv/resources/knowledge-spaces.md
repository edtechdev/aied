---
title: "Knowledge Spaces"
type: resource
summary: "En gratis, MIT-licensierad svit på tio Claude Code Agent Skills som förvandlar kursmaterial till en kunskapsgraf enligt Knowledge Space Theory, adaptiva bedömningar och personliga undervisningsplaner."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatisk maskinöversättning av denna engelska sida, ännu inte granskad av en modersmålstalare.*

**Knowledge Spaces** är en svit på tio Claude Code Agent Skills från Vanderbilt Data Science Institute som implementerar en fullständig pipeline för Knowledge Space Theory ovanpå kursens eget material. Ge den en kursplan, en lärobok eller ett standarddokument och skillsen extraherar atomära kunskapselement, föreslår förkunskapsrelationer, konstruerar de möjliga kunskapstillstånden och använder sedan strukturen för adaptiv bedömning och undervisningsplanering. Utdata är en JSON-[[knowledge-graph|kunskapsgraf]].

## Vad du kan göra med den

Fyra faser organiserar skillsen. Domänanalys extraherar element och delar upp lärandemål; strukturkonstruktion bygger förkunskapsrelationen och räknar upp möjliga tillstånd, fronter och lärvägar; tillämpning täcker adaptiv bedömning med BLIM eller PoLIM, personlig materialgenerering och precis-i-tid-planering av föreläsningar; underhåll uppdaterar strukturen när en [[curriculum-design|läroplan]] ändras. En valideringsskill kontrollerar matematiska och pedagogiska egenskaper innan strukturen används. Projektet förankrar pipelinen i Knowledge Space Theory, kompetensbaserad KST, formell begreppsanalys och evidenscentrerad design, med en bibliografi på fler än 60 referenser.

## Vem den är för

Lärare som vill se förkunskapsstrukturen bakom en kurs, [[learning-design|lärandedesigners]] som bygger [[adaptive-learning|adaptiva]] vägar och utvecklare som behöver en principiell modell i stället för ad hoc-taggning. Forskare kan använda pipelinen för att generera strukturer för studier, men bör behandla de resulterande graferna som hypoteser snarare än validerade domänmodeller.

## Anteckningar och förbehåll

Repot är MIT-licensierat och fritt att klona, men det är inget fristående verktyg: det kräver Claude Code CLI och Python 3.9 eller senare, och användning av skillsen förbrukar Anthropic-modellanvändning, så programvaran är gratis medan inferensen inte är det. Claude agerar domänexpert när den föreslår förkunskaper, och valideringsskillen kontrollerar interna matematiska och pedagogiska egenskaper, inte om relationerna är korrekta för en viss läroplan; en lärare måste fortfarande granska grafen. Projektet är ungt – tre commits, inga utgåvor och 35 stjärnor och 5 forks vid kontroll den 27 november 2026 – och dess egna bidragsanteckningar listar empirisk validering mot verkliga studentdata och LMS-integration som arbete som återstår.

## Anslutna begrepp

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|kurrikulumdesign]], [[intelligent-tutoring]]
