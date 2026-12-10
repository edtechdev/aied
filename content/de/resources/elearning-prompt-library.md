---
title: "eLearning-Prompt-Bibliothek und ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-11-28T17:46:00-05:00"
type: resource
summary: "Sunil Iyers zwei Instructional-Design-Repositories: eine Prompt-Bibliothek mit 22 kopierfertigen KI-Prompts, jeder mit der Lerntheorie versehen, die er anwendet, und ActionMap Prompt Studio, ein reiner Browser-Builder, der ein Leistungsziel und eine SOP in einen JSON-Prompt verwandelt und die Antwort des Modells in einer festen, barrierefreien Shell rendert."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

Die **eLearning-Prompt-Bibliothek** ist ein GitHub-Repository von Sunil Iyer, das [[prompt-engineering|KI-Prompts]] versammelt, die für Instructional Designer, eLearning-Entwickler und Projektmanager im L&D-Bereich geschrieben wurden. Zweiundzwanzig Prompt-Dateien liegen in sieben Kategoriefaltern — [[learning-design|Instructional Design]], Content-Entwicklung, Articulate Storyline und Rise, Assessment, Projektmanagement, QA und Review sowie KI-Medien. Jede Datei ist ein Kopier-und-Einfügen-Block mit Platzhaltern in eckigen Klammern, und jede nennt die [[learning-theories|Lerntheorie]], die sie anwendet; ein begleitendes Referenzdokument listet sechzig Theorien in sechs Familien. Die These des Autors ist, dass generische Prompts Inhalte erzeugen, die unterrichtlich aussehen, ohne in der Art und Weise verankert zu sein, wie Menschen lernen, und dass die Kennzeichnung jedes Prompts mit einer benannten Theorie den Satz brauchbar macht.

**ActionMap Prompt Studio** ist der reine Browser-Begleiter desselben Autors unter [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Es nimmt ein Leistungsziel und eine Quellprozedur entgegen, wählt eine primäre und eine sekundäre Theorie aus demselben Satz von sechzig Theorien und setzt einen Master-Prompt zusammen, dessen Ausgabe auf JSON beschränkt ist. Der Prompt wird von Hand in Gemini, Claude oder [[generative-ai|ChatGPT]] kopiert, die Antwort wieder eingefügt, und eine feste Kurs-Shell rendert sie in eine einzelne, in sich geschlossene `.html`-Datei. Nichts läuft auf einem Server, und es ist kein API-Schlüssel beteiligt.

## Was man damit tun kann

Die Bibliothek ist nach Produktionsaufgabe und nicht nach Werkzeug geordnet. Ihre Instructional-Design-Prompts decken Lückenanalyse gegenüber der [[bloom-taxonomy|Bloom-Taxonomie]], ein Audit der kognitiven Belastung, die Überführung von SME-Notizen in einen Unterrichtsentwurf, die Auswahl einer Theorie, die Planung eines Gagné-Moduls mit neun Ereignissen, Action Mapping und ein UDL-Barrierefreiheitsaudit ab. Content-Prompts bauen Storyboard-Gerüste, Erzählskripte und eine ARCS-Motivationsprüfung. Die Storyline- und Rise-Prompts behandeln Triggerlogik, die Abfolge von Rise-Blöcken und HTML5-Interaktionsspezifikationen; die Assessment-Prompts decken verzweigte Szenarien, Fragenpools und Kirkpatrick-Evaluationsplanung ab; und zwei Projektmanagement- sowie zwei QA-Prompts runden den Satz ab.

Die Prompts sind werkzeugunabhängig — das README sagt, sie laufen in Claude, ChatGPT oder Gemini — und der Beitragsleitfaden bittet jede Autorin und jeden Autor um drei bis fünf kurze „Notes“ mit Iterationstipps.

Das Studio macht aus demselben Theoriesatz einen Produktionsweg in drei Schritten. Man gibt das Ziel und die SOP ein; die Entscheidungsmaschine wählt die Theorien und bettet Regeln für Verben der revidierten Bloom-Taxonomie sowie eine Lesbarkeitsgrenze der achten Klasse in den Prompt ein; man kopiert den Prompt in ein Modell und fügt das JSON wieder ein. Die Shell liefert dann das Layout, sodass ein Modell, das schlechtes Markup schreibt, die Seite nicht zerstören kann.

Sein Repository enthält zwei Exporte aus einem Quelldokument, einer SOP zur Phishing-Reaktion: eine passive Lernseite mit Wendekarten und Bewertung Richtig/Falsch und eine action-gemappte Simulation, die mit einer gefälschten Führungskräfte-E-Mail beginnt und Konsequenzen auf einer Zeitachse meldet. Dieses Paar ist die deutlichste Demonstration der Behauptung des Autors, und es ist der eigene Vergleich des Autors, kein unabhängiger Test.

Die Ausgabe ist eine einzelne HTML-Datei, die laut README für Webhosting, ein Rise-360-Embed oder SCORM-Verpackung geeignet ist.

## Für wen es gedacht ist

Für Instructional Designer und Entwicklerinnen und Entwickler von Bildungstechnologie, die einen mit einer Theorie gekennzeichneten Ausgangspunkt statt einer leeren Promptbox wollen, und für L&D-Teams, die Kurse in Articulate Rise oder Storyline bauen. Es passt zu jemandem, der bereits weiß, welche Theorie zu einem Projekt passt, und das Gerüst des Prompts will. Es ist ein Satz für professionelle Produktion, gerichtet auf Erwachsenen- und [[professional-training|Arbeitsplatzlernen]], kein Klassenzimmer-Werkzeug für Studierende.

Das Studio passt zu derselben Person in einer späteren Phase, wenn das Ergebnis ein Szenario statt eines Dokuments ist. Es verlangt eine Quellprozedur, ist also ein Arbeitsplatz- oder Compliance-Werkzeug, bevor es ein Lehrwerkzeug ist.

## Anmerkungen und Vorbehalte

- **Die Zählungen widersprechen sich.** Das README-Badge der Bibliothek und ihre Kategorietabelle sagen beide 23 Prompts; das Repository enthält 22 Markdown-Prompt-Dateien, und seine eigene Indextabelle endet bei 22.
- **Die Theorie-Kennzeichnung ist die eigene Zuordnung des Autors.** Nichts bestätigt, dass ein Prompt die Theorie anwendet, die er nennt. „Evidenzbasiert“ und „produktionsreif“ sind Behauptungen des Autors, und jede Ausgabe braucht vor dem Einsatz in einem Kurs noch eine fachliche Prüfung. Die Bibliothek mit sechzig Theorien im Studio ist dieselbe ungeprüfte Zuordnung.
- **Barrierefreiheit ist eine Behauptung, kein Audit.** Die Shell des Studios wird als gesperrt und WCAG 2.1 AA konform beschrieben, und es wird keine Prüfung durch Dritte gemeldet. Behandle sie als besseren Ausgangspunkt als eine von einem Modell geschriebene Seite, nicht als Compliance-Nachweis.
- **Der Demo-Vergleich ist der des Autors.** Zwei Exporte aus einer SOP zeigen eine passive Seite neben einer action-gemappten Simulation; ob die zweite mehr lehrt, wird nicht gemessen.
- **Die Lizenzen unterscheiden sich.** Die Prompt-Bibliothek ist MIT-lizenziert, frei zu kopieren und mit Namensnennung anzupassen. Das Studio-Repository nennt keine Lizenz, sein Code ist also lesbar, aber nicht zur Wiederverwendung lizenziert.
- **Sehr jung und ungeprüft.** Die Bibliothek hat einen Beitragenden und zwei Sterne und wurde am 15. November 2026 angelegt; das Studio wurde am 26. November 2026 mit acht Commits und zwei Sternen angelegt. Für keines von beiden sind Releases veröffentlicht. Die Adoptionszahlen sind wie am 28. November 2026 abgelesen.
- **Modellabhängig.** Die Ausgabequalität des Studios hängt vom JSON ab, das ein Modell zurückgibt; eine fehlerhafte Antwort und eine ungeeignete Theorieauswahl landen beide unverändert in der Shell.
