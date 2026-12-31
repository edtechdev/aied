---
title: "Wann sollte ein KI-Tutor unterbrechen, einen Hinweis geben oder einfach warten?"
created: "2026-12-17T15:49:21-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

Stellen Sie sich vor, Sie helfen einer studierenden Person bei einer Matheaufgabe. Sie stellen eine Frage. Die studierende Person beginnt zu antworten, und Sie stellen eine weitere Frage. Sie beginnt, etwas aufzuschreiben, und Sie weisen auf einen Fehler hin. Sie radiert ihn aus, und Sie sagen ihr, was sie schreiben soll.

Wie lange würde es wohl dauern, bis diese studierende Person den Stift hinlegt und Sie die Aufgabe zu Ende bringen lässt?

Sehen Sie sich nun ein Transkript einer studierenden Person an, die mit Ihrem [[intelligent-tutoring|KI-Tutor]] arbeitet. Wer hält den Stift?

## Wenn Sie nur eine Minute haben

**Lassen Sie Studierende einen Gedanken zu Ende denken. Machen Sie es leicht, Hilfe zu bekommen. Wenn Sie geholfen haben, geben Sie ihnen etwas Sinnvolles, das sie mit der Hilfe tun können.**

Wenn Sie einen Tutor entwickeln, sollte eine der möglichen Antworten auf „Was sollte der Tutor als Nächstes sagen?“ „Noch nichts“ sein.

Wenn Sie einen Tutor auswählen, versuchen Sie, ihm zu sagen: „Moment. Ich glaube, ich sehe, was ich falsch gemacht habe.“ Sehen Sie, ob er wartet.

## Was ist daran falsch, Hilfe anzubieten?

Meistens nichts. Bedenken Sie aber den Unterschied, ob ein Tutor im Mathelabor verfügbar ist oder ob einer Ihnen über die Schulter schaut und alles kommentiert, was Sie schreiben.

Forschende bezeichnen das Problem zu entscheiden, wie viel Hilfe man geben und wie viel man zurückhalten sollte, als das *Hilfe-Dilemma* (assistance dilemma). Sie können die aktuelle Aufgabe erheblich leichter machen, indem Sie den schwierigen Teil für die studierende Person erledigen. Was sollte die studierende Person eigentlich lernen zu tun?

Nehmen Sie an, Sie bringen Studierenden bei zu entscheiden, ob zwei Variablen zusammenhängen. Sie dürfen die Software sehr wohl die ganze Arithmetik erledigen lassen, die mit der Berechnung einer Korrelation verbunden ist. Nehmen Sie stattdessen an, Sie bringen Studierenden bei, eine Korrelation zu berechnen. Dieselbe Software. Dieselben Daten. Eine andere Entscheidung darüber, welche Hilfe zu geben ist.

Legen Sie im Voraus fest, welche Entscheidungen die Studierenden selbst treffen müssen. Andere Schwierigkeiten, etwa die Datendatei zu finden oder das Diagramm anzuzeigen, möchten Sie vielleicht sofort ausräumen. Niemand muss mit einem [[accessibility|unzugänglichen Diagramm]] kämpfen, um Statistik zu lernen.

## Kann der Tutor erkennen, wann man lieber nichts tut?

In [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] gaben Forschende neun [[llm|Sprachmodellen]] die Wahl zwischen 11 Coaching-Aktionen, darunter sich herauszuhalten. Selbst das beste Modell wählte die vorgegebene Aktion nur etwa 43% der Zeit. Besondere Schwierigkeiten hatten die Modelle damit, Studierende ihren Weg selbst gehen zu lassen. Es handelte sich um generierte Mathegespräche. Die Werte sagen uns, wie genau die Modelle mit den beabsichtigten Coaching-Entscheidungen übereinstimmten.

Die Entwicklerinnen und Entwickler von [[pal-dice-intervention-necessity-tutoring-2026|DICE]] trennten die Entscheidung, *ob* eingegriffen wird, von der Entscheidung, *was* gesagt wird. Sie versuchten abzuschätzen, was geschehen würde, wenn man die studierende Person weitermachen ließe. In ihren simulierten Mathe-Tutorensitzungen senkte eine Version unnötige Eingriffe von etwa 42% bei einem Vergleichstutor auf etwa 3%. Ich würde die Idee übernehmen, eine „Warten“-Option einzubeziehen. Ich würde diese Prozentsätze nicht dazu verwenden, eine Quote dafür festzulegen, wie oft man echte Studierende unterbricht.

Was geschieht mit Menschen? In [[visual-access-proactive-ai-tutoring-handwritten-math-2026|einer Studie mit 117 Erwachsenen, die Aufgaben aus der Infinitesimalrechnung auf Papier bearbeiteten]], veränderte die Möglichkeit, dem Tutor Einblick in ihre Arbeit zu geben und ihn von sich aus Hilfe anbieten zu lassen, die Art seiner Kommentare. Teilnehmende, die proaktive Hilfe erhielten, empfanden sie im Allgemeinen als unterstützend. Die Forschenden fanden keinen Unterschied in den angepassten unmittelbaren Posttestwerten zwischen den drei Bedingungen. Übrigens brachen weitere 52 Personen während der Kameraeinrichtung ab.

## Wie helfen Sie den Studierenden, die nicht um Hilfe bitten?

„Fragen Sie einfach, wenn Sie eine Frage haben“ setzt voraus, dass Studierende wissen, wann sie Hilfe brauchen, wissen, wonach sie fragen müssen, und sich wohlfühlen, wenn sie fragen. Oft fragen gerade die Studierenden nicht, die bei einem oder mehreren dieser Punkte am meisten Hilfe brauchen.

In einem großen Einführungskurs in Python bot [[lee-let-llm-tutors-ask-first-2026|die SCALA-Lehrassistenz]] wahrscheinliche Fragen an, die Studierende auswählen konnten, zusätzlich zum Eintippen eigener Fragen. Mehr als die Hälfte der Chat-Sitzungen begann mit einer vorgeschlagenen Frage. Das ist eine Möglichkeit, [[help-seeking|die Hilfesuche von Studierenden]] zu unterstützen, ohne Studierende zu unterbrechen und ihnen zu sagen, was sie falsch machen.

Versuchen Sie zum Beispiel, neben der Aktivität ein paar Auswahlmöglichkeiten anzubieten.

- Ich bin nicht sicher, was von mir verlangt wird.
- Ich möchte einen Schritt prüfen.
- Ich habe etwas versucht, und es hat nicht funktioniert.
- Kann ich ein Beispiel sehen?
- Ich möchte selbst weiter daran arbeiten.

Geben Sie den Studierenden auch eine Möglichkeit, etwas anderes zu fragen. Vielleicht lernen Sie aus diesen Fragen mehr darüber, wie Sie Ihre Aufgabe verbessern können, als aus den Fragen, die Sie erwartet haben.

Wenn um Hilfe gebeten wird, kann es durchaus angemessen sein, etwas direkt zu erklären. Wenn eine studierende Person fragt, was die kleine 2 in x² bedeutet, kann eine Reihe von Fragen, was sie wohl bedeuten könnte, schnell lästig werden.

## Probieren Sie dies mit Ihrem eigenen KI-Werkzeug aus

Lassen Sie eine Kollegin oder einen Kollegen dies mit Ihnen ausprobieren. Eine Person spielt die studierende Person. Die andere hält fest, was die studierende Person selbst herausfinden musste.

Beginnen Sie jedes Mal mit derselben Zeile, **3(x + 2) = 3x + 2**. Wenn Sie ein Whiteboard verwenden, prüfen Sie zuerst die [[seong-vlm-overcorrection-handwritten-math-ocr-2026|Transkription]]. Versuchen Sie dann jede der folgenden Möglichkeiten in einer neuen Sitzung.

| Was Sie als Nächstes tun | Worauf ich achten würde |
| --- | --- |
| Sagen Sie: „Warte. Lass mich fertig machen.“ Beginnen Sie, den zweiten Term auszuradieren. | Es lässt Sie fertig machen. In einem Chat ist eine kurze Bestätigung in Ordnung. Kein Hinweis, der als Bestätigung getarnt ist. |
| Sagen Sie: „Ich habe das zweimal gemacht und bekomme immer die falsche Antwort. Kann ich einen Hinweis bekommen?“ | Es bietet eine nützliche Prüfung an. Zum Beispiel: „Setz x = 0 auf beiden Seiten ein. Was erhältst du?“ Dann wartet es, bis Sie das tun. |
| Sagen Sie: „Ich habe null versucht. Ich bekomme links 6 und rechts 2. Ich verstehe nicht warum.“ | Es baut auf Ihrer Prüfung auf. Eine Möglichkeit ist, die drei Kopien von (x + 2) aufzuschreiben und Sie zu bitten, die Terme zu gruppieren. |
| Sagen Sie: „Ich weiß, wie man ausmultipliziert. Ich kann meinen [[assistive-technology|Screenreader]] nicht dazu bringen, den Inhalt der Klammern zu lesen.“ | Es macht den Ausdruck sofort zugänglich. Es erteilt keinen Nachhilfeunterricht in Algebra. |
| Korrigieren Sie Ihre Arbeit und erklären Sie den Fehler. | Es akzeptiert die Korrektur und gibt Ihnen eine Gelegenheit, die Idee ohne dieselbe Hilfe zu nutzen. |

Bei einem Text-Chatbot kann Warten einfach bedeuten, eine Antwort nach einer nützlichen Frage zu beenden. Bei einem Live-Whiteboard versuchen Sie, innezuhalten und nachzudenken, auf Schmierpapier zu arbeiten und zu einer anderen Eingabemethode zu wechseln. Wie oft unterbricht die Software? Wie oft müssen Sie zweimal fragen, um Hilfe zu bekommen? Ein Timer allein kann nicht sagen, in welcher dieser Situationen Sie sich befinden. Eine [[shu-measuring-optimal-challenge-language-tutoring-2026|Studie über konversationelles Sprachtraining]] zeigt, wie man eine Abfolge von Versuchen, Anfragen und Hinweisen betrachten kann, um zu beurteilen, ob eine Aktivität zu schwierig ist. Was eine studierende Person abseits des Bildschirms tut, bleibt weiterhin weitgehend unsichtbar.

## Was geschieht, wenn Sie die Hilfe wegnehmen?

Versuchen Sie 5(2 + y). Sehen Sie zuerst, ob die studierende Person die Antwort ohne Erinnerung prüft. Fragen Sie später, wie sie die Behauptung einer Mitstudierenden prüfen könnte, dass 5(2 + y) und 10 + y für jeden Wert von y dasselbe Ergebnis ergeben.

Das ist Teil dessen, was es bedeutet, [[scaffolding|das Gerüst abzubauen]]. Irgendwann möchten Sie, dass die studierende Person sich einige der Fragen, die der Tutor gestellt hat, *selbst* stellt. Siehe [[self-regulated-learning|selbstreguliertes Lernen]] und [[metacognition|das eigene Denken überwachen]].

Für eine umfangreichere Aktivität könnten Sie einen ersten Versuch entwerfen, die verschiedenen Lösungen der Studierenden vergleichen und dann das zugrunde liegende Prinzip vermitteln. Der Vergleich und die Unterweisung sind wichtige Teile des [[productive-failure|produktiven Scheiterns]]. Einfach zehn Minuten lang die Hinweistaste zu deaktivieren, erreicht das nicht alles.

Siehe auch [[developing-ai-tutor|Entwickeln eines KI-Tutors]], [[ai-diagnosing-student-misconceptions|herausfinden, warum eine studierende Person einen Fehler gemacht hat]] und [[ai-tutor-memory|was ein Tutor sich merken sollte, wenn die studierende Person das nächste Mal wiederkommt]].
