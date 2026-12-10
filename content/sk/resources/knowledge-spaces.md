---
title: "Knowledge Spaces"
type: resource
summary: "Bezplatná sada desiatich Claude Code Agent Skills s licenciou MIT, ktorá mení materiály kurzu na graf vedomostí podľa teórie vedomostných priestorov, adaptívne hodnotenia a personalizované plány výučby."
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
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**Knowledge Spaces** je sada desiatich Claude Code Agent Skills z Vanderbilt Data Science Institute, ktorá nad vlastnými materiálmi kurzu implementuje celú pipeline teórie vedomostných priestorov. Dajte jej sylabus, učebnicu alebo dokument so štandardmi a zručnosti extrahujú atómové vedomostné prvky, navrhnú prerekvizitné vzťahy, zostavia možné vedomostné stavy a potom túto štruktúru použijú na adaptívne hodnotenie a plánovanie výučby. Výstupom je JSON [[knowledge-graph|graf vedomostí]].

## Čo s ním môžete robiť

Štyri fázy organizujú zručnosti. Analýza domény extrahuje prvky a rozkladá vzdelávacie ciele; konštrukcia štruktúry buduje prerekvizitný vzťah a vymenúva možné stavy, okraje a učebné cesty; aplikácia pokrýva adaptívne hodnotenie s BLIM alebo PoLIM, personalizované generovanie materiálov a plánovanie prednášok práve včas; údržba aktualizuje štruktúru, keď sa [[curriculum-design|kurikulum]] zmení. Validačná zručnosť kontroluje matematické a pedagogické vlastnosti predtým, než sa štruktúra použije. Projekt zakladá pipeline na teórii vedomostných priestorov, kompetenčne založenej KST, formálnej konceptovej analýze a dizajne orientovanom na dôkazy, s bibliografiou viac ako 60 referencií.

## Pre koho je určený

Učitelia, ktorí chcú vidieť prerekvizitnú štruktúru za kurzom, [[learning-design|dizajnéri učenia]] budujúci [[adaptive-learning|adaptívne]] cesty a vývojári, ktorí potrebujú podložený model namiesto ad hoc označovania. Výskumníci môžu pipeline použiť na generovanie štruktúr na štúdium, ale výsledné grafy by mali brať ako hypotézy, nie ako validované doménové modely.

## Poznámky a upozornenia

Repozitár má licenciu MIT a je voľne klonovateľný, ale nie je samostatným nástrojom: vyžaduje Claude Code CLI a Python 3.9 alebo novší a používanie zručností spotrebúva modely Anthropic, takže softvér je zadarmo, kým inferencia nie. Claude pri navrhovaní prerekvizít vystupuje ako doménový expert a validačná zručnosť kontroluje interné matematické a pedagogické vlastnosti, nie to, či sú tieto vzťahy správne pre konkrétne kurikulum; graf musí aj tak skontrolovať učiteľ. Projekt je mladý — tri commity, žiadne vydania, 35 hviezd a 5 fork pri kontrole 27. novembra 2026 — a jeho vlastné poznámky pre prispievateľov uvádzajú empirickú validáciu na reálnych dátach študentov a integráciu s LMS ako prácu, ktorá ešte len má byť urobená.

## Prepojené pojmy

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|návrh kurikula]], [[intelligent-tutoring]]
