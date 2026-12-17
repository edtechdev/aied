---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
translation_of: "resources/skillnet"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
type: resource
summary: "Selbst gehosteter Open-Source-Kursbaukasten, der ein Thema oder hochgeladene Dokumente in Lektionen, Übungen, einen quellenbasierten Tutor und mit OpenUI spontan erzeugte Oberflächen verwandelt."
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

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**SkillNet** ist ein [[open-source|Open Source]] adaptives Kurssystem aus dem ANFAIA-Projekt, veröffentlicht unter Apache 2.0 und auf eigener Infrastruktur mit Docker betrieben. Sie geben ihm ein Thema oder laden PDF-, DOCX-, Markdown- oder TXT-Material hoch; es baut einen Kurs mit Lektionen und Übungen, besetzt ihn mit einem Tutor, der die eingeschriebenen Quellen abruft und deren Herkunft zurückmeldet, und erfasst Einschreibungen, Versuche und Kompetenzstände. Die Website bezeichnet die Veröffentlichung als in Entwicklung.

## Was man damit tun kann

Das Unterscheidende ist die Oberfläche. SkillNet setzt jede Lernerfahrung mit [OpenUI](https://github.com/thesysdev/openui) zusammen, einem Framework für generative UI, dessen OpenUI Lang ein kompaktes, auf Streaming ausgerichtetes Format für modellseitig erzeugtes Oberflächen-Markup ist; eine Komponentenbibliothek wird in Prompt-Anweisungen übersetzt, und ein Renderer zeichnet das Ergebnis, während die Token eintreffen. SkillNet fixiert die echten Pakete `@openuidev/react-lang@0.2.9` und `@openuidev/lang-core@0.2.10` auf exakte Versionen, erzeugt den Prompt in einem Build-Schritt aus dem eigenen Frontend-Komponentenkatalog und rendert den zurückgegebenen Dialekt über Komponenten, die es selbst registriert. Die Anpassungsdokumentation lässt die reaktive Schicht abgeschaltet: kein Tool-Provider, keine Aktionen, keine Zustandsaktualisierungen zurück ans Modell, sodass Oberflächen pro Lernendem variieren, aber nicht miteinander kommunizieren. Die Lernkomponenten stammen aus einer fixierten Teilmenge von Didact, einer React-Komponentenbibliothek für den Unterricht. Wenn Provider konfiguriert sind, erzeugt es außerdem Podcasts, Infografiken, Foliensätze und vertonte Videos, und eine REST-API plus optionale A2A- und MCP-Adapter lassen andere Werkzeuge es steuern.

## Für wen es gedacht ist

Für Teams im Bereich [[adaptive-learning|adaptives Lernen]], die den ganzen Stack prüfen und hosten wollen, statt eine API aufzurufen; für Lehrende und Kursgestaltende, die lieber eigene Materialien hochladen, als mit einem leeren Modell zu beginnen; und für Entwicklerinnen und Entwickler, die sich für [[generative-ai|generative UI]] als funktionierendes Muster interessieren, denn dies ist ein veröffentlichtes Lernprodukt, das modellgenerierte Oberflächen statt modellgenerierten Text rendert. Es eignet sich auch für organisationales Onboarding, das die Website neben Klassenzimmern und individuellem Lernen nennt.

## Anmerkungen und Vorbehalte

Selbsthosting ist das Zugangsmodell: Die Software ist kostenlos, die Modellinferenz zahlen Sie jedoch selbst, über einen OpenAI-kompatiblen Anbieter oder ein lokales Modell. OpenUI steht bei einer 0.2.x-API, von der seine eigenen Integratoren erwarten, dass sie bricht, weshalb SkillNet exakte Versionen fixiert und einen Drift-Test pflegt. Die abgeschaltete reaktive Schicht ist eine echte Grenze der [[personalized-learning|Personalisierung]]: Das System kann ändern, welche Oberfläche ein Lernender sieht, ihn aber nicht durch sie handeln und das zurückmelden lassen. Die eigene Darstellung der Website ist, dass das gute Erzeugen interaktiver Erfahrungen noch teuer und langsam ist und die frühesten Beispiele Demonstrationen statt einer allgemeinen Fähigkeit sind.

## Verbundene Konzepte

- [[generative-ai|Generative KI]]
- [[adaptive-learning|Adaptives Lernen]]
- [[personalized-learning|Personalisiertes Lernen]]
- [[open-source|Open Source]]
