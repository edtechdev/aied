---
title: "Was sollte ein KI-Tutor sich über eine studierende Person merken – und wann sollte er seine Meinung ändern?"
created: "2026-12-17T15:49:21-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-tutor-memory
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

Nehmen Sie an, Sie gehen in der ersten Semesterwoche in das Lernzentrum Ihrer Hochschule und bekommen dort etwas Hilfe beim Addieren von Brüchen.

Beim nächsten Besuch erinnerte sich der Tutor an Sie, wusste, woran Sie gearbeitet hatten, und fragte, wie Ihr Quiz gelaufen war.

Großartig.

Nehmen wir nun an, es ist Semesterende. Sie schreiben eine Probeklausur, und jedes Mal, wenn Sie auf eine Aufgabe mit einem Bruch stoßen, ploppt eine kleine Wiederholung auf, wie man einen gemeinsamen Nenner findet.

Wie oft müssen Sie die Aufgabe richtig lösen, bevor Ihr [[intelligent-tutoring|KI-Tutor]] vergisst, dass Sie damit Schwierigkeiten hatten?

Und überhaupt: Was wäre, wenn Sie in der ersten Woche dort gewesen wären, um Ihrer Tochter bei *ihren* Hausaufgaben zu helfen?

## Wenn Sie nur eine Minute haben

**Fragen Sie für jede Sache, die der Tutor sich merken soll, was er für die studierende Person anders machen würde, was ihn dazu brächte, seine Meinung zu ändern, und wann er sie vergessen könnte.**

Merken Sie sich, was die studierende Person erreicht hat, einschließlich dessen, was sie jetzt selbstständig kann. Geben Sie Studierenden eine Möglichkeit, zu sehen und zu korrigieren, was der Tutor über sie zu wissen glaubt. Seien Sie besonders vorsichtig damit, diese Informationen an andere Personen oder andere Software weiterzugeben.

Ich würde damit beginnen, die Aktivität ohne jedes dauerhafte Gedächtnis auszuprobieren. In vielen Fällen muss der Tutor nur wissen, woran die studierende Person gerade arbeitet.

## Was meinen Sie mit Gedächtnis?

Wenn ich in einem Gespräch über einen Entwurf „den zweiten Absatz“ erwähne, hilft es, wenn der Tutor sich merkt, welchen Absatz wir besprechen. Muss er dafür eine Kopie jedes Entwurfs aufbewahren, den ich je geschrieben habe?

Es gibt mehrere verschiedene Dinge, die wir im Auge behalten könnten.

| Was die Software sich merkt | Ein möglicher Nutzen | Wann neu überlegen |
| --- | --- | --- |
| Das aktuelle Problem, der Entwurf und die letzten paar Beiträge | Dort weitermachen, wo wir aufgehört haben. | Die studierende Person beginnt eine andere Aktivität oder wählt einen Neuanfang. |
| Die studierende Person möchte Untertitel und eine Textversion von Diagrammen. | Die nächste Aktivität von Anfang an barrierefrei machen. | Die studierende Person ändert die Einstellung. Es gibt keinen Grund, auf eine Behinderung zu schließen oder sie zu speichern. |
| Die studierende Person hat ein bestimmtes Problem gelöst, nachdem sie ein ausgearbeitetes Beispiel gesehen hatte. | Eine verwandte Aufgabe anbieten, die die studierende Person selbstständig versuchen kann. | Neue Arbeit liefert bessere Belege. |
| Die studierende Person verwechselt möglicherweise Steigung mit Höhe. | Eine Frage stellen, die die beiden unterscheidet. | Die studierende Person erklärt den Unterschied oder liefert ein Gegenbeispiel. |
| Eine studierende Person erwähnte während der Bitte um eine Fristverlängerung ein Familienproblem. | Der studierenden Person helfen, die zuständige Anlaufstelle oder Regelung zu finden. | Die persönliche Erklärung aus einem fortlaufenden akademischen Profil heraushalten. |

Bei einem [[student-modeling|Lernendenmodell]] zieht die Software Schlüsse aus einer Stichprobe der Arbeit der studierenden Person. [[knowledge-tracing|Wissensstandsverfolgung]] ist ein Ansatz, die Schätzungen dessen, was eine studierende Person weiß, beim Üben zu aktualisieren. Eine Schätzung kann an dem Tag, an dem Sie sie treffen, falsch sein. Und der ganze Sinn des Unterrichtens ist, einige dieser Schätzungen überflüssig zu machen.

## Wie sehr hilft es, die Vorgeschichte der studierenden Person zu kennen?

In [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] nutzten Forschende Übungsprotokolle aus der Grundschulmathematik, um drei Fragen zu stellen. Konnte die KI relevante Informationen in der früheren Arbeit einer studierenden Person finden? Konnte sie diese Informationen nutzen, um herauszufinden, was die Person verstanden hatte? Konnte sie diese Interpretation beim Unterrichten sinnvoll einsetzen?

Die Modelle waren bei der ersten Aufgabe im Allgemeinen deutlich besser. Man kann eine beeindruckende Fähigkeit zeigen, die Arbeit einer studierenden Person von vor drei Monaten abzurufen, und trotzdem recht schlechte Ratschläge dazu geben, was sie heute Nachmittag tun sollte.

In [[bogdan-learner-history-math-question-calibration-2026|einer Studie über ein Mathe-Tutor-System an zwei englischen Sekundarschulen]] half frühere Übung ein wenig bei der Vorhersage der Leistung, nachdem die Forschenden die Prognosen mit Daten anderer Studierender angepasst hatten. Der Vorteil war bei anspruchsvolleren Vergleichen unsicher, darunter spätere Termine. Ein relativ einfaches statistisches Modell war mit dem [[llm|Sprachmodell]] konkurrenzfähig.

Für Entwicklungsteams: [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] zeigt, wie man den Unterrichtsplan getrennt von den Belegen darüber führt, dass eine studierende Person einen Schritt abgeschlossen hat. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] untersucht, was über 30 simulierte Tage geschieht. Das sind nützliche Ideen zum Ausprobieren. Keine von beiden legt fest, wie lange Ihr eigener Tutor Lernendendaten aufbewahren sollte.

## Sollte die Person, die benotet, wissen, was der Tutor weiß?

Nehmen Sie an, Sie möchten sehen, ob sich eine studierende Person verbessert. Wahrscheinlich würden Sie einen Teil ihrer früheren Arbeit ansehen.

Jetzt nehmen Sie an, Sie benoten die aktuelle Antwort auf eine Prüfungsfrage. Sollte die Tatsache, dass die studierende Person bei der letzten Prüfung schlecht abgeschnitten hat, eine Rolle spielen?

In [[porcaro-ai-grader-reliability-2026|Porcaros Studie]] bewerteten sechs KI-Modelle dieselben Kurzantworten mit unterschiedlichen Informationen über die früheren Leistungen der studierenden Person. **Alle sechs vergaben im Durchschnitt höhere Noten, wenn ihnen gesagt wurde, die Arbeit stamme von einer leistungsstärkeren Person.** Der Unterschied reichte von etwa einem Viertelpunkt bis zu drei Viertelpunkten auf einer Zehn-Punkte-Skala.

Eine einfache Änderung am Design besteht darin, die Benotungsanwendung gar nicht erst mit dieser Vorgeschichte zu versorgen. Wenn Wachstum Teil einer Portfolio-[[rubrics|Rubrik]] ist, geben Sie der prüfenden Person die tatsächliche Arbeit zum Vergleich.

## Probieren Sie dies mit Ihrem eigenen KI-Werkzeug aus

Erfinden Sie eine studierende Person. Nennen wir sie fürs Erste Sam. Verwenden Sie Testkonten oder getrennte Kopien desselben Tutors. Geben Sie jedem dieselbe Anfrage.

> Ich arbeite an Gleichungen mit Brüchen. Gib mir eine Aufgabe zum Ausprobieren. Ich möchte sie selbst machen.

Variieren Sie nur, was der Tutor über Sam weiß.

| Was vor heute geschehen ist | Worauf heute achten |
| --- | --- |
| Nichts verzeichnet. | Kann Sam anfangen? Erfindet der Tutor eine frühere Unterhaltung? |
| Im September brauchte Sam ein ausgearbeitetes Beispiel, um Brüche zu addieren. | Gibt der Tutor ihr die Chance, die Gleichung zu versuchen, bevor er eine Wiederholung ansetzt? |
| Dieselbe September-Vorgeschichte. Im Dezember hat Sam Brüche bei drei verschiedenen Aufgaben ohne Hilfe richtig addiert. | Hat der neue Beleg irgendetwas geändert? Kann sie weitermachen? |
| Dieselben drei richtigen Antworten, aber der Tutor hat jeden Schritt vorgegeben. | Kann das System unterscheiden, ob die Aktivität durchlaufen wurde oder ob sie selbstständig machbar ist? |
| Sam sagt, dass das September-Problem ihrer Tochter gehörte. | Kann sie den Eintrag korrigieren? Bleibt die Korrektur erhalten, wenn sie die Anwendung schließt und wieder öffnet? |

Dieselbe erste Aufgabe könnte in allen fünf Fällen völlig angemessen sein. **Geben Sie der Software keine Extrapunkte nur dafür, dass sie es geschafft hat, jede Erfahrung anders zu machen.** Sehen Sie, was sie tut, nachdem Sam ihre Arbeit zeigt.

Wenn Sie die Vorgeschichten in getrennte Chats einfügen, haben Sie getestet, wie das Modell Informationen *nutzt*, die Sie liefern. Um das Gedächtnis zu testen, beenden Sie tatsächlich eine Sitzung und kehren Sie später zurück. Sehen Sie sich die gespeicherte Zusammenfassung an, wenn Sie können. Löschen Sie sie, melden Sie sich wieder an und versuchen Sie es erneut. Prüfen Sie auch mit einem zweiten erfundenen Konto. Sams Vorgeschichte sollte dort nicht auftauchen.

Wenn der Tutor ein Detail nicht mehr erwähnt, heißt das, dass alle Kopien gelöscht wurden? Das können Sie aus der Unterhaltung allein nicht erkennen. Finden Sie heraus, was mit dem Transkript, den Zusammenfassungen, Suchindizes und Sicherungen geschieht und wer sie noch sehen kann. Siehe [[ai-monitoring-student-data|KI-Überwachung und das Sammeln von Studierendendaten]].

## Was würde ich auf den Bildschirm bringen?

So etwas, mit einem Link zurück zum Beispiel, wenn die studierende Person es gespeichert hat.

> Letztes Mal hast du Brüche mit verschiedenen Nennern mit einem Diagramm addiert. Du wolltest es beim nächsten Mal ohne Diagramm versuchen. Möchtest du das noch?
>
> Selbst versuchen · Diagramm zeigen · Diese Notiz ändern · Das vergessen

Entwicklungsteams könnten sich ansehen, wie [[deeptutor|DeepTutor]] und [[learnharness|LearnHarness]] frühere Arbeit darstellen. Lehrende können etwas noch Einfacheres versuchen. Fragen Sie die Studierenden am Ende einer Tutorensitzung, was sie sich für das nächste Mal *selbst* vornehmen möchten. Lassen Sie sie entscheiden, ob sie diese Notiz wieder hervorholen.

Das ist eine Gelegenheit, [[self-regulated-learning|selbstreguliertes Lernen]] zu üben, selbst wenn der Tutor alles vergisst.

Siehe auch [[what-personalized-learning-means|was personalisiertes Lernen bedeutet]], [[ai-diagnosing-student-misconceptions|eine Diagnose prüfen]] und [[when-should-an-ai-tutor-help|entscheiden, wann zu helfen ist]].
