---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "De MIT-gelicenseerde reproduceerbaarheidstoolkit voor de ES-LLMs-tutorarchitectuur: didactische regels, een veiligheidsbenchmark met 24 scenario's, een simulator met synthetische studenten, evaluatierubrics en een multi-LLM-jury."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatische machinale vertaling van deze Engelse pagina, nog niet nagekeken door een moedertaalspreker.*

**ES-LLMs Research Toolkit** is de officiële reproduceerbaarheidsrepository voor de [[intelligent-tutoring|intelligente tutoring]]-architectuur die in [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] wordt beschreven en die [[pedagogy|didactische]] beslissingen scheidt van de formulering van een antwoord. De code heeft een MIT-licentie en is georganiseerd als een onderzoekstoolkit, niet als een inzetbare tutor: hij bevat de regelgebaseerde orkestrator en gespecialiseerde agenten, een [[pedagogical-safety|veiligheidsbenchmark]] met 24 scenario's, een Monte Carlo-[[simulation|simulator]] met vier synthetische studentarchetypen, een multi-LLM-jury met een rubric van zeven dimensies, en de menselijke evaluatiematerialen die in het artikel zijn gebruikt.

## Wat u ermee kunt doen

De map `benchmark` bevat de veiligheidsset van 24 scenario's, inclusief gevallen van hintmisbruik en afleiding buiten het onderwerp, als JSON. De `simulator` draait grote batches synthetische studentsessies op basis van BKT-parameters. De `evaluator` bevat de juryprompts en een script om dialooglogs te scoren met zes frontiermodellen, terwijl `metrics` de doeltreffendheid van hints en het naleven van beperkingen berekent. De map `evaluation` bevat de menselijke rubric, en de map `examples` bevat geanonimiseerde expertscores en simulatie-output. Een Colab-notebook demonstreert de pijplijn, en er is een openbare sandbox waarnaar vanuit de repository wordt gelinkt.

## Voor wie het is

Onderzoekers die de vergelijkingen uit het artikel willen reproduceren of betwisten, en ontwikkelaars die een [[llm|LLM]]-tutor met veel beperkingen bouwen en een uitgewerkt voorbeeld willen van een deterministische orkestrator met één renderstap. Onderwijsontwikkelaars kunnen de regels en [[rubrics]] lezen om te zien hoe een controleerbaar [[agentic-ai|multi-agent]]-tutorbeleid eruitziet, maar de repository is geen cursusklaar programma.

## Opmerkingen en kanttekeningen

De toolkit is een onderzoeksprototype, geen LMS-integratie en geen gehoste tutordienst. Om hem te draaien is Python nodig en, voor de LLM-jury en de renderer, API-sleutels van een provider; de MIT-licentie dekt de code, niet het modelgebruik. De sandbox en de evaluatiedata zijn de eigen release van de auteurs, en de repository had geen getagde releases en twee sterren bij controle op 2026-11-27, dus behandel hem als een vroeg reproduceerbaarheidspakket en niet als een onderhouden product. De benchmark en rubrics coderen de didactische regels van dit artikel; ze gebruiken om een andere tutor te beoordelen veronderstelt dat die regels de juiste standaard zijn, en dat is precies de vraag die een aparte evaluatie zou moeten toetsen.

## Gerelateerde concepten

[[intelligent-tutoring]], [[llm]], [[agentic-ai|agentieke AI]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
