---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: resource
summary: "Offene KI-Infrastruktur aus der Bildungsinitiative von Mark Zuckerberg und Priscilla Chan: ein Wissensgraph aus Standards, Curricula und Daten der Lernwissenschaft, Evaluatoren zur Beurteilung von LLM-Ausgaben und modellagnostische Agent Skills für Abläufe von Lehrkräften."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**Learning Commons** veröffentlicht drei offene Werkzeuge, um KI-Funktionen auf echte Curriculum-Inhalte zu setzen — einen **[[knowledge-graph|Knowledge Graph]]** aus akademischen Standards, Curricula und Forschung der Lernwissenschaft, eine Bibliothek von **Evaluatoren** zur Beurteilung generierten Texts und modellagnostische **[[agentic-ai|Agent Skills]]** für gängige Abläufe von Lehrkräften — und betreibt eine Plattform, die Curriculum Sync ergänzt, um Curricula in ein [[edtech-platform|Lernmanagementsystem]] zu laden.

## Was man damit tun kann

**Generierte Inhalte an einen Standard ausrichten.** Der Knowledge Graph modelliert Standards, [[curriculum-design|Curricula]] und Forschung als Entitäten und Beziehungen unter einem gemeinsamen Schema. Ein Produkt kann den Standard nachschlagen, den ein Item adressieren soll, Voraussetzungsbeziehungen durchlaufen oder den Inhalt eines Tutors in dem Curriculum verankern, das er unterrichten soll, ohne eine eigene Datenpipeline zu bauen und zu pflegen.

**Generierte Ausgabe bewerten, bevor Studierende sie sehen.** Die **Evaluatoren** messen Merkmale von [[llm|LLM-Ausgaben]] — Textkomplexität, [[feedback|Feedback]], Ausrichtung an Standards und dauerhafte Kompetenzen — und erscheinen als Python- und TypeScript-SDKs auf npm und PyPI. In der Praxis wirken sie als Regressionsprüfung, wenn sich ein Prompt oder Modell ändert, als Vergleich über Kandidatenmodelle oder als Filter für generierte Items und Erklärungen.

**Einen Ablauf für Lehrkräfte mit Agent Skills bündeln.** Learning Commons veröffentlicht [Agent Skills](https://github.com/learning-commons-org/agent-skills) – offene, modellagnostische Skills, die KI-Assistenten dabei helfen, standardgerechte K-12-Unterrichtsmaterialien zu erstellen, indem sie Anweisungen, Referenzen und [[guardrails|Leitplanken]] für einen bestimmten Ablauf von Lehrkräften bündeln. Das aktuelle Set deckt fünf Aufgaben ab: eine kurze Matheprüfung zum Verständnis zu erstellen, einen bestehenden Unterrichtsplan gegen die darin genannten Standards zu prüfen und zu korrigieren, eine Unterrichtsstunde in die Stufen unter/auf/über dem Leistungsniveau zu differenzieren, einen standardkonformen Unterrichtsplan zu erstellen und eine Lehrkraft darauf vorzubereiten, Schwierigkeiten von Lernenden in einer bestehenden Stunde vorherzusehen. Die Skills nutzen das offene Agent-Skills-Format – installierbar mit `npx skills add learning-commons-org/agent-skills` und nutzbar in Claude Code, Cursor oder Codex – und können über einen optionalen MCP-Server auf den Knowledge Graph zugreifen. Das Repository enthält Evaluationsrubriken in `evals/`, und die [Dokumentation](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) erklärt die Skills und Anwendungsfälle; die ersten Skills und Rubriken wurden gemeinsam mit Anthropic entwickelt.

**Ein Curriculum in ein Lernmanagementsystem bringen.** Curriculum Sync ist der Plattformschritt, der eine Standardlandkarte in etwas verwandelt, das ein Kurs im LMS tatsächlich nutzen kann.

## Für wen es gedacht ist

Entwickler, die KI-Funktionen in Produkte für Curriculum und [[assessment|Bewertung]] einbauen, und die Curriculum- oder Standardteams, die die Daten liefern, an denen diese Produkte ausgerichtet werden. [[teacher-role|Lehrkräfte]] können die Agent Skills eigenständig nutzen, doch die Rahmung des Repositories selbst ist Infrastruktur für Menschen, die Werkzeuge ausliefern.

## Anmerkungen und Vorbehalte

Offen im [[open-source|Quellcode]] zu sein macht die Daten nicht offen. Der Code von Knowledge Graph und Evaluatoren steht unter MIT, Agent Skills unter Apache-2.0, während jeder Datensatz sein eigenes Zugangslabel trägt — Open, Open + Gated oder Gated —, und Gated-Inhalte sind nicht von den offenen Lizenzen abgedeckt, die das Repository nennt; prüfen Sie also den Datensatzkatalog, bevor Sie Nutzungsrechte annehmen. Der Prompt-Inhalt der Evaluatoren steht unter CC BY 4.0, doch die annotierten Korpora CLEAR und PERSUADE 2.0, die er verwendet, stehen unter CC BY-NC-SA 4.0. Die Plattform und die dahinterliegenden Datensätze erfordern ein Konto.
