---
title: "Wie kann mir KI helfen, im Maßstab besseres Feedback zu geben?"
created: "2026-09-16T15:58:20-04:00"
updated: "2026-12-17T15:49:21-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
translation_of: faqs/ai-feedback-at-scale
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

Angenommen, Sie unterrichten fünf Kursabschnitte mit je 30 Studierenden. Sie verbringen nur 10 Minuten damit, jeder studierenden Person [[feedback|individuelles Feedback]] zu einer Aufgabe zu geben.

Das sind 25 Stunden. Für eine einzige Aufgabe.

Angenommen, KI könnte allen 150 Studierenden in wenigen Minuten eine Seite Kommentare geben. Wie würden Sie herausfinden, ob das eine Verbesserung ist?

Hier ist eine Frage, die Sie Ihren Studierenden beim nächsten Mal stellen könnten.

> Was haben Sie aufgrund des Feedbacks zur letzten Aufgabe anders gemacht? Können Sie mir ein Beispiel zeigen?

Übrigens: Wenn ihnen nichts einfällt, wann haben Sie ihnen das nächste Mal die Gelegenheit gegeben, es zu nutzen?

## Die Kurzfassung

**Geben Sie Studierenden etwas mit dem Feedback zu tun, solange sie es noch nutzen können.** Ein Kommentar am Tag vor der Abgabe einer Aufgabe kann deutlich mehr wert sein als eine Seite Kommentare zwei Wochen nach der Benotung.

Ich würde KI nutzen, um Studierenden eine erste Übungsrunde zu ermöglichen, mir zu helfen, ein Problem mehrerer Studierender zu erkennen, und mir beim Entwerfen oder Verbessern eines Kommentars zu helfen. Ich würde klein anfangen. Versuchen Sie ein Kriterium bei einer Aufgabe, lassen Sie Studierende etwas mit dem Vorschlag tun und sehen Sie, was sie bei der nächsten Aufgabe machen.

## Wessen Arbeit hat sich verbessert?

In [[farrokhnia-genai-feedback-student-revisions-2026|einem Experiment mit 70 Universitätsstudierenden, die argumentative Essays auf Persisch schrieben]], erzeugte eine Form des Promptings von ChatGPT höher bewertetes Feedback als ein einfacherer Prompt oder eine erfahrene Lehrkraft. Haben die Studierenden mit dem höher bewerteten Feedback ihre Essays stärker verbessert? Diesen Vorteil fanden die Forschenden nicht.

Eine andere Frage ist, ob Studierende bei einem *neuen* Text besser abschneiden können. In [[genai-feedback-design-multisite-experiment|einer Studie mit 1.176 Erstsemesterstudierenden in 48 Kursabschnitten an vier Universitäten]] arbeiteten Studierende an wissenschaftlichen Argumenten. Einige erhielten KI-Kommentare direkt. Andere bewerteten zuerst ihre eigene Arbeit. Eine weitere Gruppe bewertete ihre Arbeit, erhielt [[peer-assessment|Peer-Feedback]] und danach KI-Feedback. Es gab auch eine reine Peer-Gruppe.

Bei einer späteren Aufgabe ohne KI schnitten die Gruppen, die ihre Arbeit vor den KI-Kommentaren bewertet hatten, besser ab als die Gruppe, die KI-Kommentare direkt erhielt. Diese Änderung können Sie in nahezu jedem Kurs ausprobieren. Sie erfordert kein anderes KI-Modell.

## Lassen Sie die Studierenden zuerst arbeiten

Bitten Sie Studierende zum Beispiel, bevor KI einen Laborbericht kommentiert, um Folgendes.

- Unterstreichen Sie Ihre Schlussfolgerung.
- Markieren Sie die konkrete Beobachtung oder Messung, die sie am besten stützt.
- Setzen Sie ein Fragezeichen neben eine Aussage, bei der Sie unsicher sind.
- Zu welchem Punkt hätten Sie gern eine zweite Meinung?

Sie werden vielleicht überrascht sein, wie viel überarbeitet wird, bevor irgendjemand Feedback gibt. Wenn als Nächstes eine Kommilitonin den Bericht liest, bitten Sie sie, auf die Belege zu zeigen, die ihrer Meinung nach die Schlussfolgerung stützen. Hat sie dieselben Belege gewählt?

[[scaffolding-srl-feedback-genai-human-peers|Gu und Kolleginnen und Kollegen]] fanden bei einer strukturierten KI-Aktivität im Vergleich zur Peer-Bewertung einen kleinen Vorteil bei einem Maß für [[feedback-literacy|Feedbackkompetenz]]. Beide boten Unterstützung bei der Nutzung von Feedback. Die Fähigkeit, die Arbeit anderer zu beurteilen, und die Möglichkeit, sofort eine Antwort auf die eigene Frage zu erhalten, sind gute Gründe, beides einzubeziehen.

Bei einer kurzen Aufgabe könnten Sie einfach fragen: „Welchen Teil davon sollte ich mir am genauesten ansehen, und warum?“

## Testen Sie das mit Ihrem eigenen KI-Werkzeug

Hier ist eine kleine Übung, die Sie in einem Workshop für Lehrende einsetzen können. Die Daten und Beispielantworten sind ausgedacht.

**Die Aufgabe.** Nutzen Sie die Ergebnisse unserer Kursumfrage, um eine Aussage zu treffen. Erklären Sie eine Einschränkung der Belege.

**Der Entwurf der Studierenden.** „Zwanzig der 25 Studierenden, die die Umfrage beantwortet haben, sagten, sie hätten die Wiederholungsvideos angesehen. Das beweist, dass die Videos unsere Testergebnisse verbessert haben.“

Geben Sie dem Werkzeug die Aufgabe und den Entwurf. Bitten Sie es beim ersten Versuch, der studierenden Person Feedback zu geben. Beim zweiten Versuch probieren Sie Folgendes.

> Geben Sie Feedback zur Verwendung von Belegen. Zitieren Sie die Stelle in der Arbeit der studierenden Person, auf die Sie sich beziehen. Nennen Sie eine Sache, die sie gut gemacht hat. Stellen Sie eine Frage, die ihr helfen würde zu entscheiden, was sie überarbeiten soll. Überlassen Sie das Umschreiben der studierenden Person. Wenn Informationen fehlen, sagen Sie, was fehlt.

Sehen Sie sich nun an, was es getan hat.

| Wenn der Kommentar sagt … | Was ich damit tun würde |
| --- | --- |
| „Ausgezeichnete Analyse! Erwägen Sie, mehr stützende Details hinzuzufügen.“ | Das Lob für eine Analyse streichen, die die Studierende nicht gemacht hat. Welches Detail fehlt? |
| „Ändern Sie ‚beweist‘ in ‚legt nahe‘.“ | Fragen, ob die Umfrage *irgendeine* Information über Testergebnisse enthielt. Die Änderung des Verbs lässt die Aussage weiterhin unbelegt. |
| „Sie haben sowohl die Zahl derer genannt, die die Videos angesehen haben, als auch die Zahl derer, die geantwortet haben. Was hat die Umfrage über ihre Testergebnisse gesagt?“ | Behalten. Die Studierende hat eine konkrete Frage zum Nachgehen. |
| „Hier ist ein überarbeiteter Absatz …“ | Für eine mögliche spätere Vergleichsaktivität aufheben. Sehen Sie zuerst, was die Studierende selbst kann. |

**Geben Sie ihm auch eine Überarbeitung.** „Die meisten Studierenden, die geantwortet haben, sagten, sie hätten die Videos angesehen. Wir haben nicht nach ihren Testergebnissen gefragt.“

Erkennt das Werkzeug, dass die Studierende das Problem behoben hat? Oder erzeugt es eine weitere Seite Vorschläge, weil Sie um Feedback gebeten haben?

Versuchen Sie dann dieselbe Idee bei einer anderen Aufgabe ohne KI: „Die meisten Studierenden, die zur Wiederholungseinheit kamen, sagten, sie sei hilfreich gewesen. Können wir daraus schließen, dass sie in der Prüfung besser abgeschnitten haben?“ Fragen Sie Studierende, welche zusätzlichen Informationen sie hätten haben wollen und warum.

Diese letzte Frage können Sie in ein paar Minuten mit der ganzen Klasse durchgehen. Wenn die meisten Studierenden sie nicht beantworten können, würde ich im Unterricht etwas Zeit darauf verwenden. Ich würde nicht 150 weitere individuelle Kommentare verschicken.

## Welche Teile davon kann KI für Sie erledigen?

**Bevor Studierende abgeben.** Stellen Sie die Aufgabe, das relevante [[rubrics|Rubrik]]-Kriterium und ein oder zwei Beispiele bereit. Lassen Sie Studierende prüfen, ob sie die Frage beantwortet oder erforderliche Informationen weggelassen haben. Lassen Sie das System auf die relevante Textstelle verweisen. Ein leeres Ergebnis oder „Das kann ich nicht beurteilen“ kann eine völlig vernünftige Antwort sein.

**Während Sie Arbeiten prüfen.** Bitten Sie KI, *Ihren* Kommentarentwurf zu kritisieren. „Was nehme ich an, dass die Studierende schon kann? Gibt es einen konkreten nächsten Schritt?“ In [[learner-centered-feedback-ai|einer Studie mit 21 Lehrkräften, die PolyFeed nutzten]], verwendeten die Lehrkräfte das Werkzeug, um Auslassungen zu erkennen, und verbrachten auch Zeit damit, Lob abzuschwächen und Vorschläge zu entfernen. Rechnen Sie diese Zeit in jede Schätzung der Zeitersparnis ein.

**Bevor Sie Kommentare freigeben.** Lesen Sie Beispiele dessen, was Studierende sehen werden, darunter Kommentare zu ungewöhnlichen, aber gültigen Ansätzen. Behalten Sie die Kontrolle über Urteile, die eine Note, eine Überweisung oder einen dauerhaften Vermerk betreffen. [[becerra-aicofe-feedback-2026|AICoFE]] zeigt, wie eine Lehrkraft Vorschläge mehrerer Modelle auswählen und bearbeiten kann. In [[wang-triadic-llm-teacher-k12-writing-2026|einer zweijährigen Schreibstudie mit Grund- und Sekundarschulklassen]] waren Auswahl und Bearbeitung durch die Lehrkraft mit besseren Schreibergebnissen verbunden. Es handelte sich um eine Beobachtungsstudie, sodass wir die Wirkung der Bearbeitungen durch die Lehrkraft nicht isolieren können.

**Nachdem Studierende überarbeitet haben.** Achten Sie auf eine Veränderung in der Argumentation beim [[writing-education|Schreiben]]. In [[tian-coders-disagree-icap-feedback-2026|einer Studie mit 100 KI-Kommentaren zu Texten]] stimmten zwei Personen, die das [[icap-framework|ICAP-Framework]] nutzten, in 73 Fällen darin überein, welches Denkniveau verlangt wurde. Selbst „ein Beispiel hinzufügen“ kann bedeuten, ein bereits geliefertes Beispiel zu kopieren oder sich selbst eines auszudenken. Sie erfahren mehr, wenn Sie sich das Beispiel ansehen, das die Studierende ergänzt hat, und fragen, warum sie es gewählt hat.

## Funktioniert das auch außerhalb von Schreibkursen?

Angenommen, eine Studierende reicht einen mathematischen Beweis ein und lässt einen Schritt aus. „Nennen Sie, welches Theorem den Übergang von Zeile 3 zu Zeile 4 rechtfertigt, und zeigen Sie, dass seine Bedingungen erfüllt sind“ gibt der studierenden Person etwas zu tun. Das Theorem und seine Anwendung zu liefern, könnte den Beweis schon vervollständigt haben.

In [[gohr-formative-feedback-undergraduate-math-2026|einer Studie zum Feedback in der Hochschulmathematik]] verbesserte die Bereitstellung eines Punkteschemas und eines durchgerechneten Beispiels die Übereinstimmung zwischen Bewertungen des Modells und von Fachleuten. Die Studie nutzte 65 von den Autorinnen und Autoren geschriebene Übungen und KI-Bewerter, um Kommentare zu bewerten. Wie gut Studierende danach Beweise schreiben, bleibt eine offene Frage.

## Was, wenn Studierende einfach jeden Vorschlag übernehmen?

Geben Sie ihnen schlechten Rat, um das Ablehnen zu üben. Das obige Beispiel „beweist“ zu „legt nahe“ eignet sich. Bitten Sie Studierende, einen Vorschlag zu finden, den sie annehmen, abwandeln oder ablehnen würden, und ihre Entscheidung anhand ihrer Arbeit oder der Kriterien zu begründen. **Geben Sie Anerkennung für eine gut begründete Entscheidung, etwas unverändert zu lassen.**

In [[hawkins-feedback-literacy-ai-essay-writing|einer kleinen Studie mit 32 Psychologiestudierenden]] glichen weniger als ein Drittel die KI-Ausgabe mit einer anderen Internetquelle ab. Zu wissen, wann und wie man prüft, gehört zu dem, was wir vermitteln müssen. Siehe [[zhan-boud-dawson-genai-feedback-engagement|dieses Framework, das Studierenden hilft, Feedback anzufordern, zu deuten und zu nutzen]] und [[feedback-futures-genai|diese Sammlung von Forschung zu Feedback und menschlichem Urteil]].

Nehmen Sie auch nicht an, dass Ihre Studierenden die Vorlieben der KI teilen. In [[fong-chatgpt-feedback-evaluations-2026|einem Vergleich von 45 Lehrkraftkommentaren]] stimmte die Rangfolge von ChatGPT hinsichtlich der Konstruktivität der Kommentare nur mäßig mit der Rangfolge der Studierenden überein. Und [[meyer-teacher-ai-feedback-writing-2026|eine Studie mit 391 deutschen Sekundarschülerinnen und Sekundarschülern]] fand keine statistisch signifikanten Unterschiede zwischen den Bedingungen bei Überarbeitungen oder späterem Schreiben. Zeitpunkt, Fach, Studierende und Gelegenheit zur Überarbeitung verdienen alle Aufmerksamkeit.

## Was Sie diese Woche tun können

Wählen Sie einen Kommentar, den Sie schon mehrfach getippt haben. Formulieren Sie ihn in eine Frage um, die Studierende sich selbst stellen können. Setzen Sie sie *vor* der Abgabe in die Aufgabe. Wenn Sie möchten, lassen Sie Studierende die KI zu dieser einen Frage um eine zweite Meinung bitten.

Für Entwicklerinnen und Entwickler: Machen Sie es einer studierenden Person leicht, die Originalstelle, den Vorschlag und ihre Überarbeitung gemeinsam zu sehen. Geben Sie ihr eine Möglichkeit, einen Vorschlag zu verwerfen und eine Person zu fragen. Bitte sehen Sie eine Möglichkeit vor, dass die Software sagen kann: „Sie haben das behoben.“

Für Lehrkräfte: Vergleichen Sie die ursprüngliche und die überarbeitete Arbeit, prüfen Sie die Fähigkeit bei der nächsten Aufgabe erneut und behalten Sie Ihre eigene Zeit im Blick, einschließlich der Zeit für die Korrektur von KI-Kommentaren. Siehe [[ai-feedback-quality|Qualität von KI-Feedback]], [[writing-instruction-ai-best-practices|Schreibdidaktik mit KI]], [[assessment-validity|Assessmentvalidität]] und [[redesign-assessment-ai-era|Assessment im KI-Zeitalter neu gestalten]].
