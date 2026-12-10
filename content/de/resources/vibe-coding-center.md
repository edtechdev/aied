---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Ein Field Guide für Lehrkräfte zum Bauen einer statischen Bildungswebsite mit einem KI-Coding-Assistenten: vier Markdown-Anweisungsdateien für Design, Sicherheit, Datenschutz von Lernenden und Reparatur, dazu eine Bibliothek agententauglicher Skills und ein herunterladbares Bundle."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-11-29T11:25:55-05:00"

---


*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**The Vibe-Coding Center** ist Miguel Guhlins kostenloser Field Guide für eine [[teacher-role|Lehrkraft]], die mit einem KI-Coding-Assistenten eine kleine statische Bildungswebsite per [[vibe-coding|Vibe Coding]] bauen will – ein Exit Ticket, ein Quiz, ein Klassenportfolio –, ohne einen offengelegten API-Schlüssel oder Daten von Lernenden mit auszuliefern.

## Was man damit tun kann

Vier Anweisungsdateien tragen die Anleitung: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` und ein neuerer vierter Leitfaden, Vibe-Code Rescue, zum Stabilisieren eines Projekts, das immer wieder bricht. Laden Sie sie in ein Projektverzeichnis herunter, zusammen mit einer ausgefüllten `PROJECT_BRIEF.md`, die festhält, was Sie bauen und wem es dient, und bitten Sie den Assistenten dann, alle vier zu lesen und anzuwenden; der Leitfaden sagt ausdrücklich, dass Anwesenheit keine Aktivierung ist, die Dateien müssen in der Anfrage also benannt werden. Lesbare Leitfäden erklären jede einzelne, darunter eine Anleitung „Vier Prüfungen vor dem Teilen“: weniger Daten von Lernenden erheben, einen offengelegten API-Schlüssel prüfen, das Design eines Werkzeugs an seine Lernaufgabe anpassen und einen Fehler reproduzieren und beheben, bevor man der Korrektur traut.

Neben den Leitfäden steht eine Bibliothek mit 25 wiederverwendbaren Skills für Lern-, Schreib-, Evidenz- und App-Entwicklungs-Workflows, jede als Markdown mit einem Setup-Prompt und einem Use-Prompt geliefert, dazu Konzeptskizzen und Hero-Illustrationen, die fertige Apps eher andeuten als liefern. Jeder Skill lässt sich auch innerhalb eines Projekts als Agent-Skill anlegen. Das vollständige Bundle enthält die vier vorgestellten Leitfäden, 29 agententaugliche Skill-Dateien — die Leitfäden selbst mitgezählt —, die SecureVCC-Referenz- und Provenienzdateien, Zeigerbeispiele für AGENTS.md und CLAUDE.md, die Hero-Art und beide visuellen Erklärstücke sowie den Website-Quellcode mit Skripten zur Ressourcenprüfung und zum Neuaufbau. Ein SHA-256-Manifest liegt dem Download bei, und das Lesen braucht kein Konto.

Die begleitende Seite mit [EduSynth-Hub-Beispielen](https://mguhlin.github.io/funquiz/examples.html) zeigt die Ergebnisse als funktionierende statische Werkzeuge statt als Screenshots: einen Exit-Ticket-Generator, der eine Frage auf einer gewählten Stufe der SOLO-Taxonomie schreibt, ein Studierendenportfolio, das eine einzige HTML-Datei auf GitHub Pages ist, und eine durchsuchbare Ressourcenbibliothek für die berufliche Weiterbildung, die alle clientseitig ohne LMS-Login laufen.

## Für wen es gedacht ist

Lehrkräfte und [[learning-design|Instructional Designer]] in [[k-12|K-12]] und [[higher-ed|Hochschule]], die beschreiben können, welches Werkzeug sie wollen, und bereit sind zu prüfen, was der Assistent erzeugt hat. Es eignet sich auch für einen Fachbereich, der eine gemeinsame Checkliste will, bevor jemand ein schülerseitiges Werkzeug veröffentlicht, und für Lehrende, die [[ai-literacy|KI-Kompetenz]] durch Bauen statt durch Kritik vermitteln.

## Anmerkungen und Vorbehalte

Das Zentrum ist eine Anleitung, kein Compliance-Produkt: Der Bildungsleitfaden trennt technische Schutzmaßnahmen von rechtlicher Prüfung und schulischer Genehmigung, eine technische Prüfung ersetzt also keines von beiden. Der Sicherheitsleitfaden verlangt Quellenbelege und sichere synthetische Tests, statt einen versteckten Button, einen funktionierenden Login oder einen sauberen Scanner-Bericht als Beweis dafür zu nehmen, dass private Informationen geschützt sind. Der Neuaufbau der veröffentlichten HTML-Seiten braucht Python und die in `requirements.txt` aufgeführte Abhängigkeit, eine Build-Abhängigkeit und keine Besucherabhängigkeit. Das Repository steht unter MIT-Lizenz, während Kunstwerke Dritter und die verlinkten Projekte ihre eigenen Bedingungen behalten, dokumentiert in `CREDITS.md`; die Seite schreibt die Designverfeinerung unslop von Damir Sokolovsky unter CC BY 4.0 zu.
