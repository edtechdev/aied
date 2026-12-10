---
title: "Knowledge Spaces"
type: resource
summary: "Een gratis, MIT-gelicenseerd pakket van tien Claude Code Agent Skills dat cursusmateriaal omzet in een Knowledge Space Theory-kennisgraaf, adaptieve beoordelingen en gepersonaliseerde instructieplannen."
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
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**Knowledge Spaces** is een pakket van tien Claude Code Agent Skills van het Vanderbilt Data Science Institute dat een volledige Knowledge Space Theory-pijplijn uitvoert op de eigen materialen van een cursus. Geef het een syllabus, studieboek of standaarddocument en de skills extraheren atomaire kennisitems, stellen voorwaardelijke relaties voor, construeren de haalbare kennistoestanden en gebruiken die structuur vervolgens voor adaptieve beoordeling en lesplanning. De output is een JSON-[[knowledge-graph|kennisgraaf]].

## Wat u ermee kunt doen

Vier fasen ordenen de skills. Domeinanalyse extraheert items en splitst leerdoelen uiteen; structuurconstructie bouwt de voorwaardelijke relatie op en somt haalbare toestanden, fringes en leerpaden op; toepassing omvat adaptieve beoordeling met BLIM of PoLIM, gepersonaliseerde materiaalgeneratie en just-in-time lesplanning; onderhoud werkt de structuur bij wanneer een [[curriculum-design|curriculum]] verandert. Een validatieskill controleert wiskundige en didactische eigenschappen voordat de structuur wordt gebruikt. Het project verankert de pijplijn in Knowledge Space Theory, Competence-Based KST, Formal Concept Analysis en Evidence-Centered Design, met een bibliografie van meer dan 60 referenties.

## Voor wie het is

Docenten die de voorwaardelijke structuur achter een cursus willen zien, [[learning-design|onderwijsontwikkelaars]] die [[adaptive-learning|adaptieve]] leerroutes bouwen, en ontwikkelaars die een principieel model nodig hebben in plaats van ad-hoc tagging. Onderzoekers kunnen de pijplijn gebruiken om structuren voor onderzoek te genereren, maar moeten de resulterende grafen als hypothesen behandelen en niet als gevalideerde domeinmodellen.

## Opmerkingen en kanttekeningen

De repository heeft een MIT-licentie en is vrij te klonen, maar het is geen op zichzelf staand hulpmiddel: het vereist de Claude Code CLI en Python 3.9 of hoger, en het gebruik van de skills verbruikt Anthropic-modelgebruik, dus de software is gratis maar de inferentie niet. Claude treedt op als domeinexpert bij het voorstellen van voorwaarden, en de validatieskill controleert interne wiskundige en didactische eigenschappen, niet of die relaties correct zijn voor een bepaald curriculum; een docent moet de graaf nog steeds beoordelen. Het project is jong — drie commits, geen releases, en 35 sterren en 5 forks bij controle op 2026-11-27 — en de eigen bijdragenotities noemen empirische validatie tegen echte studentdata en LMS-integratie als werk dat nog moet gebeuren.

## Gerelateerde concepten

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|curriculumontwerp]], [[intelligent-tutoring]]
