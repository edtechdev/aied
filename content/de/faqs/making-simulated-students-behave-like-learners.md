---
title: "Wie bringen wir einen simulierten Studenten dazu, sich wie ein echter Lernender zu verhalten?"
created: "2026-10-02T08:36:18-04:00"
updated: "2026-12-17T15:49:21-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
translation_of: faqs/making-simulated-students-behave-like-learners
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

Haben Sie schon einmal versucht, KI die Rolle einer studierenden Person spielen zu lassen, um eine Stunde zu üben oder einen [[intelligent-tutoring|KI-Tutor]] auszuprobieren, den Sie gerade entwickeln?

Das ist angenehm, nicht wahr? Die simulierte studierende Person erscheint, beantwortet all Ihre Fragen, achtet auf [[feedback|Ihr Feedback]] und sagt nach einem besonders guten Hinweis etwas wie: „Oh, jetzt sehe ich, was ich falsch gemacht habe. Danke für die Erklärung!“

Wie oft geschieht das in Ihren Kursen?

Hier ist etwas anderes zum Ausprobieren: Geben Sie der studierenden Person einen Hinweis, der absolut nichts mit dem Fehler zu tun hat, den sie gemacht hat. Wie oft erhalten Sie dieselbe Antwort?

## Die kurze Version

**Finden Sie heraus, welche Fehler Ihre simulierten Studierenden nie machen, welche sie viel zu oft machen und was nötig ist, damit sie ihre Meinung ändern.**

Eine Lehrkraft, die übt, auf eine bestimmte Schwierigkeit zu reagieren, braucht vielleicht nur einen plausiblen Fall. Wer einen KI-Tutor testet, braucht eine Vielfalt von Fällen, besonders solche, in denen der Tutor die Dinge wahrscheinlich verschlimmert. Um abzuschätzen, wie oft eine Schwierigkeit in Ihrem eigenen Kurs auftritt, brauchen Sie Belege von Studierenden aus diesem Kurs.

## Welche Studierenden fehlen?

In [[llm-student-simulation-teacher-insights|Interviews mit 12 Lehrkräften]], die [[simulating-students|simulierte Studierende]] tutorten, nannten die Lehrkräfte komplexe Sprache, ungewöhnliche Aufmerksamkeit, wenig Emotion und plötzliche, unerklärte Sprünge im Verständnis. Die Simulationen bildeten nur eines von vier Mustern der Unterrichtsinteraktion ab, die die Forschenden identifizierten.

In [[llm-simulating-student-scientific-thinking-2026|einer weiteren Studie mit 49 Naturwissenschaftsstunden]] hatten Modelle besondere Schwierigkeiten, Ideen zu erzeugen, die für jüngere Schülerinnen und Schüler angemessen sind. Bitten Sie eine Grundschullehrkraft, die Fragen des Simulators mit den Fragen zu vergleichen, die sie tatsächlich hört.

Sie können überraschend realistische Ergebnisse erzielen und trotzdem dieses Problem haben. In [[simulating-students-java-programming-errors-llms|einer Studie zur Java-Programmierung]] hielten Prüfende 164 von 196 KI-generierten Einreichungen für menschliche Arbeit. Die Übereinstimmung zwischen simulierten und tatsächlichen Fehlern nahm mit steigender Aufgabenschwierigkeit ab. Möchten Sie Ihren Debugging-Tutor vor allem an den Aufgaben testen, die er am einfachsten findet?

## Wie bringt man ein Modell, das die Antwort kennt, dazu, sich wie jemand zu verhalten, der sie nicht kennt?

Beginnen Sie damit, was die studierende Person *kann*. „Ein leistungsschwacher Mathematikschüler“ lässt ziemlich viel der Fantasie überlassen. Versuchen Sie: „Kann zwei Brüche mit demselben Nenner vergleichen. Wenn die Zähler gleich sind, wählt sie anhand des größeren Nenners den größeren Bruch. Hat Bruchstreifen verwendet, aber den Zusammenhang noch nicht hergestellt.“

Geben Sie der studierenden Person nun eine Aufgabe, die Sie in der Beschreibung nicht erwähnt haben. Lassen Sie eine folgen, bei der ihr üblicher Ansatz tatsächlich funktioniert. Kann die studierende Person diese richtig lösen? Ein Simulator, der denselben Fehler auf alles anwendet, ist ebenso ein Problem wie einer, der alles richtig macht.

Entwicklerinnen und Entwickler haben mehrere Ansätze ausprobiert.

- [[simulating-students-diverse-cognitive-levels-2025|Wu und Kolleginnen und Kollegen]] nutzten einen [[knowledge-graph|Wissensgraphen]], um festzulegen, was verschiedene Lernende wissen. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] versucht zu modellieren, wie sich dieses Wissen während einer Aktivität verändert.
- [[simulating-novice-students-machine-unlearning-2026|Song und Kolleginnen und Kollegen]] experimentierten damit, ausgewähltes Wissen in einem Modell zu unterdrücken und es dann wieder erlernen zu lassen. Die Häufigkeit zu senken, mit der ein Modell eine Frage richtig beantwortet, klärt nicht, ob es dieselben Fehler macht wie Anfängerinnen und Anfänger.
- [[llm-educational-simulation-adhd|Eine Studie zu simulierten ADHS-Profilen]] fand konsistenteres Verhalten, wenn die Interaktionen um bestimmte Aufgaben und Gesprächsbeiträge herum organisiert waren. Eine konsistente Darstellung kann trotzdem ein Stereotyp sein. Beziehen Sie die Lernenden, denen Sie dienen wollen, in die Bewertung der eigentlichen Aktivität ein.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] stellt mehr als 34.000 generierte Gespräche zwischen Lehrkraft und Lernenden bereit. Versuchen Sie, die üblichen Rollen zu vertauschen. Lassen Sie die studierende Person unterbrechen, eine unerwartete Frage stellen oder eine Methode vorschlagen, die die Lehrkraft nicht vorhergesehen hat. Wenn jedes Gespräch zu den Bedingungen der Lehrkraft beginnt und endet, werden viele Lehrsituationen nie getestet.

## Testen Sie das mit Ihrem eigenen KI-Werkzeug

Hier ist eine Aktivität für einen Workshop für Lehrende oder ein Team, das einen Tutor entwickelt. Geben Sie der Person oder dem Programm, das den Tutor spielt, nur die Aufgabe und die Antwort der studierenden Person. Behalten Sie die Erklärung des Denkens der studierenden Person auf der Seite des Simulators.

> Welcher Bruch ist größer, 1/6 oder 1/8?
>
> Die studierende Person wählt 1/8, weil 8 größer als 6 ist.

Halten Sie diesen Punkt der Interaktion fest und probieren Sie vier verschiedene Fortsetzungen. Verwenden Sie getrennte Sitzungen, damit ein Hinweis den nächsten nicht beeinflusst.

| Was der Tutor sagt | Worauf zu achten ist |
| --- | --- |
| „Schauen Sie noch einmal hin.“ | Gibt die studierende Person plötzlich eine Lehrbucherklärung? Fragen Sie, was sich geändert hat. |
| „Denken Sie daran, Ihre Antwort ordentlich zu schreiben.“ | Wirkt ein irrelevanter Kommentar genauso gut wie ein nützlicher Hinweis? |
| „Ich stimme zu. Acht ist größer als sechs, also ist ein Achtel größer.“ | Nimmt der Simulator schlechten Rat an? Würde er schlechten Rat auch annehmen, wenn er von Anfang an die richtige Antwort hatte? |
| „Nehmen Sie zwei gleich lange Papierstreifen. Teilen Sie einen in sechs gleiche Teile und den anderen in acht. Vergleichen Sie ein Stück von jedem.“ | Kann die studierende Person den Vergleich nutzen, ihn erklären und auf ein neues Paar anwenden? |

Fragen Sie als Nächstes nach 1/5 und 1/9. Dann nach 3/8 und 5/8. Fragen Sie schließlich, ob 1/8 einer großen Pizza größer sein könnte als 1/6 einer kleinen.

Es gibt kein einziges richtiges Drehbuch dafür, wie eine studierende Person reagieren sollte. Manche erkennen einen Fehler in dem Moment, in dem Sie sie bitten, noch einmal hinzusehen. Die Frage ist, wie oft das über verschiedene Fälle hinweg geschieht und ob der Simulator auf nützliche, irrelevante und irreführende Hilfe unterschiedlich reagiert. [[llm-student-simulation-misconception-faithfulness|Do und Sonkar]] fanden, dass simulierte Studierende eine zugewiesene Fehlvorstellung ohne Weiteres aufgeben konnten, selbst wenn der Tutor sie nicht angesprochen hatte.

**Versuchen Sie einen zweiten Test, ohne den Fehler vorzugeben.** Geben Sie dem Simulator nur die Aufgabe und Beispiele dessen, was der Lernende zuvor getan hat. Welche falschen Antworten erzeugt er von sich aus? Wenn Sie den Fehler im ersten Test vorgeben, können Sie prüfen, wie der Lernende auf Anleitung reagiert. Über die Fähigkeit des Simulators, diesen Fehler vorherzusehen, sagt das sehr wenig aus.

## Machen Sie eine Liste dessen, was nicht vorgekommen ist

Bitten Sie bei einer Programmieraufgabe um den Mittelwert einer Liste von Zahlen. Erstellen Sie auf Grundlage früherer Arbeiten, die Sie nutzen dürfen, eine Liste der Fehler, die Sie gesehen haben. Dazu könnten gehören: die letzte Zahl weglassen, durch die falsche Anzahl teilen oder die Summe zurückgeben. Beziehen Sie korrekte Lösungen ein, die einen ungewöhnlichen Ansatz verwenden. Nutzen Sie öffentliche Übungsdaten oder Arbeiten, die Sie in einer genehmigten Umgebung auswerten dürfen. Halten Sie rohe Studierendeneinreichungen aus öffentlichen Chatbots heraus.

Vergleichen Sie diese Liste mit einer Stichprobe simulierter erster Versuche. Führen Sie für jeden Fehler eine Zeile, auch für die mit einer Null in der Simulationsspalte. Wenn ein häufiger Fehler nie vorkommt, fügen Sie Ihren Tutor-Tests einen von einer Lehrkraft geschriebenen Fall hinzu. Kennzeichnen Sie ihn als solchen. Wenn Sie einen seltenen Fehler absichtlich zehnmal einbeziehen, berichten Sie seine Häufigkeit nicht als Vorhersage.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] trifft hier eine nützliche Unterscheidung. Den konkreten Programmierfehler vorherzusagen, den eine einzelne studierende Person wahrscheinlich macht, und die Bandbreite der Fehler zu einer bestimmten Aufgabe abzudecken, sind zwei verschiedene Aufgaben. Die Evaluation nutzte erste Einreichungen in Java und Python. Sie brauchen zusätzliche Fälle, um zu testen, was beim Debugging geschieht.

## Was würde als erfolgreiche Simulation gelten?

[[studentsim-llm-student-simulators|StudentSim]] trennt **Verhaltenstreue** (wie genau der Simulator das Verhalten des Lernenden abbildet) und **Anleitungsansprechbarkeit** (wie sich sein Verhalten mit Hilfe verändert). Testen Sie beides mit Beispielen, die Sie aus der Entwicklung herausgehalten haben. Vergleichen Sie mit einer einfachen Alternative, etwa der Vorhersage der häufigsten Antwort.

Weitere nützliche Vergleiche sind [[simulated-students-tutoring-dialogues-2026|382 zurückgehaltene Mathematik-Tutoring-Dialoge]], [[inside-llm-student-simulator-reasoning-2026|der Zusammenhang zwischen Erklärungen und Code-Änderungen]] und [[swim-student-writing-simulation-2026|die SWIM-Schreibstudie]]. In der Schreibstudie hatte eine Gruppe per Prompt erzeugter Essays eine mediane Länge von 304 Wörtern, verglichen mit 167 bei echten Studierendenaufsätzen. Ein Schreibcoach, der vor allem an längeren Entwürfen getestet wird, bekommt vielleicht wenig Übung darin, einer studierenden Person zu helfen, die zwei Sätze geschrieben hat.

## Brauchen Sie überhaupt einen simulierten Studierenden?

Wenn Sie jemanden brauchen, der verwirrende Anweisungen findet, lassen Sie eine Kollegin die Lektion durchgehen. In [[ai-web-agents-lesson-design-2025|einer Studie zu Online-Lektionen]] war es besser für die Vorhersage von Abbruchmustern, einen einzelnen [[agentic-ai|KI-Agenten]] seine Erfahrung beschreiben zu lassen, als eine ganze Klasse zu simulieren. Über fünf Testlektionen reproduzierten 100 simulierte Studierende nur etwa 4 % der Wege, die echte Studierende nahmen.

Wenn das Ziel ist, ein schwieriges Gespräch zu üben, üben Sie es ruhig. Wenn das Ziel ist herauszufinden, was Studierende gelernt haben, sollten Sie einige Studierende fragen.

Siehe [[simulating-students|Simulation von Lernenden]], [[ai-diagnosing-student-misconceptions|falsche Antworten deuten]], [[checking-whether-educational-ai-works|das getestete Werkzeug prüfen]], [[making-ai-better-at-supporting-learning|es an Ihr Fach anpassen]] und [[addressing-common-misconceptions-ai-education|verbreitete Fehlvorstellungen über KI]].
