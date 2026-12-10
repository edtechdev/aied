---
title: "Knowledge Spaces"
type: resource
summary: "Eine kostenlose, MIT-lizenzierte Suite aus zehn Claude Code Agent Skills, die Kursmaterialien in einen Wissensgraphen der Knowledge Space Theory, adaptive Bewertungen und personalisierte Lehrpläne verwandelt."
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
updated: "2026-11-28T18:30:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**Knowledge Spaces** ist eine Suite aus zehn Claude Code Agent Skills des Vanderbilt Data Science Institute, die eine vollständige Pipeline der Knowledge Space Theory auf die eigenen Materialien eines Kurses anwendet. Man gibt ihr einen Lehrplan, ein Lehrbuch oder ein Standarddokument, und die Skills extrahieren atomare Wissenseinheiten, schlagen Voraussetzungsbeziehungen vor, konstruieren die zulässigen Wissenszustände und nutzen diese Struktur dann für adaptive Bewertung und Unterrichtsplanung. Das Ergebnis ist ein [[knowledge-graph|Wissensgraph]] als JSON.

## Was man damit tun kann

Vier Phasen ordnen die Skills. Die Domänenanalyse extrahiert Einheiten und zerlegt Lernziele; der Strukturaufbau erstellt die Voraussetzungsrelation und zählt zulässige Zustände, Ränder und Lernpfade auf; die Anwendung umfasst adaptive Bewertung mit BLIM oder PoLIM, personalisierte Materialerzeugung und Just-in-Time-Vorlesungsplanung; die Pflege aktualisiert die Struktur, wenn sich ein [[curriculum-design|Curriculum]] ändert. Der Validierungs-Skill prüft mathematische und didaktische Eigenschaften, bevor die Struktur verwendet wird. Das Projekt verankert die Pipeline in der Knowledge Space Theory, kompetenzbasierter KST, Formaler Begriffsanalyse und Evidence-Centered Design, mit einer Bibliografie von mehr als 60 Referenzen.

## Für wen es gedacht ist

Lehrende, die die Voraussetzungsstruktur hinter einem Kurs sehen wollen, [[learning-design|Instructional Designer]], die [[adaptive-learning|adaptive]] Lernwege bauen, und Entwickelnde, die ein begründetes Modell statt Ad-hoc-Tagging brauchen. Forschende können die Pipeline nutzen, um Strukturen für Studien zu erzeugen, sollten die entstehenden Graphen aber als Hypothesen behandeln und nicht als validierte Domänenmodelle.

## Hinweise und Einschränkungen

Das Repository ist MIT-lizenziert und kostenlos klonbar, aber kein eigenständiges Werkzeug: Es benötigt die Claude Code CLI und Python 3.9 oder neuer, und der Einsatz der Skills verbraucht Modellkontingent bei Anthropic, sodass die Software kostenlos ist, die Inferenz aber nicht. Claude agiert als Domänenexpertin, wenn Voraussetzungen vorgeschlagen werden, und der Validierungs-Skill prüft interne mathematische und didaktische Eigenschaften, nicht ob diese Beziehungen für ein bestimmtes Curriculum richtig sind; eine Lehrkraft muss den Graphen weiterhin prüfen. Das Projekt ist jung — drei Commits, keine Releases und 35 Sterne und 5 Forks bei der Prüfung am 27. November 2026 —, und die eigenen Beitragshinweise nennen empirische Validierung mit echten Studierendendaten und LMS-Integration als noch offene Arbeit.

## Verbundene Konzepte

[[adaptive-learning|Adaptives Lernen]], [[knowledge-graph|Wissensgraph]], [[assessment|Leistungsbeurteilung]], [[personalized-learning|Personalisiertes Lernen]], [[learning-analytics|Lernanalyse]], [[curriculum-design]], [[intelligent-tutoring|Intelligentes Tutoring]]
