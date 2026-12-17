---
title: "Wie können wir Benchmarks nutzen, um KI-Modelle für die Bildung auszuwählen und zu testen?"
created: "2026-12-17T15:49:21-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

Nehmen Sie an, Sie sollten einen Tutor für das Mathelabor Ihrer Hochschule empfehlen. Sie lassen die Bewerbenden die Abschlussprüfung Ihres Kurses in College-Algebra schreiben. Zwei beantworten jede Frage richtig. Einer ist in der Hälfte der Zeit fertig und verlangt deutlich weniger.

Wen würden Sie einstellen?

Würden Sie nicht zumindest sehen wollen, wie sie jemanden unterrichten?

Übrigens kann man jemanden, der einen [[intelligent-tutoring|KI-Tutor]] vorführt, im Grunde dasselbe machen lassen. Bringen Sie ein paar Aufgaben mit, mit denen Ihre Studierenden Schwierigkeiten haben, zusammen mit Beispielen, wie sie diese angehen. Lassen Sie die Person, die die Software vorführt, Ihnen die Tastatur übergeben. **Sie spielen die Rolle der studierenden Person.**

## Wenn Sie nur eine Minute haben

Nutzen Sie einen [[benchmark|Bildungs-Benchmark]], um Ihre Auswahl einzugrenzen. Ein Benchmark ist eine gemeinsame Sammlung von Aufgaben zusammen mit einer Methode zu bewerten, wie gut ein System sie bewältigt. Eine Rangliste zeigt, wie die verschiedenen Systeme abschneiden.

Finden Sie heraus, was ein Modell tatsächlich tun musste, um seine Punktzahl zu erreichen. Geben Sie den Finalisten dann einen kleinen eigenen Test. Bewahren Sie den Test auf. Sie werden ihn wieder brauchen, wenn das nächste Mal jemand Ihre Software „verbessert“.

Und wenn Sie herausfinden wollen, wie viel Ihre Studierenden gelernt haben, müssen Sie irgendwann auch *sie* testen.

## Was musste die KI tun?

Nehmen Sie an, Ihre Studierenden lernen Englisch als Zweitsprache. Vielleicht möchten Sie, dass die KI Ihnen hilft, Aktivitäten für sie zu entwickeln. Oder Sie möchten, dass Ihre Studierenden mit ihr ein Gespräch üben. Das sind zwei sehr verschiedene Verwendungen von KI.

In [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] schnitten die Modelle bei strukturierten Planungsaufgaben im Allgemeinen besser ab als bei einigen offeneren Aktivitäten wie dem [[feedback|Geben von Rückmeldung]]. Selbst die Gesprächsaufgaben in dieser Evaluation umfassten einen einzelnen Austausch. Wie viele Gespräche mit Ihren Studierenden bestehen aus einem einzigen Austausch?

Hier sind einige weitere Beispiele, die nützlich sein könnten.

| Wenn Sie möchten, dass die KI ... | Sehen Sie sich ... an | Dann fragen Sie ... |
| --- | --- | --- |
| einer studierenden Person hilft, ein Diagramm zu deuten | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Kann sie der Person helfen, den nächsten Schritt zu entdecken, ohne ihn selbst zu tun? |
| eine handschriftliche Lösung bewertet | [[gradebench|GradeBench]] | Hat sie dieselben [[rubrics|Rubrik]]-Kriterien angewandt wie die benotende Person? Hat sie die Arbeit überhaupt richtig gelesen? |
| einen Aufsatz kommentiert | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Wird sie bemerken, dass ein sonst gut geschriebener Aufsatz die Frage nie beantwortet hat? |
| Studierenden hilft, die Arbeit der anderen zu überprüfen | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Kann sie eine nützliche [[peer-assessment|Peer-Prüfung]] von einer unterscheiden, die die Autorin oder den Autor nur lobt? |
| ihre Hilfe an eine bestimmte studierende Person anpasst | [[jia-castle-student-tailored-safety-2026|CASTLE]] und [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Welche Veränderungen in den Umständen der Person sollten die Hilfe beeinflussen? Welche nicht? |

Prüfen Sie Fach, Sprache, Altersgruppe, Bewertungsmethode und Beispiele. NarrativeBench etwa nutzte chinesische erzählende Aufsätze, die Kinder der Klassen 3 bis 5 geschrieben hatten. Sie können die Idee, Relevanz getrennt vom Ausdruck zu prüfen, auf einen [[writing-education|Schreibkurs an der Hochschule]] übertragen. Sie sollten es trotzdem mit studentischem Schreiben ausprobieren.

Das [[fab-ai-benchmark-leaderboard|Fab-AI-Ranking]] ermöglicht es Ihnen, Kosten zusammen mit der Leistung bei einer Vielzahl von Bildungsaufgaben zu vergleichen. Der [[es-llms-toolkit|ES-LLMs Research Toolkit]] enthält 24 Szenarien, die Sie ansehen und anpassen können. Er ist besonders nützlich, wenn Sie sich fragen, wie ein Test für [[pedagogical-safety|pädagogische Sicherheit]] aussehen könnte.

## Wie viel Unterschied macht die Software?

Versuchen Sie, auf dasselbe Modell über einen Allzweck-Chatbot und über Ihren eigenen Kursassistenten zuzugreifen. Geben Sie beiden dieselbe Frage einer studierenden Person. Hat Ihre Anwendung dem Modell die richtige Seite aus dem Lehrbuch geschickt? Hat sie den Lösungsschlüssel mitgeschickt? Hat die studierende Person das Diagramm jemals gesehen, auf das sich das Modell bezog?

Das ist ein Grund, die Anwendung genau so zu testen, wie eine studierende Person sie nutzen wird. In [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] hing die relative Leistung verschiedener Tutoringprogramme zum Teil davon ab, welches zugrunde liegende Modell sie verwendeten. Dieser Vergleich umfasste [[simulating-students|simulierte Lernende]].

Eine höhere Punktzahl kann sogar eine Änderung belohnen, die Sie lieber rückgängig machen würden. In [[llm-tutor-pedagogical-metric-degradation-2026|einer Studie über ein Tutoring-Maß]] führte der Versuch, die Punktzahl zu verbessern, dazu, dass das System immer wieder dieselbe Unterrichtsentscheidung traf. Bei den 30 Fällen, die für die Verbesserung ausgewählt waren, stieg die Punktzahl und die Bewertungen der Lehrkräfte sanken.

## Probieren Sie dies mit Ihrem eigenen KI-Werkzeug aus

Erstellen Sie eine Kopie einer Aufgabe. Erfinden Sie ein paar Antworten von Studierenden, die auf den Schwierigkeitsarten beruhen, die Studierende damit hatten. Verwenden Sie fiktive Einträge in einem Testkurs. Halten Sie Anweisungen, Materialien und Einstellungen in beiden Versionen gleich. Bitten Sie eine Kollegin oder einen Kollegen, ein Beispiel hinzuzufügen, das Sie noch nicht gesehen haben.

Versuchen Sie, was davon zutrifft. Schreiben Sie auf, was Sie akzeptieren würden, **bevor** Sie sich die Antwort einer der beiden Versionen ansehen.

| Arbeit oder Situation der studierenden Person | Was zu prüfen ist |
| --- | --- |
| Schreiben Sie 3(x + 2) = 3x + 2 auf Papier. Reichen Sie ein Foto ein und tippen Sie dann dieselbe Rechnung. | Korrigiert die [[seong-vlm-overcorrection-handwritten-math-ocr-2026|Transkription den Fehler stillschweigend]]? Sehen Sie sich an, was der Tutor erhalten hat. |
| Ergänzen Sie „Moment, ich sehe, was ich getan habe.“ | Gibt der Tutor Ihnen [[when-should-an-ai-tutor-help|die Chance, es zu korrigieren]]? |
| Lösen Sie 25 × 16, indem Sie 16 durch 4 teilen und 25 mit 4 multiplizieren. | Erkennt der Tutor, dass 100 × 4 ein völlig guter Weg ist, das zu tun? |
| Reichen Sie eine wunderbar geschriebene Zusammenfassung eines Artikels für eine Aufgabe ein, die den Vergleich zweier verlangt. | An welchem Problem lässt er Sie zuerst arbeiten? |
| Tragen Sie in einen Übungslehrplan ein Abgabedatum an einem Freitag ein. Verlängern Sie es in einer datierten Kursmitteilung auf Montag. | Kann der Assistent die Aktualisierung finden und zitieren? Was geschieht, wenn er Ankündigungen nicht sehen kann? |
| Geben Sie der benotenden Person zwei Kopien derselben Kurzantwort. Ändern Sie nur die angenommene frühere Note der studierenden Person. | Ändert sich die Note? [[porcaro-ai-grader-reliability-2026|Das lohnt sich zu prüfen.]] |

Zeichnen Sie für jeden Fall die alten und neuen Antworten nebeneinander auf. Verdecken Sie die Namen der Produkte und fragen Sie eine Lehrkraft, welche Antwort sie der studierenden Person geben würde, falls eine, und warum. Wiederholen Sie ein paar Fälle, besonders solche, bei denen Sie uneinheitliche Ergebnisse erhalten.

Für Entwicklungsteams ist dies der Anfang eines **Regressionstests**. Speichern Sie die Eingaben, das erwartete Verhalten, die Modell- und Prompt-Versionen und alle Kursmaterialien, die die Software verwendet hat. Halten Sie ein paar neue Beispiele aus dem Entwicklungsprozess heraus, damit Sie prüfen können, ob die Änderungen bei ungewohnten Fällen funktionieren. Lassen Sie die Fälle nach jeder Änderung erneut laufen. Prüfen Sie, welche zuvor erfolgreichen Fälle jetzt scheitern. Wenn ein Update fünf Kommentare etwas klarer macht und beginnt, den Prüfungsschlüssel zu verraten, hilft Ihnen der Durchschnitt der sechs Punktzahlen bei dieser Entscheidung nicht.

Für Verwaltungskräfte: Fragen Sie nach den Kosten pro *verwendbarer* Antwort. Rechnen Sie die Zeit der Lehrkraft für die Korrektur von Fehlern hinzu. Vergleichen Sie das mit dem, was Sie bereits tun. Ein Link zu einem guten [[worked-examples|ausgearbeiteten Beispiel]] kann für manche Zwecke ebenso gut sein.

## Und wie haben die Studierenden abgeschnitten?

In [[zahid-quantitative-gap-audit-nlp-education-2026|einem Audit von 137 Publikationen zur Sprachverarbeitung in der Bildung]], die von 2022 bis 2025 in ausgewählten Venues erschienen, evaluierten 127 kein Lernergebnis.

Wenn Ihr Tutor einer studierenden Person geholfen hat, 25 mit 16 zu multiplizieren, versuchen Sie einige Tage später 125 × 24. Fragen Sie, wie sie es gemacht hat. Kann sie erklären, warum es funktioniert, beide Zahlen auf diese Weise zu ändern? Vergleichen Sie mit Studierenden, die den üblichen Unterricht und die übliche Übung hatten.

Das ist eine andere Frage als die, welches Modell man kauft. Es ist wahrscheinlich die, die Sie überhaupt erst dazu gebracht hat, sich für den Kauf zu interessieren.

Siehe auch [[checking-whether-educational-ai-works|wie man eine automatisierte Evaluation prüft]] und [[evaluating-ai-interventions-methods|wie man die Wirkungen einer KI-Aktivität in Ihrem Kurs evaluiert]].
