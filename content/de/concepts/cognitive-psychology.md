---
title: Kognitionspsychologie
created: "2026-08-27T10:52:12-04:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
translation_of: concepts/cognitive-psychology
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]

---


*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Kognitionspsychologie / Kognitivismus** — die Familie von Theorien, die Lernen durch interne mentale Prozesse erklärt — Aufmerksamkeit, Wahrnehmung, Gedächtnis, Schlussfolgern und Metakognition — statt allein durch beobachtbares Verhalten. In [[ai-education|KI in der Bildung]] gründen kognitivistische Annahmen hinter den charakteristischsten Beiträgen des Feldes: [[intelligent-tutoring|intelligente Tutorensysteme]], die Wissen der Lernenden modellieren, [[knowledge-tracing|Wissensstandsverfolgung]] und [[cognitive-diagnosis|Kognitive Diagnose]], die verfolgen, was eine lernende Person weiß, auf Fehlerdiagnose gegründete [[feedback|Feedback]]-Designs und die gesamte Familie der [[student-modeling|Lernendenmodellierung und adaptiven Instruktion]]. Kognitivismus ist der Mittelweg zwischen [[behaviorism|Behaviorismus]] (Lernen als Verhaltensänderung) und [[constructivist|Konstruktivismus]] (Lernen als aktive Sinnstiftung), und er ist die theoretische Linse, die am engsten mit der Computermetapher des Geistes verknüpft ist, die die frühe AIED bewegte.

## Fragen zum Nachdenken

- Wenn Sie an „Lernen“ denken, stellen Sie sich dann eine Veränderung dessen vor, was jemand tut, oder eine Veränderung dessen, was jemand weiß und abrufen kann? Wie könnte diese Unterscheidung verändern, wie Sie beurteilen, ob ein KI-Tutoring-Werkzeug tatsächlich funktioniert?
- KI-Tutoring baut auf einer „Computermetapher“ auf — der Behandlung des Geistes als informationsverarbeitendes System mit Gedächtnisgrenzen. Wo fühlt sich diese Metapher mächtig an, und wo könnte sie etwas Wichtiges daran verfehlen, wie Menschen lernen?
- Ein KI-Werkzeug lässt eine Aufgabe mühelos erscheinen: Es erklärt den nächsten Schritt, reduziert Reibung, und die lernende Person leistet damit blendend. Zählt das als erfolgreiches [[teacher-role|Lehren]]? Wie würden Sie wissen, ob die lernende Person es nun ohne das Werkzeug kann?
- Die [[cognitive-load-theory|Cognitive Load Theory]] unterscheidet intrinsische, extrinsische und germane kognitive Last. Wenn Sie einen KI-Assistenten entwerfen müssten, welche Art von Last würden Sie bewusst zu reduzieren versuchen, und welche wären Sie vorsichtig, NICHT zu entfernen?
- Wenn eine lernende Person weiß, dass sie Gedächtnis und Schlussfolgern an eine KI auslagern kann, wann ist das eine kluge Strategie und wann eine Abkürzung, die Lernen leise verhindert? Was bestimmt den Unterschied?
- Kognitivismus nimmt an, dass Wissen in Komponenten zerlegt und über die Zeit verfolgt werden kann. Was könnte verloren gehen, wenn wir das Verständnis einer lernenden Person auf eine Menge verfolgbarer Wissenskomponenten reduzieren?

## Einführung

Kognitionspsychologie ist die [[learning-theories|Lerntheorietradition]], die Lernen als Veränderung interner mentaler Repräsentationen behandelt — Konzepte, Schemata und Prozeduren im Gedächtnis — statt als Veränderung beobachtbaren Verhaltens. Ihr Vokabular der Informationsverarbeitung (Aufmerksamkeit, Enkodierung, Abruf, begrenztes Arbeitsgedächtnis) lieferte sowohl die diagnostische Sprache für Lernschwierigkeiten als auch die Architektur hinter [[intelligent-tutoring|Intelligentes Tutoring]] und [[knowledge-tracing|Wissensstandsverfolgung]]: Systemen, die den internen Zustand einer lernenden Person erschließen und sich anpassen. Sie bleibt der Bezugsrahmen für [[metacognition|Metakognition]], [[desirable-difficulties|wünschenswerte Schwierigkeiten]] und [[self-regulated-learning|selbstreguliertes Lernen]] in dieser Wissensbasis.

[[seeing-cognitive-representations-eeg-reconstruction|Su et al. (2026)]] rekonstruierten Bilder aus dem EEG von Lernenden während Wissenschaftsvideos und fanden, dass die Treue der Repräsentation der Testerfolg folgte (Regressionskoeffizient 0,8481, R² = 0,79) — direkter Beleg dafür, dass ein Maß interner Repräsentation die Enkodierung indizieren kann

## Kernideen

- **Lernen ist eine Veränderung interner mentaler Repräsentationen.** Kognitivismus vertritt, dass Lernen den Erwerb, die Speicherung und die Reorganisation von Wissen im Gedächtnis umfasst — Konzepte, Schemata und Prozeduren — statt nur eine Veränderung der beobachtbaren Reaktion. Was eine lernende Person *weiß und abrufen kann*, zählt, nicht nur, was sie tut.
- **Die Informationsverarbeitungs-(Computer-)Metapher.** Der Geist wird als informationsverarbeitendes System mit Kapazitäten und Engpässen behandelt — [[item-response-theory|Messung]] latenter Fähigkeit, Arbeitsgedächtnisgrenzen, Enkodierung und Abruf —, was genau das Modell ist, das KI-Tutoring (ein Computerprogramm, das die Kognition der Lernenden modelliert und sich anpasst) zur natürlichen Passung machte.
- **Aufmerksamkeit und Gedächtnis sind begrenzt.** Das Arbeitsgedächtnis hat begrenzte Kapazität; dauerhaftes Lernen erfordert Enkodierung in das Langzeitgedächtnis durch Wiederholung, Elaboration und [[retrieval-spacing-interleaving|Abrufübung]]. Das verbindet Kognitivismus mit [[research-methods-aied|Forschung]] zu [[cognitive-offloading|kognitiver Auslagerung]] (Delegation von Gedächtnis/Verarbeitung an externe Werkzeuge) und zur „Leistungs-Lernen-Lücke“, wenn KI Abruf und Übung umgeht.
- **Metakognition reguliert Kognition.** [[metacognition|Metakognition]] — das Überwachen und Kontrollieren des eigenen Denkens — ist ein ausgeprägt kognitivistisches Konstrukt, und es erklärt, warum die Kalibrierung der Lernenden darüber, wann sie sich auf KI verlassen, für das Lernen zählt (siehe [[cognitive-offloading|Kognitive Auslagerung]] und [[self-regulated-learning|Selbstreguliertes Lernen]]).
- **Wissen ist zerlegbar und verfolgbar.** Kognitivistische AIED nimmt an, dass Wissen der Lernenden als Komponenten repräsentiert und über die Zeit verfolgt werden kann — die Grundlage von [[knowledge-tracing|Knowledge Tracing]], [[cognitive-diagnosis|kognitiver Diagnose]] und [[item-response-theory|Item-Response-Theorie]]. Verfolgbarkeit ist auch eine Zurechnungsregel. Vier [[knowledge-tracing|Wissensstandsverfolgung]]-Aktualisierungsregeln liefen über dieselben ASSISTments-Ereignissequenzen: Jede unterstützte Erledigung zu verbuchen erklärte 93,9% der Studierenden-Kompetenz-Paare als beherrscht, gegenüber 72,8%, wenn unterstützte Zeilen als fehlgeschlagene erste Versuche gelesen wurden. Paare, die die großzügige Regel früh als beherrscht erklärte, erreichten später 0,709 unassistierte Genauigkeit, gegenüber 0,857, wo die Regeln übereinstimmten ([[crediting-assisted-work-inflates-mastery-2026|Srivastava, 2026]]). Das Modell verfolgt nur, was die Evidenzregel zu zählen erlaubt.

## Kognitivismus und KI in der Bildung

### Die kognitivistische Herkunft der AIED

Kognitivismus ist wohl die Theorie, die am meisten dafür verantwortlich ist, dass es KI in der Bildung überhaupt gibt. Die frühen kognitiven Tutoren (z. B. Andersons ACT-R-basierte Tutoren) [[embodied-learning|verkörperten]] die Annahme, dass Lernen als Produktionsregeln modelliert werden könnte und dass ein System verfolgen könnte, welche Regeln eine lernende Person beherrscht. Das produzierte die kanonische Architektur, die das Feld noch definiert: ein Domänenmodell, ein [[student-modeling|Lernendenmodell]], das den Wissensstand der lernenden Person verfolgt, und ein [[pedagogy|pädagogisches]] Modell, das Instruktion anpasst — alle kognitivistischen Ursprungs. Modernes [[knowledge-tracing|Knowledge Tracing]] (Bayesianisch, Deep-Learning und IRT-basiert) und [[cognitive-diagnosis|kognitive Diagnose]] setzen diese Tradition fort. Dieselbe Annahme untermauert [[intelligent-tutoring|intelligentes Tutoring]], [[adaptive-learning|adaptives Lernen]] und [[personalized-learning|personalisiertes Lernen]], die in der Wissensbasis unter dem Dach [[student-modeling|Lernendenmodellierung und adaptive Instruktion]] gebündelt sind.

### Kognitive Last und die Gestaltung von Instruktion

Die Cognitive Load Theory (CLT) ist das am weitesten angewandte kognitivistische Rahmenwerk im [[learning-design|Instruktionsdesign]]: Sie unterscheidet intrinsische Last (Aufgabenkomplexität), extrinsische Last (Darstellungsreibung) und germane Last (schemabildende Anstrengung). Gut gestaltete KI sollte extrinsische Last reduzieren und germane Verarbeitung bewahren; schlecht integrierte KI reduziert alle drei und lässt vollendete Aufgaben mit leerem Lernen zurück. Die Arbeitsgedächtnisrahmung der CLT ist auch zentral für die Debatten über [[cognitive-offloading|kognitive Auslagerung]] — ob KI schädliche extrinsische Last reduziert oder die germane Verarbeitung kurzschließt, die Lernen erzeugt.

Last folgte darauf, wie Anstrengung organisiert war, nicht darauf, wie viel aufgewendet wurde: Unter 67 Lehramtsstudierenden, die mit GenAI Unterrichtspläne entwarfen, unterschied sich die qualitätvollere Gruppe nicht im berichteten Aufwand (2,85 vs. 3,26), berichtete aber eine geringere mentale Anforderung (3,09 vs. 4,03) und weniger Frustration (2,12 vs. 3,82) ([[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang et al. (2026)]]).

Mayers Cognitive Theory of Multimedia Learning (CTML) wendet dieselben Arbeitsgedächtnisannahmen auf die Materialien selbst an, und ihre Empfehlungen sind ungewöhnlich konkret: Lernende profitieren stärker von Wörtern und Bildern zusammen als von Wörtern allein, wenn irrelevantes Material ausgeschlossen wird, wenn eine Lektion segmentiert und im Tempo der Nutzenden dargeboten wird statt als eine durchgehende Einheit, wenn korrespondierende Wörter und Bilder nahe beieinander und gleichzeitig erscheinen. Sie profitieren auch, wenn die Erzählung konversationell und in einer freundlichen menschlichen Stimme erfolgt statt förmlich oder maschinell erzeugt.

### Aufmerksamkeit: ständig gemessen, selten definiert

Der Kognitivismus zählte die Aufmerksamkeit zu seinen Kernprozessen und ließ den Begriff dann unscharf, und die Literatur zu KI in der Bildung hat die Unschärfe mitgetragen. In den hier versammelten Studien benennt er drei verschiedene Dinge: wohin der Blick fällt, ob der Geist bei der Aufgabe bleibt, und wie viel Kontrollaufwand die Aufgabe abruft. Jedes hat sein eigenes Maß, und ihre Vermischung ist der Grund, warum Genauigkeitskennzahlen schlecht zwischen Arbeiten übertragbar sind.

Die Erkennung von Gedankenwandern zeigt den Preis dieser Unschärfe. Bodonhelyi und Kolleginnen und Kollegen überprüften 60 Studien und ließen dann 14 Datensätze unter einem einzigen personenunabhängigen Protokoll erneut laufen: Die mittlere AUC fiel von den berichteten 87,6% auf 59,1%, sobald das Modell an ungesehenen Lernenden getestet wurde ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi et al., 2027]]). Jede Modalität blieb über dem Zufall, und keine übertraf ihn deutlich — das ist der ehrliche Stand der Technik für die [[sensor-and-gaze-analytics|Messung von Aufmerksamkeit]] in Klassenzimmern.

Aufmerksamkeit ist zudem ein Ergebnis, dessen Verschlechterung der KI-Nutzung angelastet wird, und die Evidenz teilt sich nach Mechanismus. Unter 530 [[higher-ed|Hochschulstudierenden]] waren die Strategien, die mit geringerer digitaler Ablenkung einhergingen, selbstregulative — Zielsetzung, Strukturierung der Umgebung, Zeitmanagement —, nicht Willenskraft ([[decreasing-digital-distraction-college-online-learning-2026|Shi et al., 2026]]). Dreizehn sechs- bis siebenjährige Kinder und sechzehn Erwachsene führten dasselbe fünfminütige Gespräch mit ChatGPT in einem Scanner; Erwachsene zeigten stärkere Konnektivität innerhalb des frontoparietalen (F(1,27) = 8,77, P = 0,006) und des Salienznetzwerks (F(1,27) = 5,65, P = 0,025), die Kinder nicht ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus et al., 2026]]). Das ist ein kleiner Entwicklungsunterschied in einer Aufgabe, kein Urteil über Aufmerksamkeitsspannen.

Für die Praxis zählt die Unterscheidung: Ein Werkzeug, das „Aufmerksamkeit“ berichtet, berichtet meist Blickverhalten oder einen Off-Task-Klassifikator, und keines von beiden rechtfertigt die Behauptung, die lernende Person sei engagiert oder lerne. Zur Ergebnisseite siehe [[student-engagement|Engagement von Studierenden]].

### Kognitivismus vs. Behaviorismus und Konstruktivismus

- **vs. [[behaviorism|Behaviorismus]]:** Behaviorismus erklärt Lernen als beobachtbare Verhaltensänderung durch Verstärkung und Drill; Kognitivismus beharrt auf internen Repräsentationen und verfolgt mentale Zustände. KI-Praxis zeigt oft eine Lücke von „Konstruktivismus dem Namen nach, Behaviorismus in der Praxis“, aber kognitivistische Designs (Lernendenmodellierung, Knowledge Tracing) unterscheiden sich von rein behavioristischem Drill-und-Feedback, weil sie das *erschlossene Wissen der lernenden Person repräsentieren und sich anpassen*, statt bloß Reaktionen zu verstärken.
- **vs. [[constructivist|Konstruktivismus]]:** Konstruktivismus vertritt, dass [[learners|Lernende]] Bedeutung aktiv durch Erfahrung konstruieren; Kognitivismus betont akkurate Enkodierung von (oft vorstrukturiertem) Wissen und Können. Die kognitivistische Herkunft der AIED (strukturierte Domänen, explizite Wissenskomponenten) wird von Konstruktivistinnen und Konstruktivisten manchmal als zu behavioristisch oder zu transmissionsorientiert kritisiert, während Kognitivismus erwidert, dass Repräsentation und Verfolgung von Wissen das ist, was genuin adaptive Instruktion ermöglicht.
- **vs. den [[learning-sciences|Lernwissenschaften]]:** Kognitivismus liefert die Mechanismen, mit denen dieses Feld gestaltet — Arbeitsgedächtnis, Enkodierung, Abruf, zerlegbare Wissenskomponenten —, ist aber selbst nicht designorientiert. Es erklärt, wie Lernen passiert; die Lernwissenschaften fragen, wie man Umgebungen baut, in denen es passiert, und halten diese Designs einem empirischen Test.

### Die KI-Zeitalter-Spannung: die Grenze des Kognitivismus steht unter Druck

[[generative-ai|Generative KI]] erweitert und hinterfragt den Kognitivismus zugleich. Sie erweitert ihn, indem sie Wissensrepräsentationen mächtiger macht (LLMs als Wissensmaschinen, die über [[knowledge-tracing|Wissensstandsverfolgung]] verfolgt und über [[student-modeling|Lernendenmodellierung]] angepasst werden können). Sie hinterfragt ihn, indem sie verkompliziert, *wo* Kognition „ist“: wenn KI Schlussfolgern, Gedächtnis und sogar metakognitionähnliche Funktionen ausführt, wird die kognitivistische Annahme erschüttert, dass Lernen interne Verarbeitung im individuellen Geist ist — wie [[distributed-cognition|verteilte Kognition]], [[ai-cognitive-partner-co-regulation-learning|Ko-Regulation]] und posthumanistische Rahmungen argumentieren, dass Kognition über menschliche und künstliche Systeme verteilt sein kann. Dennoch bleibt die kognitivistische Frage die zentrale des Feldes: *internalisiert die lernende Person das Wissen, oder hält es das Werkzeug?* Das ist die Frage der kognitiven Auslagerung und der Leistungs-Lernen-Lücke in ihrer reinsten Form.

Ein Experiment von 2026 gibt der Gedächtnisseite dieser Grenze einen konkreten Fehlermodus. Nur 44,8% von 328 Erwachsenen, die eine irreführende KI-Zusammenfassung gelesen hatten, identifizierten später ein Videodetail korrekt, gegenüber 83,6% mit einer konsistenten Zusammenfassung. Die Kennzeichnung als KI oder als menschlich machte keinen Unterschied, und das selbstberichtete [[trust|Vertrauen]] in KI ebenso wenig ([[sim-ai-summary-memory-distortion-2026|Sim, Eiger & Kohno, 2026]]). Das ist Quellengedächtnis statt Kurslernen, aber eine flüssige Zusammenfassung kann die Aufzeichnung einer lernenden Person über die Quelle überschreiben, was für Lernen und Assessment zählt.

## Implikationen für die Praxis

1. **Auf Internalisierung ausrichten, nicht nur auf Performanz.** Kognitivistische AIED sollte danach bewertet werden, ob Lernende Wissen *ohne* das Werkzeug abrufen und anwenden können — nicht anhand der unterstützten Leistung. Das ist die [[ai-misuse-learning-harm|Performanz-Lern-Lücke]] und die Begründung dafür, [[transfer-of-learning|Transfer]] ohne Unterstützung zu messen.
2. **Lernende repräsentieren, nicht nur reagieren.** Strukturierte [[student-modeling|Lernendenmodellierung]] und [[knowledge-tracing|Knowledge Tracing]] an den KI-Dialog koppeln, damit sich das System an das erschlossene Wissen anpasst, statt flüssig, aber blind zu antworten. ([[educlaw-bench-pedagogical-llm-agents-2026|Lee et al., 2026]])
3. **Grenzen des Arbeitsgedächtnisses beachten.** Die Cognitive Load Theory auf die KI-UX anwenden: extrinsische Belastung (Reibungsverluste, überladene Oberflächen) reduzieren und dabei die lernbezogene Verarbeitung ([[desirable-difficulties|produktives Ringen]], Abrufübung) erhalten, statt jede kognitive Anforderung zu minimieren.
4. **Metakognition kalibrieren.** Da [[metacognition|Metakognition]] steuert, wann Lernende sich für das Auslagern entscheiden, ist die Vermittlung von Kalibrierung (zu wissen, was man ohne Hilfe tatsächlich kann) eine kognitivistische Antwort auf übermäßige Abhängigkeit (siehe [[cognitive-offloading|kognitives Offloading]]).

Die Entwicklung ist eine eigene Fragestellung: Diese Mechanismen werden als stabil betrachtet, während die [[developmental-psychology|Entwicklungspsychologie]] fragt, wie sie sich mit dem Alter verändern und was das für eine altersgestufte KI-Nutzung bedeutet.

## Verbreitete Fehlvorstellungen

- **„Mentale Repräsentationen sind nicht beobachtbar, also sind kognitive Aussagen über Lernen Annahmen.“** Das Rekonstruieren von Bildern aus dem **EEG** von Lernenden während Wissenschaftsvideos ergab, dass die **Treue der Repräsentation mit der Testleistung einherging** (Regressionskoeffizient **0,8481, R² = 0,79**). Die kognitivistische Prämisse einer internen Repräsentation ist messbar, und die Messung sagte das Ergebnis vorher.
- **„Ein hohes R² bedeutet, dass die Repräsentation das Lernen erklärt.“** R² = 0,79 ist ein starker Zusammenhang zwischen Treue und Leistung auf demselben Material. Er belegt nicht, dass eine Erhöhung der Treue die Leistung erhöht — und genau das wäre die Interventionsbehauptung.
- **„Wissenskomponenten sind eine bequeme Modellierungsfiktion.“** Zerlegbarkeit ist das, was [[knowledge-tracing|Wissensstandsverfolgung]] und [[cognitive-diagnosis|Kognitive Diagnose]] möglich macht, und die Verfahren funktionieren in dem Maß, in dem die Annahme gilt. Sie als Fiktion zu behandeln verwirft den Grund, warum die Verfahren brauchbare Schätzungen liefern; sie als Tatsache zu behandeln überzeichnet, was ein angepasstes Modell über einen Kopf aussagt.
