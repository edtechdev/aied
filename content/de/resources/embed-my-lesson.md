---
title: "EmbedMy Lesson"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-13T14:30:00-05:00"
type: resource
summary: "Eine quelloffene App und ein Konnektor für ChatGPT, Claude und Grok, die eine beschriebene Unterrichtsidee in eine spielbare H5P-Aktivität verwandelt – jeden der 55 Inhaltstypen – direkt in der Chat-Antwort, und eine .h5p-Datei für Moodle oder WordPress zurückgibt."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**EmbedMy Lesson** holt die H5P-Erstellung in einen KI-Chat. Beschreiben Sie ein Quiz, ein interaktives Video oder ein verzweigtes Szenario, und die Antwort enthält eine funktionierende Aktivität, die direkt an Ort und Stelle läuft, dazu eine `.h5p`-Datei für Moodle, WordPress oder eine andere H5P-Seite. Es läuft als Konnektor für ChatGPT, Claude und Grok; die Adresse für einen Chat, der eigene Konnektoren aufnimmt, lautet `https://mcp.embed-my.org/mcp`.

## Was man damit tun kann

**Ein [[formative-assessment|formatives Prüfen]] ohne H5P-Installation bauen.** Eine H5P-Aktivität braucht normalerweise eine H5P-Seite, auf der man sie erstellt. Hier wird die Aktivität vom Chat geschrieben und im Browser gebaut, sodass ein Quiz mit fünf Fragen, eine Drag-the-words-Aufgabe, ein Satz Dialogkarten oder ein interaktives Buch in der Antwort ankommt, ohne dass etwas gehostet werden muss. Die App kennt 55 H5P-Inhaltstypen, fragt sie beim Namen ab oder wählt einen aus einer Beschreibung.

**Eigenes Material in eine Aktivität verwandeln.** Ausgangspunkt kann ein Thema, eingefügter Text, ein PDF oder ein Video von YouTube oder Vimeo sein. Bei Video sieht sich der Chat den Clip nicht an: Sie geben seine Länge und seinen Inhalt an, und er platziert Fragen zu Zeitpunkten, die Sie anschließend prüfen, indem Sie die Aktivität durchspielen.

**Das Ergebnis woandershin mitnehmen.** Jede Karte lädt ein standardmäßiges `.h5p`-Paket herunter, sodass ein im Chat erstelltes Artefakt über das eigene [[learning-design|Kursdesign]] und LMS der Einrichtung ausgeliefert werden kann.

**Durch Nachfragen iterieren.** „Machen Sie die zweite Frage einfacher“ erzeugt eine neue Karte mit der geänderten Aktivität statt einer Editorsitzung.

## Für wen es gedacht ist

Lehrkräfte und Instructional Designer, die H5P-artige Interaktivität wollen, aber keinen Server, keine Plugin-Installation und keinen H5P-Editor zum Erlernen. Es eignet sich auch für alle, die [[generative-ai|generative KI]] bereits für Unterrichtsmaterial nutzen und die Ausgabe in einem portablen Format statt als Textwand wollen. Eine Chat-App, die Konnektoren annimmt, ist die einzige Voraussetzung, und dieses Abonnement sind die eigentlichen Kosten.

## Anmerkungen und Vorbehalte

Es ist kostenlos, MIT-lizenziert und braucht kein Konto; die Seite sagt, Dateien blieben auf dem Gerät und der Server behalte nichts, mit Details auf ihrer Datenschutzseite. Die Effizienzbehauptung – dass etwa 70% einer Aktivität vom Browser-Build geschrieben werden, 1,730 Token gegenüber 5,680 für dieselbe Lektion, die man einfach so abfragt – ist die eigene Messung des Projekts zur [[llm|Modell]]-Ausgabe und als Richtung brauchbar, nicht als Benchmark. Die generierten Fragen stammen vom Chat, jede Aktivität muss also geprüft werden, bevor Lernende ihr begegnen. Pakete werden mit aktuellen H5P-Bibliotheken gebaut und brauchen Moodle 4.5.11, 5.0.7, 5.1.4 oder neuer oder das WordPress-H5P-Plugin 1.17 oder neuer. Die Seite ist nicht mit der H5P Group verbunden.

## Verbundene Konzepte

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
