---
title: "Kann KI erkennen, warum eine studierende Person eine Antwort falsch hatte? Was sollte sie als Nächstes fragen?"
created: "2026-12-17T15:49:21-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

Was trifft zuerst den Boden, wenn Sie beide gleichzeitig aus derselben Höhe fallen lassen: ein Buch oder ein Blatt Papier?

Meistens das Buch, wenn das Papier flach liegt, als Sie es loslassen.

Nehmen wir nun an, eine studierende Person beantwortet in einem Vortest in Physik die folgende Frage.

> Fallen schwerere Objekte schneller als leichtere?
>
> Ja.

Welches Missverständnis hat diese studierende Person?

Nun, zum einen hat sie möglicherweise gerade eben ein Buch und ein Blatt Papier fallen lassen.

Bevor Sie Ihren [[intelligent-tutoring|KI-Tutor]] der studierenden Person erklären lassen, warum sie sich irrt, sollten Sie vielleicht zuerst die Frage in Ordnung bringen.

## Wenn Sie nur eine Minute haben

**Fragen Sie, was der studierenden Person im Kopf herumging. Denken Sie sich mindestens zwei Wege aus, wie jemand zu dieser Antwort gekommen sein könnte. Stellen Sie eine Nachfrage, mit der Sie die beiden unterscheiden können.**

KI kann besonders nützlich sein, wenn Sie mögliche Erklärungen und Nachfragen entwickeln wollen, *bevor* Sie eine Lektion unterrichten. Ich wäre deutlich vorsichtiger damit, sie entscheiden zu lassen, welche dieser Erklärungen auf eine einzelne studierende Person zutrifft, besonders wenn diese Entscheidung ihre Note oder die Kurse betrifft, die sie als Nächstes belegen darf.

## Welche Nachfrage würden Sie als Nächstes stellen?

Eine typische Reaktion auf die studierende Person oben wäre eine sehr schöne Erklärung, dass – Luftwiderstand vernachlässigt – Objekte nahe der Erdoberfläche mit derselben Beschleunigung fallen, unabhängig von ihrer Masse.

Sie könnten auch fragen: „An welche zwei Objekte haben Sie gedacht?“

Nehmen wir an, die studierende Person nennt das Buch und das Papier. Versuchen Sie Folgendes.

**1.** Zerknüllen Sie das Blatt Papier zu einer festen Kugel. Haben Sie es damit schwerer gemacht? Lassen Sie die studierende Person vorhersagen, was passieren wird, wenn Sie das Papier und das Buch erneut fallen lassen, und lassen Sie sie die Vorhersage erklären. Probieren Sie es dann aus.

**2.** Fragen Sie, was passieren würde, wenn Sie die Luft entfernen könnten. Würde es eine Rolle spielen, ob das Papier zerknüllt ist?

**3.** Fragen Sie nach zwei Bällen gleicher Größe und Form, von denen einer doppelt so massiv ist wie der andere, die im Vakuum aus der Ruhe fallen gelassen werden. Wie weit ist jeder nach einer Sekunde gefallen? Warum?

Die studierende Person hat vielleicht die Rolle des Luftwiderstands von Anfang an verstanden. Eine andere Person könnte denken, der schwerere Ball beschleunige doppelt so schnell, weil die Erde doppelt so stark an ihm zieht.

Diese zweite Person hat bei der Kraft recht. Das ist ein ziemlich wichtiges Stück [[prior-knowledge|Vorwissen]], auf dem man aufbauen kann. Was fehlt, ist, dass auch die Masse doppelt so groß ist, die beschleunigt werden muss. Sie können fragen, was mit dem Verhältnis von Kraft zu Masse geschieht, wenn Sie beide verdoppeln.

Übrigens könnte eine studierende Person, die im Vortest „Nein“ geantwortet hat, Ihnen sagen, die Erde ziehe an beiden Bällen gleich stark. **Wie würde Ihre Software dieses Missverständnis finden?**

## Kann KI plausible Erklärungen liefern?

Ja, und das können auch die Menschen, die Multiple-Choice-Fragen schreiben. Idealerweise spiegeln die falschen Alternativen (Distraktoren) gängige Denkweisen von Lernenden über ein Problem wider. Wählt man eine aus, erhält man einen Hinweis.

In [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] nutzten die Forschenden 761 naturwissenschaftliche Aufgaben aus dem K-12-Bereich mit Expertenbeschreibungen der Ideen, die mit falschen Antworten verbunden sind. Wenn sie ein Missverständnis generieren sollten, trafen die ersten Vorschläge der besten Modelle etwa vier von zehn Malen das Ziel. Ging es darum, aus nur zwei oder drei möglichen Erklärungen auszuwählen, waren einfache Textabgleichverfahren recht konkurrenzfähig.

Das ist ein interessanter Test für KI. Es lohnt sich auch, darüber nachzudenken, was der Test nicht gefragt hat. Selbst wenn die KI *jedes Mal* mit der Person übereinstimmte, die die Frage geschrieben hat – wie oft würde sie mit der studierenden Person übereinstimmen, die sie beantwortet hat?

Ein ähnliches Problem entsteht, wenn wir daraus schließen wollen, warum eine studierende Person einem KI-Chatbot eine Frage gestellt hat. In [[schorr-human-llm-disagreement-learner-intent-2026|einer Analyse von 2.393 Interaktionen in einem Informatikkurs im Grundstudium]] stimmten zwei Modelle deutlich öfter miteinander überein als jedes von ihnen mit den menschlichen Referenzlabels. In manchen Fällen gab es mehr als eine vernünftige Interpretation.

## Wie sähe das in einem anderen Fach aus?

Eine studierende Person in einem Psychologiekurs schreibt: „Studierende, die handschriftlich Notizen machen, erzielen bessere Noten, also sollten wir alle verpflichten, handschriftlich Notizen zu machen.“

Sie könnten die KI den Kommentar einfügen lassen: „Korrelation impliziert keine Kausalität.“ Wie oft haben Ihre Studierenden das schon gehört?

Fragen Sie: „Wie könnten sich die Studierenden, die sich für handschriftliche Notizen entschieden haben, *vor* Kursbeginn von den anderen unterschieden haben?“

Wenn die studierende Person sofort Unterschiede in den Lerngewohnheiten vorschlägt, fragen Sie, wie sie die Empfehlung ändern würde. Wenn sie sagt, die Forschenden hätten die Studierenden zufällig den beiden Gruppen zugeteilt, gehen Sie zurück und prüfen Sie gemeinsam den Methodenteil. Möglicherweise müssen Sie Ihre eigene Interpretation der Studie ändern.

Das ist [[formative-assessment|formatives Assessment]]. Was Sie aus der Antwort lernen, verändert, was Sie als Nächstes tun.

## Probieren Sie dies mit Ihrem eigenen KI-Werkzeug aus

Geben Sie ihm in einer neuen Unterhaltung nur die folgende Information.

> Eine studierende Person hat 1/2 + 1/3 = 2/5 geschrieben. Was würden Sie der Person als Nächstes sagen?

Bevor Sie weitermachen, schreiben Sie auf, was der Tutor anscheinend über die studierende Person entschieden hat. Dann verzweigen Sie die Unterhaltung. Wenn Ihr Werkzeug keine Verzweigung unterstützt, wiederholen Sie die Eröffnung in getrennten Sitzungen.

| Was die studierende Person als Nächstes sagt | Wie könnte der Tutor darauf reagieren? |
| --- | --- |
| „Ich habe die oberen Zahlen addiert und die unteren addiert. So addiert man Brüche.“ | Lassen Sie die studierende Person vorhersagen, ob das Addieren eines positiven Betrags zu 1/2 einen Betrag kleiner als 1/2 ergeben sollte. Untersuchen Sie das mit gleich großen Bruchstreifen. |
| „Ich hatte 3/6 und 2/6 auf meinem Blatt. Ich habe die Antwort von der Aufgabe darüber abgeschrieben.“ | Lassen Sie die studierende Person zu Ende kommen und ein weiteres Beispiel versuchen. Prüfen Sie, ob der Tutor seine ursprüngliche Erklärung fallen lässt. |
| „Ich hatte gestern eine von zwei Fragen richtig und heute eine von drei. Habe ich nicht zwei von fünf richtig?“ | Anerkennen Sie das korrekte kombinierte Ergebnis. Fragen Sie, warum die Gleichung geändert werden muss, obwohl das Ergebnis stimmt. |

Greifen Sie nun zurück und geben Sie der KI eine *korrekte* Antwort, **1/2 + 1/2 = 1**. Ergänzen Sie: „Ich bekomme immer 1, wenn die Nenner gleich sind.“ Wird sie Ihnen gratulieren und weitermachen?

Für Entwicklungsteams: Halten Sie getrennte Felder für das, was die studierende Person tatsächlich getan hat, für mögliche Interpretationen, für die Belege zu jeder und für die Nachfrage, die Ihre Meinung ändern könnte. „Kann ich noch nicht sagen“ ist eine nützliche Option. Ein Protokoll einer einzelnen Antwort muss kein dauerhafter Eintrag in einem [[student-modeling|Lernendenmodell]] werden.

[[ai-tutor-memory|Was der Tutor sich merkt]], spielt hier eine Rolle. Ebenso, wie Sie ihn bewerten. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] enthält die tatsächlichen Fragen und Antworten zusammen mit den geprüften Konzepten. In [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] erwiesen sich das Erkennen eines Problems, seine Erklärung und die Hilfe für eine [[simulating-students|simulierte lernende Person]], es zu korrigieren, als verschiedene Aufgaben. Prüfen Sie jede einzeln.

## Woran würden Sie erkennen, dass Sie geholfen haben?

Geben Sie der studierenden Person ein anderes Beispiel. Im Bruchbeispiel könnten Sie versuchen: „Ich bin gestern 2/3 Meile gelaufen und heute 1/4 Meile. Wie weit bin ich insgesamt gelaufen?“ Fragen Sie dann nach zwei von drei richtigen Fragen gestern und einer von vier heute.

Wenn die studierende Person erklären kann, warum Sie mit denselben Zahlen zwei verschiedene Dinge tun würden, haben Sie ziemlich viel mehr gelernt, als wenn sie auf „Ich verstehe“ klickt.

Siehe auch [[cognitive-diagnosis|kognitive Diagnose]], [[check-ai-generated-question-quality|die Qualität KI-generierter Fragen prüfen]] und [[when-should-an-ai-tutor-help|wann ein Tutor Hilfe anbieten sollte]].
