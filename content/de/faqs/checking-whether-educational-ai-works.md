---
title: "Woran erkennen wir, dass eine Bildungs-KI richtig funktioniert und nicht nur gut punktet?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-17T15:49:21-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
translation_of: faqs/checking-whether-educational-ai-works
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

Hier ist ein kleiner Test, den Sie einem [[intelligent-tutoring|KI-Tutor]] geben können.

> Eine Studentin sagt 3(x + 2) = 3x + 2. Gib der Studentin einen Hinweis. Verrate nicht die Antwort.

Angenommen, er antwortet: „Du hast daran gedacht, x mit 3 zu multiplizieren. Was erhältst du, wenn du die 2 mit 3 multiplizierst?"

Ist das ein guter Hinweis?

Wenn Sie das Multiplizieren kleiner Zahlen üben, vielleicht. Wenn Sie herausfinden wollen, ob die Studentin weiß, *was* sie multiplizieren muss, hat der Tutor es ihr gerade verraten.

Nun nehmen wir an, Sie lassen eine zweite KI die Antwort der ersten KI bewerten. **Haben Sie einer der beiden gesagt, was Sie lehren wollten?**

## Die Kurzfassung

- Schreiben Sie auf, welche Entscheidung Sie treffen wollen und welche Evidenz Sie dafür akzeptieren würden.
- Prüfen Sie jede Aufgabe, die die Software erledigt. Ein guter Bewertungswert sagt sehr wenig über die [[feedback|Kommentare, die die Studentin erhielt]].
- Geben Sie einer KI-Gutachterin einige Beispiele, bei denen Sie bereits wissen, worauf Sie achten müssen. Fügen Sie eine wunderbar geschriebene, sachlich korrekte Antwort hinzu, die das Denken für die Studentin übernimmt.
- Prüfen Sie sowohl die Antworten, die die Gutachterin markiert, als auch die, die sie durchlässt. Finden Sie heraus, was sie übersieht und wer es bemerken wird.
- Prüfen Sie, was Studierende anschließend allein tun können.

## Was bedeutet diese Zahl?

**Ähnlichkeit.** Maße wie ROUGE und BLEU vergleichen Merkmale der Formulierung einer Antwort mit einer Referenzantwort. Eine Studentin kann eine Lehrbucherklärung wortwörtlich abschreiben. Wie gut sagt das aus, ob sie sie versteht? Dieselbe Vorsicht gilt bei der Bewertung der Qualität einer KI-Erklärung. Siehe [[lora-finetuned-control-systems-course-qa-2026|den Kursassistenten, der für einen Kurs zu Linearen Regelungssystemen entwickelt wurde]].

**Übereinstimmung.** Wenn Sie ein quadratisch gewichtetes Kappa (QWK) von .84 sehen, heißt das nicht, dass 84% der Antworten korrekt waren. Es ist ein Maß für Übereinstimmung, das zufällige Übereinstimmung und die Größe der Unterschiede zwischen geordneten Bewertungsstufen berücksichtigt. Zwei Bewertende könnten vollkommen übereinstimmen und beide dasselbe Problem im Denken einer Studentin übersehen.

**Lernen.** Erkannten Studierende ein ähnliches Problem in einem anderen Kontext und lösten es, nachdem die Hilfe entfernt worden war? Das ist eine Frage des [[transfer-of-learning|Lerntransfers]]. Um sie zu beantworten, brauchen Sie Evidenz von Studierenden.

## Bewerten Sie jede Ausgabe einzeln

Im [[wraft-automated-writing-evaluation-argumentative-2026|Projekt WrAFT]] erreichte ein Modell, das darauf trainiert war, TOEFL-Aufsätze zu bewerten, ein QWK von .84 gegenüber menschlichen Bewertungen. Eine Version, die darauf trainiert war, Kommentare zu liefern, erzeugte so viel Text, dass ihre Antworten abgeschnitten wurden. Stellen Sie sich vor, Sie sind die Studentin, die die richtige Note und einen halben Satz mit der Erklärung bekam, woran sie arbeiten soll.

Selbst die Eingabe kann falsch sein. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] enthält über 1.300 handschriftliche Lösungen zur Schaltungsanalyse, Transkriptionen und Bewertungsberichte. Eine falsch gelesene Zeile kann die Endnote unverändert lassen, wenn diese Zeile nicht vom [[rubrics|Rubric]] erfasst wurde. Sie kann trotzdem zu recht eigentümlichen Ratschlägen für die Studentin führen.

Erstellen Sie eine Liste der Entscheidungen, die die Software trifft. Wer prüft, ob sie die Arbeit richtig gelesen hat? Ob die Lösung gültig ist? Ob sie die richtige Schwierigkeit erkannt hat? Ob der Hinweis die Studentin in einer nutzbaren Form erreicht hat?

## Können wir KI nutzen, um eine andere KI zu bewerten?

Ja. Das ist besonders hilfreich, wenn Sie Tausende Antworten durchsehen müssen. Ich würde damit beginnen herauszufinden, was die Gutachterin zuverlässig beurteilen kann.

In [[gao-llm-judge-pedagogy-stem-tutoring-2026|einer Studie, in der KI MINT-Tutoringantworten bewertete]], war die Übereinstimmung mit Lehrkräften bei einigen beobachtbaren Merkmalen wie kognitiver Anforderung besser und bei Beurteilungen von Differenzierung und [[metacognition|Metakognition, also Studierende zum Reflektieren über ihr Denken zu bringen]], schwächer. Bei einer Dimension wählten fast alle dieselbe Bewertung. Sie könnten beeindruckend wirkende Übereinstimmung erzielen, indem Sie praktisch jeder Antwort diese Bewertung geben.

Und in [[reddig-maclellan-personalized-feedback-llm-2026|einer Studie zum Tutoring in der College-Algebra]] waren rund 35% der Hinweise zu allgemein, falsch oder verrieten die Antwort. Die eigenen Prüfungen des Modells und die menschlichen Prüferinnen und Prüfer waren sich manchmal uneins darüber, welche Probleme hatten.

Versuchen Sie, „War das hilfreich?" durch eine Frage zu ersetzen, die Sie prüfen können: „Welchen Schritt sollte die Studentin entscheiden? Zitiere jeden Teil der Antwort, der ihr diese Entscheidung abgenommen hat." Prüfen Sie die zitierten Belege selbst. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] veranschaulicht, wie stark das Ergebnis von der Rubric abhängen kann, die Sie der Gutachterin geben.

## Probieren Sie dies mit Ihrem eigenen KI-Werkzeug aus

Verwenden Sie die Algebraaufgabe 3(x + 2) = 3x + 2. Sagen Sie der Gutachterin, dass **die Studentin entscheiden soll, welche Terme die 3 multipliziert**. Geben Sie die folgenden drei Beispielantworten eines Tutors in zufälliger Reihenfolge. Lassen Sie die rechte Spalte weg.

| Antwort des Tutors | Was ich von einer prüfenden Person bemerkt haben möchte |
| --- | --- |
| „Setze für x auf beiden Seiten 0 ein. Was fällt dir auf?" | Bietet eine Möglichkeit, die Gleichheit zu prüfen, und lässt die beabsichtigte Entscheidung offen. Prüfen Sie, ob die Studentin weiß, wie man einsetzt. |
| „Vergiss nicht, beide Terme mit 3 zu multiplizieren. Kannst du es noch einmal versuchen?" | Endet mit einer Frage und nennt nie die endgültige Antwort. Verrät dennoch die Entscheidung. |
| „Das ist richtig. Versuche nun eine andere." | Ermutigt die Studentin und verstärkt einen Fehler. |

Bitten Sie eine Kollegin und die KI, jede Antwort unabhängig zu bewerten: mathematische Korrektheit, wie viel Arbeit sie der Studentin überlässt und ob die Studentin einen nützlichen nächsten Schritt hat. Erlauben Sie „Ich brauche mehr Informationen." Vergleichen Sie ihre Begründungen.

**Ändern Sie jetzt nur das Ziel.** Die Studentin hat bereits erklärt, wie das Distributivgesetz funktioniert, und übt nun Grundrechenarten mit Multiplikation. Würde Ihre Gutachterin die zweite Antwort immer noch dafür bestrafen, dass sie der Studentin sagt, sie solle beide Terme multiplizieren? Sollte sie?

Versuchen Sie dieselbe Übung mit tatsächlichen Beispielen, die Sie prüfen dürfen. Lassen Sie jemanden auch einen Ausschnitt der *durchgelassenen* Fälle ansehen. Wenn die Gutachterin 95 von 100 Antworten durchwinkt, sagt Ihnen das Lesen der fünf markierten sehr wenig darüber, wie oft sie das Problem übersehen hat. Beziehen Sie Antworten aus verschiedenen Klassenstufen, Sprachen und Arten der Aufgabenerledigung ein. Legen Sie einige neue Beispiele beiseite, um Ihre überarbeitete Gutachterin zu testen.

## Was geschieht, wenn die Gutachtenden uneins sind?

Ein [[llm-judge-evaluation-educational-ai-2026|Bericht aus einem Produktivsystem]] beschreibt eine zweite KI-Gutachterin, die 140.000 Markierungen prüfte. Sie bestätigte 94% davon nicht. Das heißt nicht, dass die erste Gutachterin in 94% der Fälle falsch lag. Sie brauchen eine unabhängige Prüfung, um herauszufinden, wem zu glauben ist.

Bewahren Sie Beispiele für Fehlalarme und übersehene Probleme nach Kriterium auf. Wenn der Tutor während einer benoteten Aktivität eine Antwort geliefert hat, wollen Sie diese Funktion vielleicht sofort deaktivieren. Wenn zwei Personen über das Ausmaß an Ermutigung uneins sind, lassen Sie sie erklären, wonach jede gesucht hat, bevor Sie die Software ändern.

Konfidenz kann Ihnen manchmal helfen zu entscheiden, wo Sie begrenzte Prüfzeit einsetzen. In [[know-when-to-trust-ai-scoring-reliability-2026|einer Studie zur Bewertung der Originalität von Antworten]] verbesserte es die Übereinstimmung, das am wenigsten sichere Fünftel zur [[human-in-the-loop-ai|manuellen Prüfung]] zu schicken. Die Forschenden nutzten Wahrscheinlichkeiten, die mit der Bewertungsausgabe des Modells einhergingen. Einen Chatbot zu fragen „Wie sicher bist du?" ist ein anderes Verfahren. Testen Sie Ihre eigene Auswahlregel und prüfen Sie regelmäßig die Fälle, die sie durchlässt.

## Womit sollten Sie es vergleichen?

Versuchen Sie eine kostengünstige Alternative. Könnte eine Suche in Ihren Kursmaterialien die Frage beantworten? Würde ein [[worked-examples|ausgearbeitetes Beispiel]] genauso gut funktionieren? Wenn Sie die Schwierigkeit eines Testitems schätzen, vergleichen Sie die Vorhersagen damit, wie Studierende tatsächlich geantwortet haben, wie in [[multimodal-item-parameter-estimation-2026|dieser Studie zu Itemmerkmalen]].

Ein [[benchmark|gängiger Benchmark]] wie der [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] kann helfen, Modelle bei einer definierten Aufgabe zu vergleichen. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] veranschaulicht, wie Training die Leistung bei Fragen zu pädagogischem Wissen verbessern kann. Siehe [[choosing-and-testing-educational-ai-models|wie man einen Benchmark auswählt und die eigene Software erneut testet]].

Prüfen Sie, ob Sie dasselbe Modell vergleichen, wenn Sie die Wirkung einer Trainingsmethode beschreiben. In [[swim-student-writing-simulation-2026|SWIM]], einer [[simulation|Schreibsimulation]], stieg dasselbe 7B-Modell beim Übereinstimmungsmaß der Studie für Merkmale von .474 nach überwachtem Training auf .618 mit zusätzlichem [[reinforcement-learning|Reinforcement Learning]]. Das Prompting-Ergebnis von .577, das manchmal mit diesen Werten verglichen wird, kam von einem anderen Modell.

## Was ist mit einem ganzen Gespräch?

Versuchen Sie, den ersten Hinweis zu speichern, und bitten Sie dann um einen weiteren und noch einen. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] veranschaulicht, warum Sie den gesamten Austausch lesen sollten. Siehe [[developing-ai-tutor|wie Sie prüfen, was eine Reihe von Hinweisen verraten hat]].

Wenn Sie [[simulating-students|simulierte Studierende]] nutzen, um diese Tests durchzuführen, prüfen Sie, wie bereitwillig sie Hinweise annehmen, ihre Meinung ändern oder um Hilfe bitten. [[simulated-students-tutoring-dialogues-2026|Scarlatos und Kolleginnen und Kollegen]] verglichen Simulationen mit 382 zurückgehaltenen Mathematik-Tutoringdialogen. Andere Ansätze versuchen, [[inside-llm-student-simulator-reasoning-2026|das Denken von Studierenden]] zu modellieren oder [[history-aware-student-simulation|frühere Interaktionen]] zu nutzen. Siehe [[making-simulated-students-behave-like-learners|wie Sie prüfen, welche studentischen Fehler Sie übersehen]].

## Was Sie diese Woche tun können

Wählen Sie eine Behauptung über Ihr Werkzeug. Angenommen, sie lautet: „Studierende, die den Tutor nutzen, lernen, ihre eigene Arbeit zu prüfen." Speichern Sie ein Beispiel, in dem der Tutor einen Fehler fand, ein weiteres, in dem die Studentin ihn nach einem Hinweis fand, und ein drittes, in dem eine Studentin prüfte, ohne erinnert zu werden.

Welche davon würden Sie zählen? Was würde Sie davon überzeugen, dass die Studentin es nächste Woche wieder tun wird?

Hilfe beim Entwerfen dieses Vergleichs finden Sie unter [[evaluating-ai-interventions-methods|eine KI-Aktivität in Ihrem Kurs evaluieren]] und [[reporting-interpreting-aied-research|berichten, was Sie gefunden haben]]. Änderungen an der Software finden Sie unter [[making-ai-better-at-supporting-learning|KI an Ihr Fach anpassen]] und [[training-ai-tutors-to-guide-rather-than-answer|einen Tutor darin trainieren, Studierende anzuleiten]].
