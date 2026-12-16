---
title: "ES-LLMs-Forschungstoolkit"
type: resource
summary: "Das MIT-lizenzierte Reproduzierbarkeitstoolkit für die ES-LLMs-Tutorarchitektur: pädagogische Regeln, ein Sicherheitsbenchmark mit 24 Szenarien, ein Simulator synthetischer Lernender, Bewertungsrubriken und ein Multi-LLM-Judge."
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
updated: "2026-11-28T18:30:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**ES-LLMs Research Toolkit** ist das offizielle Reproduzierbarkeits-Repository für die [[intelligent-tutoring|intelligente Tutoring]]-Architektur, die in [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] beschrieben wird und [[pedagogy|pädagogische]] Entscheidungen von der Formulierung einer Antwort trennt. Der Code ist MIT-lizenziert und als Forschungstoolkit organisiert, nicht als einsatzfähiger Tutor: Er enthält den regelbasierten Orchestrator und spezialisierte Agenten, ein [[pedagogical-safety|pädagogisches Sicherheitsbenchmark]] mit 24 Szenarien, einen Monte-Carlo-[[simulation|Simulator]] mit vier synthetischen Studierenden-Archetypen, einen Multi-LLM-Judge mit einer Rubrik aus sieben Dimensionen und die menschlichen Evaluationsmaterialien aus dem Beitrag.

## Was man damit tun kann

Der Ordner `benchmark` enthält das Sicherheitsset mit 24 Szenarien, darunter Fälle von Hinweis-Missbrauch und Ablenkung vom Thema, als JSON. Der `simulator` führt große Stapel synthetischer Studierendensitzungen aus BKT-Parametern aus. Der `evaluator` enthält die Judge-Prompts und ein Skript zum Bewerten von Dialogprotokollen mit sechs Frontier-Modellen, während `metrics` Hinweiseffizienz und Regeleinhaltung berechnet. Der Ordner `evaluation` enthält die menschliche Rubrik, und der Ordner `examples` enthält anonymisierte Expertenbewertungen und Simulationsausgaben. Ein Colab-Notebook demonstriert die Pipeline, und eine öffentliche Sandbox ist aus dem Repository verlinkt.

## Für wen es gedacht ist

Forschende, die die Vergleiche des Beitrags reproduzieren oder bestreiten wollen, und Entwickelnde, die einen stark eingeschränkten [[llm|LLM]]-Tutor bauen und ein ausgearbeitetes Beispiel eines deterministischen Orchestrators mit einem einzigen Rendering-Schritt suchen. Instructional Designer können die Regeln und [[rubrics|Rubriken]] lesen, um zu sehen, wie eine prüfbare [[agentic-ai|Multi-Agenten]]-Tutoring-Policy aussieht, aber das Repository ist keine kursfertige Anwendung.

## Hinweise und Einschränkungen

Das Toolkit ist ein Forschungsprototyp, keine LMS-Integration und kein gehosteter Tutoring-Dienst. Zum Ausführen braucht es Python und, für den LLM-Judge und den Renderer, API-Schlüssel von Anbietern; die MIT-Lizenz deckt den Code, nicht die Modellnutzung. Die Sandbox und die Evaluationsdaten sind eine eigene Veröffentlichung der Autorinnen und Autoren, und das Repository hatte keine getaggten Releases und zwei Sterne bei der Prüfung am 27. November 2026, sodass es als frühes Reproduzierbarkeitspaket zu behandeln ist und nicht als gepflegtes Produkt. Das Benchmark und die Rubriken kodieren die pädagogischen Regeln dieses Beitrags; sie zur Beurteilung eines anderen Tutors zu nutzen, setzt voraus, dass diese Regeln der richtige Maßstab sind, und genau das ist die Frage, die eine unabhängige Evaluation prüfen sollte.

## Verbundene Konzepte

[[intelligent-tutoring|Intelligentes Tutoring]], [[llm|Große Sprachmodelle]], [[agentic-ai|Agentische KI]], [[knowledge-tracing|Wissensstandsverfolgung]], [[assessment|Leistungsbeurteilung]], [[explainable-ai|Erklärbare KI]]
