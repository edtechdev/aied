---
title: "Ausgearbeitete Beispiele"
created: "2026-11-28T18:40:00-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_faqs: [when-should-an-ai-tutor-help]
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026]
translation_of: concepts/worked-examples
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Ausgearbeitete Beispiele** — vollständig oder teilweise gelöste Aufgaben, die eine [[learners|lernende Person]] studiert, bevor sie ähnliche ohne Hilfe versucht. Die instruktionale Behauptung ist, dass Novizinnen und Novizen Arbeitsgedächtnis darauf verwenden, eine Aufgabenstellung in einen Lösungsweg zu übersetzen, und ein Beispiel diesen Weg zeigt, sodass der Aufwand ins Verstehen statt ins Suchen geht. Die Behauptung gilt vor allem für Lernende ohne das relevante [[prior-knowledge|Vorwissen]] und vor allem für Fähigkeiten statt für Fakten, weshalb ausgearbeitete Beispiele besser als geplantes Scaffolding funktionieren denn als Standardinventar des Unterrichts.

## Fragen zum Nachdenken

- Wenn Sie eine Lösung an der Tafel zeigen, was sollen Studierende tun, während Sie sie zeigen? Wenn Sie die Tätigkeit nicht benennen können, was lernen sie dann?
- Ausgearbeitete Beispiele helfen Novizinnen und Novizen und können Studierenden schaden, die das Vorwissen bereits haben. Woran würden Sie erkennen, zu welcher Gruppe eine gegebene studierende Person gehört, bevor Sie wählen?
- Ein ausgearbeitetes Beispiel entfernt die Suche, die [[problem-solving|Problemlösen]] aufwendig macht. Wann hilft dieses Entfernen, und wann nimmt es das Lernen weg?
- Studierende bevorzugen oft das statische Beispiel gegenüber einer interaktiven Version. Was sagt diese Präferenz darüber, wofür sie es nutzen?
- Wenn ein [[intelligent-tutoring|KI-Tutor]] auf Anfrage ein Beispiel erzeugen kann, was hindert es daran, die Standardantwort auf jedes Ringen zu werden?

## Einführung

Ausgearbeitete Beispiele liegen an der Grenze zwischen Unterstützung und Instruktion. In der klassischen Darstellung wird eine Lösung in Schritte zerlegt und eine lernende Person studiert die Schritte, mit dem Ziel, die Regel zu induzieren, die sie verbindet. Die Alternative ist ungeleitete Übung, in der die lernende Person nach der Methode sucht — produktiv für manche Aufgaben und frustrierend für andere.

Die Unterscheidung zählt im KI-unterstützten Unterricht mehr als in Lehrbüchern, weil ein Tutor für jedes Problem zu jedem Zeitpunkt ein Beispiel erzeugen kann. Diese Verfügbarkeit verwandelt ein gestaltetes Scaffold in ein umgebendes, und der Unterschied zwischen beiden entscheidet über die Lernergebnisse.

## Warum sie wirken, und für wen

Der Mechanismus betrifft [[cognitive-psychology|Aufmerksamkeit]]. Wenn eine lernende Person kein relevantes Vorwissen hat, verbraucht eine Aufgabenstellung plus leere Seite Aufmerksamkeit für die Auswahl des Verfahrens, und wenig bleibt für das Verstehen der Struktur. Ein Beispiel liefert die Struktur, sodass dieselbe Aufmerksamkeit darauf gehen kann, warum jeder Schritt folgt.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusufs Experimente mit GenAI-Unterstützung]] zeigen die Grenze deutlich. Unterstützung reduzierte extraneous Load und hob die ungestützte Leistung am stärksten bei Lernenden mit geringerer Expertise, und detaillierte Anleitung half ihnen. Bei Lernenden mit höherer Expertise hob dieselbe starke Anleitung den extraneous Load und senkte die Werte, weil die Anleitung zu verarbeitendes Material geworden war statt leihbare Struktur. Das ist der Expertise-Reversal-Effekt, und er ist der wichtigste einzelne Vorbehalt für alle, die versucht sind, Beispiele über eine Kohorte hinweg zu standardisieren.

[[naim-bypass-offload-scaffold-llm-learning-2026|Eine Studie zu Bypass-, Offload- und Scaffold-Pfaden mit LLMs]] verortet dieselbe Moderation im Vorwissen: Dieselbe Unterstützung, die für eine studierende Person ein [[scaffolding|Scaffold]] ist, ist für eine andere ein Bypass. [[llm-adaptive-programming-error-explanations-2026|Arbeit zu adaptiven Fehlererklärungen im Programmieren]] macht die Designkonsequenz explizit, indem sie Expertise-Reversal als Grund behandelt, die Menge der Anleitung anzupassen, statt im Voraus ein Niveau zu wählen.

## Die Vorbehalte, die entscheiden, ob ein Beispiel hilft

**Was das Wissen ist, entscheidet das Verhältnis.** [[rachatasumrit-example-problem-ratio-2026|Ein Experiment, das die Mischung aus Beispielen und Aufgaben manipulierte]] fand, dass das Optimum vom Inhalt abhängt: Beispiele zu studieren unterstützte generalisierbares Fähigkeitslernen, während Übungsabfrage wortgetreues Faktenlernen unterstützte, ohne ein einziges Beispiel-zu-Aufgabe-Verhältnis, das zu beidem passte. Ein Kurs, der sich auf einen Zeitplan festlegt, optimiert für eine Art von Wissen und vernachlässigt die andere.

**Das Darbietungsformat kauft [[usability-research|Usability]], nicht Lernen.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Ein Vergleich eines statischen ausgearbeiteten Beispiels, eines KI-skriptierten ausgearbeiteten Beispiels und eines konversationellen intelligenten Beispiels]] fand, dass sich jede Bedingung verbesserte, ohne verlässlichen Unterschied im Lernen zwischen ihnen. Bei einer Nachbefragung nach vier Wochen schnitt die statische Bedingung besser ab als die Skript-Bedingung, und Studierende mit freier Wahl nutzten überwiegend das statische Material. Die konversationelle Version erreichte höhere Werte bei der Usability. Ein KI-Wrapper muss sich daher über Engagement oder Verfügbarkeit rechtfertigen, nicht über Lernen.

**Beispiele können den Aufwand verdrängen, der Verstehen erzeugt.** Ausgearbeitete Beispiele gehören zur selben Familie wie [[desirable-difficulties|wünschenswerte Schwierigkeiten]], aber sie zeigen in die andere Richtung: Sie entfernen eine Schwierigkeit absichtlich. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Arbeit zu perzeptuellem Scaffolding in der Mathematik]] zeigt die Spannung in der Praxis, wo Unterstützung, die ein Problem lesbar macht, es auch zu leicht machen kann, damit zu denken. Die Frage ist nicht, ob es Scaffolding geben soll, sondern welche Verarbeitung das Scaffold der lernenden Person überlässt.

**Adaptive Zeitplanung übertrifft eine feste Diät.** [[adaptive-scaffolding-cognitive-engagement-its|Eine Intelligent-Tutoring-Studie, die adaptive Strategien verglich]] fand beide adaptiven Strategien besser als nicht-[[adaptive-learning|adaptive Instruktion]], und die [[reinforcement-learning|Bestärkendes Lernen]]-Strategie wählte für die meisten ihrer Zuweisungen angeleitete Beispiele und übertraf dennoch eine feste Sequenz. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] kommt von der [[help-seeking|Hilfesuche]]-Seite zum selben Schluss: adaptives Timing, das nur bei vagen Fragen auslöst, vermeidet, zum Expertise-Reversal-Problem zu werden. OATutor zeigt dasselbe Prinzip in einem [[open-source|Quelloffene Software]]-Tutor, in dem beispielgeleitete Übung sequenziert statt überall angeboten wird.

**Ein ausgearbeitetes Beispiel ist kein Ersatz für Feedback zum eigenen Versuch der lernenden Person.** Die Beispielliteratur betrifft den Erstaufbau. Sobald eine studierende Person Arbeit produziert, verschiebt sich die Frage darauf, was das [[feedback|Feedback]] über ihren Versuch sagt, und ein Beispiel einer korrekten Lösung beantwortet eine andere Frage.

## Beispiele mit KI nutzen, ohne zu viel zu scaffolden

Das praktische Risiko in einem KI-unterstützten Kurs ist, dass das Beispiel zur ersten Antwort auf jede Schwierigkeit wird. [[ai-particle-physics-education-redesign-2026|Eine Neugestaltung eines Teilchenphysikkurses]] baute Beispiele in eine Sequenz aus Vorbereitung des Vorwissens, ausgearbeiteten Beispielen, Feedback und Konsolidierung ein, was das Muster ist, das die Belege stützen: Beispiele vor der Übung platziert, zurückgezogen, wenn die Kompetenz wächst.

Zwei Designregeln folgen aus den Studien oben. Erstens: Binden Sie das Beispiel an das Wissen, das gelernt wird — Beispiele für Fähigkeiten, Übung und Abruf für Fakten. Zweitens: Machen Sie den Rückzug zu einer sichtbaren Regel statt zu einer Ermessensfrage, damit eine studierende Person, die das Beispiel nicht mehr braucht, es nicht weiter erhält.

Die schwierigere Regel betrifft das Timing. Eine studierende Person, die es noch nicht versucht hat, weiß nicht, wonach sie in einem Beispiel suchen soll, und eine, die produktiv gerungen hat, ist bereit, die Struktur zu sehen. Das Beispiel nach einem Versuch zu platzieren — auch einem erfolglosen — bewahrt das [[desirable-difficulties|produktive Ringen]], das das Beispiel informieren soll.

Der Zugang zu einem [[generative-ai|generativen Löser]] ist ein anderes Designproblem als das Präsentieren eines statischen Beispiels. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González und Dans Álvarez de Sotomayor (2026)]] schlagen *produktive kognitive Latenz* vor: das regulierte Intervall, in dem eine formativ wertvolle Operation noch von der lernenden Person ausgeführt werden muss, bevor das System sie auflöst. Das Paradox, das sie benennen, ist dieselbe Asymmetrie, die den Beispielgebrauch bestimmt: Lernende mit mehr Wissen können Unterstützung besser bewerten, sodass ungeregelter Zugang die Lücke weitet, die er schließen soll. Ihre Regel ist, dass das Intervall gestaltet und nicht einer festen Verzögerung überlassen wird.

## Implikationen für die Praxis

- **Platzieren Sie Beispiele vor der Übung, nicht an ihrer Stelle.** Studieren Sie einen gelösten Fall, versuchen Sie dann einen ähnlichen ohne Hilfe, vergleichen Sie dann. Der Vergleich ist der Ort, an dem das Lernen konsolidiert wird.
- **Passen Sie das Beispiel an das Vorwissen an.** Studierende mit dem relevanten Hintergrund gewinnen weniger und können verlieren; lassen Sie sie zuerst versuchen und das Beispiel als Referenz konsultieren.
- **Beispiele für Verfahren, Übung für Fakten.** Ein einziges Beispiel-zu-Aufgabe-Verhältnis über einen Kurs hinweg wird für die Hälfte seines Inhalts falsch sein.
- **Erwarten Sie nicht, dass ein KI-geliefertes Beispiel mehr lehrt.** Es mag brauchbarer und verfügbarer sein; die Lernbelege zeigen nicht, dass es ein gut gemachtes statisches Beispiel übertrifft.
- **Bewahren Sie das Ringen vor der Vorführung.** Ein Beispiel, das vor jedem Versuch angeboten wird, entfernt die Suche, die die folgende Erklärung bedeutungsvoll macht.

## Verbreitete Fehlvorstellungen

- **„Mehr ausgearbeitete Beispiele bedeuten mehr Unterstützung.“** Jenseits des Punkts, an dem eine lernende Person die Struktur hat, fügt ein Beispiel zu verarbeitendes Material hinzu statt leihbare Struktur, und Studierende mit höherer Expertise schneiden damit schlechter ab.
- **„Ein konversationelles Beispiel muss mehr lehren als ein gedrucktes.“** Usability und Präferenz bewegten sich im Vergleich; das Lernen nicht, und Studierende wählten die statische Version, als sie die Wahl hatten.
- **„Ausgearbeitete Beispiele und produktives Ringen sind Gegensätze, also wählen Sie eines.“** Sie sind sequenziert: Das Ringen macht das Beispiel lesbar, und das Beispiel macht das nächste Ringen produktiv.
- **„Beispiele sind eine sichere Voreinstellung, weil sie niemandem schaden können.“** Sie können es, für Lernende, die das Wissen bereits haben, und sie können still die [[retrieval-spacing-interleaving|Abrufübung]] ersetzen, die Fakten brauchen.
