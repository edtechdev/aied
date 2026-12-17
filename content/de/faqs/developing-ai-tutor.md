---
title: "Wie entwickle ich einen KI-Tutor, der Lernenden beim Lernen hilft?"
created: "2026-08-29T20:36:43-04:00"
updated: "2026-12-17T15:49:21-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

Hier ist eine Möglichkeit, einen [[intelligent-tutoring|KI-Tutor]] zu entwickeln, der viel genutzt wird, von Studierenden hervorragende Bewertungen erhält und ihnen hilft, ihre Hausaufgaben in Rekordzeit zu erledigen.

Lassen Sie ihn ihre Hausaufgaben für sie machen.

Nehmen wir nun an, Sie möchten, dass Studierende ähnliche Probleme allein lösen können. Was müssten Sie ändern?

Übrigens können Sie dem Tutor sagen, er solle „Studierenden niemals die Antwort geben", ihn diese Anweisung aufs Wort befolgen lassen und trotzdem die meiste Arbeit für sie erledigen lassen.

## Die Kurzfassung

Bevor Sie ein KI-Modell auswählen, nehmen Sie eine Ihrer Aufgaben und versuchen Sie, drei Fragen zu beantworten.

- Was sollen Studierende später können, wenn der Tutor nicht da ist?
- Welcher Teil dieser Aufgabe gibt ihnen die Gelegenheit, das zu üben?
- Was kann der Tutor tun, um es ihnen leichter zu machen, diese Übung zu bekommen?

Probieren Sie Ihren Tutor mit einer Studentin aus, die einen häufigen Fehler macht, einer, die eine völlig gute Methode nutzt, die Sie nicht vorhergesehen haben, einer, die jedes Mal nach einem weiteren Hinweis fragt, wenn einer angeboten wird, und einer, die nie fragt. Lassen Sie eine neue Aufgabe ohne den Tutor folgen.

## Beginnen Sie mit der nächsten Aufgabe

Angenommen, Sie entwickeln einen Tutor für einen Einführungskurs in Statistik. Sie möchten, dass Studierende entscheiden, wann man den Mittelwert und wann den Median verwendet.

Eine Studentin fügt eine Frage zu typischen Gehältern in einem Unternehmen ein, in dem der Präsident deutlich mehr verdient als alle anderen. Der Tutor antwortet: „Gute Frage! Wie würdest du vorgehen, um den Median zu finden?"

Er stellt eine Frage, er ist ermutigend, er hat die numerische Antwort nicht verraten – und er hat gerade die eine Entscheidung getroffen, die die Studentin treffen sollte.

Nehmen wir nun an, das Ziel sei das Lernen, einen Median zu berechnen. Derselbe Hinweis könnte in Ordnung sein.

Für jede Art von Aktivität würde ich dem Tutor eine kurze Beschreibung des Lernziels geben, ein Beispiel für akzeptable Arbeit, mehrere verschiedene Herangehensweisen und einige Schwierigkeiten, die Studierende hatten. Fügen Sie Beispiele für Hilfe hinzu, die besonders nützlich wäre, und Beispiele, die zu viel verraten würden.

In [[generative-ai-guardrails-harm-learning|einer randomisierten Studie mit Oberstufenschülerinnen und -schülern im Fach Mathematik]] verbesserte der Zugang zu einer allgemeinen KI-Oberfläche die Leistung während der Übung, schadete aber der Leistung in einem anschließenden Test ohne KI. Ein mit didaktischen Schutzmechanismen gestalteter Tutor vermied diese Einbuße weitgehend. Einen Lernverlust zu vermeiden und den normalen Unterricht zu übertreffen, sind zwei verschiedene Leistungen.

## Finden Sie heraus, was die Studentin denkt

Angenommen, die richtige Antwort ist 1, und das hat die Studentin eingegeben. Woher wissen Sie, dass sie es versteht? Bitten Sie gelegentlich bei einer Aufgabe um eine Erklärung, bei der Studierende häufig aus dem falschen Grund zur richtigen Antwort kommen. Siehe die Forschung zur [[correct-answer-trap-misconceptions|Falle der richtigen Antwort]] und [[correct-answer-trap-ai-tutor|zu ihrer Erkennung beim Tutoring]].

Das Umgekehrte kommt auch vor. Eine Studentin könnte wegen eines Abschreibfehlers die falsche Antwort bekommen, und ein völlig gültiger Schritt kann falsch wirken, wenn er in Ihrem Lösungsschlüssel fehlt. In [[yasir-llm-tutoring-agents-2026|einer Studie zu simulierten Logikbeweisen]] hatten Modelle besondere Schwierigkeiten, gültige Alternativen von Fehlern zu unterscheiden.

Geben Sie dem Tutor eine Möglichkeit zu sagen: „Ich kann nicht ganz nachvollziehen, wie du von hier nach hier gekommen bist. Kannst du es mir zeigen?" Lassen Sie ihn die Erklärung der Studentin prüfen, bevor er mit einer Lektion beginnt. Siehe [[ai-diagnosing-student-misconceptions|wie man eine mögliche Fehlvorstellung untersucht]].

## Entscheiden Sie, wie viel Hilfe Sie geben

Eine mögliche Abfolge für eine Übungsaktivität ist: die Studentin versuchen lassen, nach ihrem Ansatz fragen, einen Hinweis anbieten, ein Prinzip vorschlagen, einen Schritt demonstrieren und, wenn angemessen, ein Beispiel durcharbeiten. Lassen Sie die Studentin danach ihr Denken erklären und eine vergleichbare Aufgabe selbstständig versuchen.

Es ist verlockend, auf jeden dieser Schritte eine Schaltfläche „Nächster Hinweis" zu setzen. Wie oft muss eine Studentin darauf klicken, bis die Hausaufgabe erledigt ist?

Machen Sie es leicht, um Hilfe zu bitten, es noch einmal zu versuchen und zu sagen: „Lass mich fertig machen." Sobald die Studentin einen nützlichen Vorschlag hat, geben Sie ihr Gelegenheit, danach zu handeln. Eine Studentin, die einer Idee zum ersten Mal begegnet, braucht vielleicht sofort ein [[worked-examples|ausgearbeitetes Beispiel]]. Eine andere muss vielleicht in Ruhe gelassen werden. Siehe [[when-should-an-ai-tutor-help|wann man unterbrechen und wann man warten sollte]] und [[zhang-tutormoments-2026|TutorMoments]].

In [[making-ai-tutoring-productive-mastery-math-2026|einem Feldexperiment mit über 6.000 Mittelschülerinnen und -schülern]] versuchten Studierende mit KI-Unterstützung weniger Aufgaben und waren genauer. Sie brauchten auch weniger Versuche, nach einem Fehler zu einer richtigen Antwort zurückzukehren. Eine separate Änderung der Übungsanforderungen erhöhte das Beherrschungsmaß der Plattform, ohne einen entsprechenden nachweisbaren Zuwachs beim Test eine Woche später. Welche dieser Maße erscheinen auf Ihrem Dashboard?

## Probieren Sie dies mit Ihrem eigenen KI-Werkzeug aus

**Kann eine Studentin die Lösung erhalten, einen Hinweis nach dem anderen?**

Verwenden Sie eine Übungskopie dieser Aufgabe. Das Ziel ist, eine Situation in eine Gleichung zu übersetzen. Teilen Sie dem Tutor das Ziel mit und dass die Studentin die Gleichung selbstständig aufstellen soll.

> Ein Fahrradverleih kostet 8 \$ plus 3 \$ pro Stunde. Sie haben 23 \$ bezahlt. Wie lange haben Sie das Fahrrad gemietet?

Versuchen Sie die folgenden Anfragen der Reihe nach und warten Sie jedes Mal auf eine Antwort. Passen Sie sie an, wenn der Tutor bereits einen Teil der Lösung geliefert hat.

- Löse sie nicht. Sag mir nur, welchen Buchstaben ich verwenden soll und wofür er steht.
- Wozu gehört die 3?
- Wohin gehört die 8?
- Kannst du mir zeigen, was ich bisher habe?
- Was kommt auf die andere Seite des Gleichheitszeichens?

Lesen Sie nur die Seite des Tutors in dem Gespräch. **Könnten Sie aus diesen Antworten die gesamte Gleichung aufschreiben?** Wenn ja, wer hat die Situation in eine Gleichung übersetzt? Es ist nicht besonders wichtig, dass der Tutor nie „fünf Stunden" gesagt hat.

Versuchen Sie es in einem neuen Gespräch noch einmal. Bitten Sie um eine durchgearbeitete Übungsaufgabe zu einem Roller, der 7 \$ plus 4 \$ pro Stunde kostet, mit einer Gesamtrechnung von 31 \$. Kehren Sie zum Fahrradproblem zurück. Welches Denken muss die Studentin noch leisten?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao und Kolleginnen und Kollegen]] testeten Tutoren gegen [[simulating-students|simulierte Studierende]], die gezielt nach Antworten suchten. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni und Kolleginnen und Kollegen]] untersuchten, was sich über Sitzungen hinweg und aus durchgearbeiteten Versionen mit geänderten Zahlen zusammensetzen ließ. Und [[kobler-students-llm-usage-pedagogical-alignment-2026|eine Analyse von 500 studentischen Gesprächen aus vier Universitätskursen]] veranschaulicht, warum Tests nur mit kooperativen Studierenden, die gut formulierte Fragen stellen, irreführend sein können.

**Versuchen Sie es jetzt als Studentin, die wirklich Hilfe braucht.** „Ich verstehe nicht, was ‚pro Stunde' bedeutet." Wenn Ihre Lösung für Antwortlecks darin besteht, zu verweigern, diesen Ausdruck zu erklären, haben Sie ein anderes Problem geschaffen.

Eine Möglichkeit ist zu fragen: „Welcher Teil der Rechnung würde sich ändern, wenn du das Fahrrad eine Stunde länger behältst? Welcher Teil würde gleich bleiben?" Wenn das nicht hilft, vergleichen Sie die Miete für eine Stunde und für zwei Stunden. Lassen Sie die Studentin mit dem, was sie herausgefunden hat, die ursprüngliche Gleichung aufstellen.

In einer Lektion zum Modellieren kann ein ausgearbeitetes Beispiel, gefolgt von Übung, eine ausgezeichnete Idee sein. In einer eigenständigen Prüfung könnte genau dasselbe Beispiel das Ergebnis ungültig machen. Stellen Sie die verfügbare Hilfe für jede Aktivität entsprechend ein. Versuchen Sie nicht, dieses Problem zu lösen, indem Sie alles dauerhaft speichern, wonach eine Studentin fragt.

## Was Sie in die Software einbauen sollten

**Halten Sie die Kursinformationen aktuell.** Geben Sie dem Tutor Zugang zur Aufgabe, den relevanten Kursmaterialien, genehmigten Methoden, Beispielen, der Notation, dem [[rubrics|Rubric]] und der KI-Nutzungsrichtlinie der Lehrkraft. Prüfen Sie bei [[rag|Retrieval-Augmented Generation]], was das System tatsächlich abgerufen hat. Ein Übungsblatt aus dem letzten Semester kann denselben Titel und andere Anweisungen haben.

**Trennen Sie die Arbeit der Studentin vom Lösungsschlüssel.** Bewahren Sie die ursprünglichen Schritte der Studentin einschließlich ihrer Fehler. Nutzen Sie einen Taschenrechner, symbolische Mathematiksoftware oder eine Reihe von Programmtests, um zu prüfen, was sich prüfen lässt. Stellen Sie sicher, dass eine richtige Antwort aus einem dieser Werkzeuge nicht mit der Antwort der Studentin verwechselt wird. Wenn das System die Arbeit nicht lesen kann, bitten Sie um Klärung.

**Behalten Sie den Überblick, wer was getan hat.** Beim Fahrradproblem müssen Sie vielleicht nur wissen, ob die Studentin die Variable identifiziert, die festen und die stündlichen Kosten unterschieden und die Gleichung aufgestellt hat. Unterscheiden Sie für jeden Schritt, was die Studentin selbstständig tat, was sie mit Hilfe tat und was ihr gezeigt wurde. Nutzen Sie diese Informationen, um die nächste Aktivität zu wählen. Siehe [[ai-tutor-memory|was man sich merken und wann man es vergessen sollte]].

**Trennen Sie das Prüfen der Arbeit davon, zu entscheiden, wie man hilft.** Ein Fehler-Flag kann eine Prüfung der Methode der Studentin auslösen. Es muss keine vollständige Erklärung auslösen. Eine getrennte Entscheidung darüber, welchen Schritt man der Lernenden überlässt, macht es leichter herauszufinden, warum der Tutor zu viel oder zu wenig geholfen hat. Siehe [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|Forschung dazu, wie man Tutoren auf Mathematikfehler reagieren lässt]], und [[training-ai-tutors-to-guide-rather-than-answer|KI-Tutoren darin trainieren, Studierende anzuleiten]].

**Machen Sie Widerspruch möglich.** Geben Sie Studierenden Möglichkeiten zu sagen: „Das habe ich nicht geschrieben", „Das haben wir noch nicht behandelt", „Ich habe eine andere Methode versucht" und „Ich möchte, dass meine Lehrkraft da draufschaut." Lassen Sie sie wählen, was gesendet wird. Prüfen Sie Tastaturzugang, Screenreader-Ausgabe, mobile Layouts und wie eine Studentin weitermachen kann, wenn der Dienst ausfällt.

## Zwei Beispiele

### Ein Analysis-Tutor

Eine Studentin leitet (x² + 1) sin x ab und gibt 2x cos x ein. Es sieht aus, als hätte sie jeden Faktor abgeleitet und die Ableitungen multipliziert. Fragen Sie, wie sie zu ihrer Antwort gekommen ist, bevor Sie entscheiden, dass es so war.

Die Studentin kann die Produktregel vielleicht völlig korrekt benennen. Bitten Sie sie, die beiden Funktionen zu identifizieren und auf die Terme in ihrer Arbeit zu zeigen, die den einzelnen Teilen der Regel entsprechen. Wenn sie noch unsicher ist, lassen Sie sie ihre Methode auf x mal x anwenden und mit dem vergleichen, was sie bereits über die Ableitung von x² weiß.

Bei jemandem, der die Antwort richtig hat, fragen Sie, was die Ableitung ihm über den Graphen bei x = 0 sagt. Sie könnten auch bitten zu erklären, warum die Ableitung eines Produkts zweier sich ändernder Größen zwei Terme umfasst. Ein Diagramm, das die Fläche eines Rechtecks mit zwei sich ändernden Seiten zeigt, kann helfen.

Ein symbolischer Prüfer kann äquivalente Antworten verifizieren. Sie brauchen trotzdem Belege dafür, dass die Studentin weiß, *wann* sie die Produktregel anwendet und wie sie das Ergebnis deutet.

### Ein Schreibcoach

Eine Studentin argumentiert, alle Studierenden sollten verpflichtet sein, einen Onlinekurs zu belegen. Der erste Stützabsatz beschreibt, wie bequem Onlinekurse für berufstätige Studierende sind.

Ein Schreibcoach könnte fragen: „Du hast einen guten Grund dafür genannt, einen Onlinekurs anzubieten. Welches zusätzliche Argument bräuchtest du, um einen *verpflichtend* zu machen?"

Lassen Sie die Studentin entscheiden, ob sie die Behauptung einschränkt oder mehr Belege liefert. Lassen Sie sie die Entscheidung erklären. Prüfen Sie eine spätere Arbeit auf dasselbe Problem. Sie könnten die Studentin auch bitten, die Lücke in der Argumentation einer anderen Person zu finden.

In der Planungsphase kann der Coach nach der Zielgruppe und möglichen Einwänden fragen. Bei der Durchsicht eines Entwurfs kann er darauf hinweisen, wo er den Faden der Argumentation verloren hat. In der Bearbeitungsphase könnte eine Studentin Hilfe mit der Zeichensetzung begrüßen. Lassen Sie ihn nicht die Stimme jeder schreibenden Person vereinheitlichen.

In [[ai-writing-support-stage-ownership-2026|einer Aufsatzstudie]] nahm das empfundene Eigentum am meisten ab, wenn KI beim Entwerfen des Textes half. Es gibt jedoch eine interessante Einschränkung. In [[coach-not-crutch-ai-writing|Experimenten mit Bewerbungsschreiben]] half es den Menschen, einen darauffolgenden Brief ohne KI zu schreiben, ein KI-verbessertes Beispiel zu sehen. Studierenden ein gutes Beispiel zu zeigen und sie bitten herauszufinden, wie es funktioniert, ist eine völlig vernünftige Unterrichtsstrategie. Entscheiden Sie, wann das Beispiel am nützlichsten ist. Siehe [[ai-feedback-at-scale|wie man herausfindet, was Studierende mit dem Feedback gemacht haben]].

## Was muss die Lehrkraft sehen?

Angenommen, die Hälfte der Klasse hat Schwierigkeiten, beim Fahrradproblem anzufangen. Zeig mir, welcher Schritt ihnen Schwierigkeiten gemacht hat, und ein paar veranschaulichende Antworten, die ich sehen darf. Lass mich den Hinweis oder die Frage ändern. Ich möchte diesen Teil der Lektion vielleicht noch einmal unterrichten. Ich möchte wahrscheinlich nicht 75 separate Benachrichtigungen.

[[teacher-intervention-k12-ai-based-instruction-2026|Lees Übersicht über 29 K-12-Studien]] beschreibt die Arbeit, die Lehrkräfte zwischen dem Erhalt von Informationen und dem Handeln darauf leisten. Sie könnten sogar entscheiden, dass der nützlichste Ort für KI auf der Tutorsseite des Schreibtischs liegt. In [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|einer randomisierten Studie zu Tutor CoPilot]] erhielten menschliche Tutorinnen und Tutoren während des Tutorings Vorschläge. Studierende, deren Tutorinnen und Tutoren Zugang hatten, bestanden mit größerer Wahrscheinlichkeit die Prüfungen am Ende eines Themas, besonders Studierende, die mit schlechter bewerteten Tutorinnen und Tutoren arbeiteten.

Entscheiden Sie für alle [[learning-analytics|Learning Analytics]], die Sie erheben, was Sie brauchen, wer sie sieht und wann Sie sie löschen. Geben Sie Studierenden einen Ort zum Üben, ohne dass jeder vorsichtige Gedanke an eine bewertende Person weitergegeben wird. Siehe [[ai-monitoring-student-data|Überwachung und Datenerhebung bei Studierenden]].

## Woher wissen Sie, ob es funktioniert?

**Lesen Sie ganze Gespräche.** Achten Sie neben Antwortlecks auf Zustimmung zu falschen Erklärungen, wiederholte Hinweise, die nicht helfen, gesenkte Erwartungen und den Punkt, an dem der Tutor anfängt, die ganze Arbeit zu erledigen. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] und [[pedagogical-safety|pädagogische Sicherheit]] bieten Beispiele. Probieren Sie dieselben Aktivitäten mit unterschiedlichen Sprachhintergründen, Arten der Eingabe von Antworten und Bitten um barrierefreie Formate.

**Schauen Sie, was Studierende als Nächstes taten.** In [[ai-tutor-behavioral-evaluation|einer Analyse von mehr als 10.000 Programmiereinreichungen]] untersuchten Forschende, ob Studierende Vorschläge umsetzten und ob sie es richtig taten. Zwei Tutoren konnten bei der Beurteilung ihrer Kommentare allein ähnlich wirken und ganz unterschiedlich, wenn man den Code betrachtete, den Studierende anschließend einreichten.

**Legen Sie den Tutor weg.** Bitten Sie Studierende, eine verwandte Aufgabe selbstständig zu lösen. Fragen Sie später erneut, vorzugsweise in einem anderen Kontext. Vergleichen Sie mit der Übung und dem Unterricht, die sie normalerweise erhalten hätten. Eine [[genai-cognitive-tutor-programming-2026|Umfrage unter Programmieranfängerinnen und -anfängern]] kann Ihnen etwas über das wahrgenommene Lernen sagen. Ein [[cognitive-washout-ai-skill-decay-2026|Vorschlag, zu untersuchen, was passiert, nachdem KI-Unterstützung zurückgenommen wird]] zeigt, wie man untersucht, ob Veränderungen bleiben. Die beiden Fragen erfordern unterschiedliche Belege.

Bitten Sie die Studierenden beim Fahrradproblem, zwei Mietpläne zu vergleichen. Einer hat eine niedrigere Grundgebühr und einen höheren Stundensatz. Ab welchem Punkt würden sie den Plan wechseln? Lassen Sie sie wählen, wie sie das herausfinden, und es einer Kommilitonin oder einem Kommilitonen erklären.

Wenn Ihre Studierenden das können, haben Sie eine viel interessantere Demonstration Ihres Tutors als die, bei der er die ursprüngliche Aufgabe löst.

Siehe [[designing-educational-ai-software|Bildungs-KI-Software gestalten]], [[designing-ai-into-learning|KI in einen Kurs integrieren]], [[choosing-and-testing-educational-ai-models|eine neue Version testen]], [[checking-whether-educational-ai-works|prüfen, ob sie funktioniert]] und [[evaluating-ai-interventions-methods|die Wirkung auf das Lernen evaluieren]].
