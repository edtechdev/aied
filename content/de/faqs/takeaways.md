---
title: "Was sind die wichtigsten Erkenntnisse aus der Forschung zu KI in der Bildung, und was sollten wir anders machen?"
created: "2026-12-11T20:33:00-05:00"
updated: "2026-12-12T10:30:00-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
contributors: [editor]
confidence: high
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
ai_assist:
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-11"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

## Wenn Sie nur eine Minute haben

Die wohl wichtigste Erkenntnis aus der [[ai-education|Forschung zu KI in der Bildung]] ist, dass **KI Ihnen helfen kann, bei einer Aufgabe besser abzuschneiden, während sie Sie weniger in die Lage versetzt, ähnliche Arbeit allein zu erledigen.**

Sie kann Ihnen außerdem helfen zu lernen, Dinge zu tun, die Sie vorher nicht tun konnten.

Angenommen, Sie geben fast 1.000 [[secondary-education|Oberstufenschülerinnen und -schülern]] einige Matheaufgaben zum Üben. Einige konnten ihre Lehrbücher und Notizen verwenden, andere zusätzlich einen allgemeinen KI-[[conversational-ai|Chatbot]], und eine dritte Gruppe hatte Zugang zu einem [[intelligent-tutoring|KI-Tutor]], der mit Hilfe ihrer Lehrkräfte entwickelt worden war.

**Welche Gruppe würde Ihrer Erwartung nach in einer späteren Prüfung am besten abschneiden, wenn keine der Schülerinnen und Schüler KI verwenden durfte?**

Das haben [[generative-ai-guardrails-harm-learning|Bastani und Kollegen (2025)]] herausgefunden.

| Schülerinnen und Schüler, die … | Leistung bei den Übungsaufgaben | Leistung in einer späteren Prüfung ohne KI |
| --- | --- | --- |
| keine KI nutzten | Vergleichsgruppe | Vergleichsgruppe |
| einen allgemeinen KI-Chatbot nutzten | 48 % besser | 17 % schlechter |
| einen auf Lernen ausgerichteten KI-Tutor nutzten | 127 % besser | Kein signifikanter Unterschied |

Beide KI-Werkzeuge nutzten dasselbe zugrunde liegende Modell (GPT-4). Die Lehrkräfte halfen dabei, eines davon so zu gestalten, dass es Hinweise gibt, häufige Fehler vorwegnimmt und die Schülerinnen und Schüler durch die Aufgaben führt. Das andere ähnelte dem, was man bei einem allgemeinen Chatbot erleben kann. Die Prozentangaben sind relative Unterschiede zur Gruppe, die ohne KI geübt hat.

Übrigens: Selbst die Schülerinnen und Schüler, die bei ihren Übungsaufgaben **127 % besser** abschnitten, schnitten in der Prüfung nicht signifikant besser ab.

In einem anderen [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Experiment mit Physikstudierenden]] erzielten Studierende mit einem eigens entwickelten KI-Tutor jedoch mehr als doppelt so hohe mediane [[learning-gains|Lerngewinne]] wie Studierende in einem [[active-learning|aktivierenden]] Unterricht – und das in kürzerer Zeit. Das galt für zwei bestimmte Unterrichtseinheiten, wobei das Lernen kurz danach gemessen wurde.

Also: Hilft KI dem Lernen oder schadet sie ihm?

Nun, hilft es Ihrem Lernen oder schadet es ihm, wenn Ihnen jemand bei den Hausaufgaben hilft?

Das hängt wohl ziemlich davon ab, was Sie und diese andere Person tun.

Wenn ich die Implikationen Tausender Forschungsartikel auf ein paar Empfehlungen reduzieren müsste, wären es die folgenden.

- **Achten Sie darauf, was die Person, die KI nutzt, zu tun lernt.** Eine Lernaktivität erfolgreich abzuschließen und aus dieser Aktivität zu lernen, sind zwei verschiedene Dinge.
- **Nutzen Sie KI, um zusätzliche Gelegenheiten zum Üben, für [[feedback|Rückmeldung]], zum Erkunden von Ideen und zum Anwenden des Gelernten zu schaffen.** Seien Sie besonders vorsichtig, wenn Sie KI einsetzen, um solche Gelegenheiten zu beseitigen.
- **Gehen Sie nicht davon aus, dass Sie erkennen, wenn KI falsch liegt oder wenn Sie übermäßig abhängig von ihr werden.** In beidem sind wir nicht besonders gut (siehe [[automation-bias|Automatisierungsbias]] und [[metacognition|Metakognition]]).
- **Überdenken Sie einige unserer bestehenden pädagogischen Praktiken.** KI legt Probleme damit offen, wie wir traditionell lehren, prüfen, motivieren und Studierende unterstützen.
- **Lernen Sie mehr darüber, wie Menschen lernen.** Ein Verständnis von Lernen, Motivation, menschlichem Verhalten und wirksamer Lehre wird Ihnen wahrscheinlich länger dienen als das Wissen, wie man ein bestimmtes KI-Werkzeug bedient.

## Wer sind Sie?

- [Ich studiere](#für-studierende)
- [Ich lehre oder unterrichte](#für-lehrende)
- [Ich bin Elternteil oder Bezugsperson](#für-eltern-und-bezugspersonen)
- [Ich gestalte Lehr- und Lernangebote](#für-lehr--und-curriculumsentwicklerinnen-und--entwickler)
- [Ich bin in der Lehrkräftefortbildung oder beruflichen Weiterbildung tätig](#für-lehrkräftefortbildung-und-berufliche-weiterbildung)
- [Ich entwickle Bildungssoftware oder KI-Werkzeuge](#für-entwicklerinnen-und-entwickler-von-bildungssoftware-und-ki-werkzeugen)
- [Ich arbeite in der Bildungsadministration oder Bildungspolitik](#für-bildungsadministration-und-bildungspolitik)
- [Ich betreibe Bildungsforschung](#für-bildungsforschende)

Vielleicht sind auch einige der Vorschläge für die anderen Gruppen für Sie nützlich.

## Für Studierende

**Die Kurzfassung.** Einige der verführerischsten Arten, KI zu nutzen, um sich die Schule zu erleichtern, können es Ihnen zugleich schwerer machen, in späteren Kursen und im Beruf erfolgreich zu sein. Glücklicherweise gibt es einige relativ einfache Arten, KI zu nutzen, die Ihnen tatsächlich helfen können, mehr zu lernen und Ihre Lernzeit besser zu nutzen.

### Wie viel lernen Sie tatsächlich?

Denken Sie an die letzte Aufgabe, die Sie mit Hilfe von KI erledigt haben.

- Wenn Sie morgen eine ähnliche Aufgabe ohne KI erledigen müssten, wie gut würden Sie Ihrer Einschätzung nach abschneiden?
- Könnten Sie Ihre Antworten jemand anderem erklären? Könnten Sie erklären, warum einige alternative Antworten falsch wären?
- Wenn die KI Ihnen eine falsche Antwort gegeben hätte, wie wahrscheinlich ist es, dass Sie es bemerkt hätten?
- Haben Sie schon einmal bei Hausaufgaben gut abgeschnitten und waren dann überrascht, wie schlecht Sie in einer Prüfung über denselben Stoff abschnitten?

Bevor Sie weiterlesen, könnten Sie tatsächlich versuchen, eine der Fragen aus dieser Aufgabe zu beantworten, ohne Ihre früheren Antworten anzusehen.

Wie ist es Ihnen ergangen?

### „Aber ich habe alles verstanden, was mir die KI erklärt hat.“

Wahrscheinlich ja. Leider bedeutet es nicht zwangsläufig, dass Sie sich später daran erinnern oder es anwenden können, wenn Sie etwas verstehen, während es Ihnen jemand erklärt.

Haben Sie schon einmal jemandem beim Musizieren, beim Sport, beim Zeichnen oder beim Lösen einer Matheaufgabe zugesehen und gedacht, das sehe relativ einfach aus – bis Sie es selbst versucht haben?

Etwas Ähnliches passiert beim Lernen. Seine Notizen erneut lesen, Videos ansehen und KI-generierte Erklärungen lesen können alle ein irreführendes *Gefühl des Wissens* erzeugen.

Psychologinnen und Psychologen untersuchen das als Teil der [[metacognition|Metakognition]] (unserer Fähigkeit, das eigene Denken und Lernen zu beobachten und zu regulieren).

In einer [[kreijkes-llm-note-taking-reading-comprehension-2026|Studie mit Schülerinnen und Schülern aus sieben weiterführenden Schulen]] lernten die Beteiligten etwas über historische Ereignisse, indem sie Notizen machten, mit einem KI-Chatbot interagierten oder beides taten.

Die Schülerinnen und Schüler empfanden die Nutzung des Chatbots als einfacher, angenehmer und hilfreicher als das Anfertigen von Notizen.

Drei Tage später erzielten sie nach dem Anfertigen von Notizen auf **allen drei Lernmaßen** höhere Werte als nach der alleinigen Nutzung des Chatbots, einschließlich des Bereichs [[reading-education|Leseverstehen]].

Leider ist das Gefühl, wie viel man lernt, kein besonders guter Hinweis darauf, wie viel man tatsächlich lernt.

### „Warum muss ich das lernen, wenn die KI es für mich erledigen kann?“

Das ist tatsächlich eine gute Frage, und eine, auf die Ihre Lehrkräfte vorbereitet sein sollten.

Es gibt sicherlich Dinge, für deren Erlernen Sie künftig wahrscheinlich weniger Zeit aufwenden müssen.

Angenommen jedoch, Sie stellen jemanden ein, der Ihre Steuererklärung macht, eine Brücke entwirft, eine medizinische Diagnose stellt oder Software für Ihr Unternehmen entwickelt.

Wären Sie damit zufrieden, jemanden einzustellen, der weiß, wie man die KI bittet, diese Dinge zu erledigen, der Ihnen aber nicht sagen könnte, ob die Ergebnisse korrekt sind?

Eine der Schwierigkeiten dabei, beim ersten Erlernen einer Sache [[reducing-over-reliance|übermäßig von KI abhängig]] zu werden, besteht darin, dass Sie möglicherweise genau jene Erfahrungen überspringen, die Ihnen irgendwann ermöglichen würden, KI wirksam zu nutzen und ihre Fehler zu erkennen.

Je mehr Sie über ein Thema wissen, desto nützlicher kann KI für Sie potenziell sein.

### Ein paar Vorschläge für das Lernen mit KI

**1. Versuchen Sie zuerst, die Frage selbst zu beantworten.**

Auch wenn Sie ziemlich sicher sind, dass Sie es falsch machen werden.

Der Versuch, eine Frage zu beantworten, kann Ihnen helfen, Lücken in Ihrem Verständnis zu erkennen, und Ihnen etwas Konkretes geben, wonach Sie suchen können, wenn Sie Rückmeldung erhalten.

Wenn Sie überhaupt keine Idee haben, wo Sie anfangen sollen, bitten Sie um ein [[worked-examples|ausgearbeitetes Beispiel]] dafür, wie man eine ähnliche Aufgabe löst.

**2. Lassen Sie sich von der KI abfragen, statt sich Dinge nur erklären zu lassen.**

Eine der wirksamsten Lernstrategien ist [[retrieval-spacing-interleaving|Abrufübung]] (sich selbst testen).

Sie könnten zum Beispiel den folgenden Prompt mit Material ausprobieren, das Sie weitergeben dürfen.

> Ich bereite mich auf eine Einführungsprüfung in Psychologie vor. Stelle mir jeweils eine Frage nach der anderen zu diesen Lernzielen. Nimm auch Situationen auf, in denen ich das Gelernte anwenden muss. Warte auf meine Antwort, bevor du mir Rückmeldung gibst. Wenn ich etwas falsch habe, hilf mir herauszufinden, warum. Stelle mir gelegentlich eine andere Frage zu etwas, das ich früher verpasst habe.

Sie werden das wahrscheinlich schwieriger finden, als sich von der KI einen Lernleitfaden erstellen zu lassen.

Das ist Teil des Grundes, es zu tun.

**3. Nutzen Sie KI, um herauszufinden, warum Sie etwas falsch machen.**

> So habe ich versucht, diese Aufgabe zu lösen. An welchem Punkt habe ich angefangen, falsch abzubiegen? Löse den Rest der Aufgabe noch nicht für mich.

**4. Verteilen Sie Ihr Lernen über mehrere Tage.**

Lassen Sie sich von der KI helfen, mehrere kürzere Lernsitzungen zu planen. Gehen Sie gelegentlich zurück und üben Sie Stoff aus dem früheren Semester.

Eine Frage fünf Minuten nach dem Lernen beantworten zu können, ist eine deutlich leichtere Leistung, als sie zwei Wochen später beantworten zu können.

**5. Holen Sie sich eine zweite Meinung ein (besonders wenn die KI Ihnen zustimmt).**

KI-Werkzeuge stimmen Nutzenden manchmal zu, auch wenn diese falsch liegen (siehe [[ai-sycophancy|KI-Sykophantie]]).

Prüfen Sie wichtige Informationen anhand Ihres Lehrbuchs, Ihrer Kursmaterialien, der Originalquellen, bei Ihren Lehrkräften, Tutorinnen und Tutoren usw.

**6. Finden Sie heraus, welche KI-Nutzung bei welcher Aufgabe erlaubt ist.**

Was in einem Kurs empfohlen wird, kann in einem anderen als Betrug gelten. Selbst innerhalb desselben Kurses kann die angemessene KI-Nutzung von Aufgabe zu Aufgabe variieren.

Und wenn Sie KI nutzen, weil Sie überfordert, verwirrt, im Rückstand oder besorgt sind, durchzufallen, sollten Sie Ihrer Lehrkraft vielleicht mitteilen, dass Sie Schwierigkeiten haben. Sie haben möglicherweise deutlich mehr Möglichkeiten, [[help-seeking|Hilfe zu bekommen]], als Ihnen bewusst ist.

### Etwas, das Sie diese Woche ausprobieren können

Sagen Sie vor Ihrer nächsten Prüfung voraus, welche Note Sie erhalten werden. Legen Sie dann eine Übungsprüfung ab, ohne in Ihre Notizen zu sehen oder Hilfe von KI zu holen.

Vergleichen Sie Ihre vorhergesagte und Ihre tatsächliche Punktzahl.

Vielleicht lernen Sie etwas deutlich Nützlicheres darüber, wie Sie sich auf Ihre Prüfung vorbereiten, als wenn Sie dieselbe Zeit damit verbringen, Ihre Notizen erneut zu lesen.

**Siehe auch**

- [[study-with-ai|Wie soll ich KI nutzen, um wirksam zu lernen?]]
- [[prepare-students-ai-careers|Was sollten Studierende für Berufe lernen, in denen KI alltäglich ist?]]
- [[verify-ai-output|Wie lehre ich Studierende, KI-Ausgaben zu verifizieren?]]
- [[cognitive-offloading|Kognitive Auslagerung]]
- [[help-seeking|Hilfesuche]]

## Für Lehrende

**Die Kurzfassung.** Wenn es eine Sache gibt, die ich als Reaktion auf KI empfehlen würde, dann die, zu überdenken, was Studierende tatsächlich tun müssen, um in Ihrem Kurs erfolgreich zu sein. Wie eng entspricht das dem, was Sie sie lernen lassen wollen?

### Ein kleines Gedankenexperiment

Stellen Sie sich einen Studierenden vor, der Folgendes tut.

- Besucht Ihre Vorlesungen nicht und sieht sich Ihre [[video-education|Lehrvideos]] nicht an.
- Liest die zugewiesene Lektüre nicht.
- Nutzt KI, um die meisten Hausaufgaben, Arbeiten und Diskussionsbeiträge zu erledigen.
- Prägt sich genug Informationen ein, um die verbleibenden Quizze oder Prüfungen zu bestehen.
- Beendet das Semester mit verhältnismäßig wenig zusätzlichem Wissen oder Können.

Welche Note könnte dieser Studierende in Ihrem Kurs potenziell erhalten?

Eine Eins? Eine Zwei? Eine Drei?

Stellen Sie sich nun einen anderen Studierenden vor, der alle Texte liest, am Unterricht teilnimmt, mit den Aufgaben ringt, Fehler macht, Rückmeldung erhält und sein Verständnis und seine Fähigkeiten im Laufe des Semesters erheblich verbessert.

Könnte dieser Studierende potenziell eine schlechtere Note erhalten als der erste?

Wenn ja, sollten Sie vielleicht einige Aspekte Ihrer Kursgestaltung und Bewertungspraxis überdenken.

Übrigens gab es eine Variante dieses Problems schon lange vor ChatGPT.

### „Mein größtes Problem mit KI ist, dass Studierende damit betrügen.“

Das ist sicherlich ein berechtigtes Anliegen.

Stellen Sie sich jedoch vor, morgen würde jemand einen vollständig treffsicheren [[ai-detection|KI-Detektor]] erfinden, der mit jedem aktuellen und künftigen KI-Werkzeug funktioniert.

Welcher Anteil Ihrer Studierenden würde dann Folgendes tun?

- Die zugewiesene Lektüre lesen?
- Früher mit Aufgaben beginnen?
- Wirksamer lernen?
- Hilfe suchen, wenn sie auf Schwierigkeiten stoßen?
- Die Rückmeldung anwenden, die Sie ihnen geben?
- Sich sechs Monate nach Abschluss Ihres Kurses noch an das Gelernte erinnern und es nutzen?

Eine Möglichkeit zu beseitigen, dem Lernen auszuweichen, führt nicht zwangsläufig dazu, dass Studierende die Aktivitäten ausüben, die ihnen beim Lernen helfen würden.

Und selbstverständlich haben wir derzeit nichts, was einem vollständig treffsicheren KI-Detektor nahekäme. Vorhandene Detektoren können menschliches Schreiben falsch zuordnen, KI-generiertes Schreiben übersehen und bestimmte Gruppen von Studierenden überproportional treffen. Ich würde davon abraten, Detektorwerte zu verwenden, um nachzuweisen, dass ein Studierender betrogen hat.

Siehe [[should-we-use-ai-detectors|Sollten wir KI-Detektoren nutzen?]].

### Überdenken Sie, was Ihre Aufgaben tatsächlich prüfen

Angenommen, eines Ihrer Lernziele ist, dass Studierende die Glaubwürdigkeit von Informationen beurteilen können.

Sie verlangen von Studierenden eine Forschungsarbeit, die fünf wissenschaftliche Quellen einbezieht.

Früher mussten Studierende bei dieser Aufgabe möglicherweise all das tun.

1. Eine untersuchbare Frage identifizieren.
2. Nach relevanten Informationen suchen.
3. Mehrere Quellen lesen und vergleichen.
4. Die Glaubwürdigkeit dieser Quellen beurteilen.
5. Widersprüchliche Befunde miteinander in Einklang bringen.
6. Ein evidenzbasiertes Argument entwickeln und kommunizieren.

KI kann heute potenziell alle diese sechs Schritte erledigen.

Selbst wenn die resultierende Arbeit hervorragend ist: Wie viel können Sie daraus darüber ableiten, ob der Studierende zu diesen Dingen fähig ist?

Das ist eine Frage der [[assessment-validity|Assessmentvalidität]].

Sie könnten erwägen, einige der folgenden Aktivitäten in die Aufgabe einzubauen.

| Statt sich ausschließlich zu verlassen auf … | Könnten Sie Studierende auch … |
| --- | --- |
| eine Bibliografie | erklären lassen, warum sie eine Quelle aufgenommen und eine andere verworfen haben. |
| eine [[meta-analysis-systematic-review|Literaturübersicht]] | zwei scheinbar widersprüchliche Forschungsbefunde miteinander in Einklang bringen lassen. |
| eine gelöste Matheaufgabe | einen Fehler in der Lösung einer anderen Person diagnostizieren lassen. |
| einen Laborbericht | ein unerwartetes Ergebnis erklären und ein Folgeexperiment vorschlagen lassen. |
| ein Computerprogramm | das Programm als Reaktion auf eine neue Anforderung verändern lassen. |
| einen Diskussionsbeitrag | auf den konkreten Einwand einer Kommilitonin oder eines Kommilitonen reagieren und die eigene Ausgangsposition überdenken lassen. |
| eine Abschlussarbeit | zwei wesentliche Überarbeitungen erklären lassen, die sie vorgenommen haben, und warum. |

Natürlich kann KI Studierenden potenziell auch bei diesen zusätzlichen Aktivitäten helfen.

Das ist ein Grund, warum ich nicht zu viel Zeit damit verbringen würde, vollständig KI-feste Aufgaben zu erfinden. Versuchen Sie stattdessen, verschiedene Arten von Belegen für das Lernen der Studierenden zu sammeln, einschließlich Gelegenheiten, ihr Verständnis unter Bedingungen zu zeigen, die zur geprüften Fähigkeit passen.

Für einen [[asynchronous-online-courses-ai|asynchronen Onlinekurs]] könnte das kurze Einzelgespräche, barrierefrei aufgezeichnete Erklärungen, interaktive Fälle oder regelmäßige Gelegenheiten umfassen, früher Gelerntes auf ungewohnte Situationen anzuwenden.

Siehe [[redesign-assessment-ai-era|Assessment im KI-Zeitalter neu gestalten]].

### Überdenken Sie, warum Ihre Studierenden KI nutzen

Wenn ein Studierender KI nutzt, um Ihre Aufgaben für sich erledigen zu lassen: Was verursacht dieses Verhalten?

Vielleicht …

- sieht der Studierende wenig Relevanz in der Aufgabe.
- glaubt der Studierende, alle anderen würden KI nutzen.
- hat der Studierende bis zur letzten Minute gewartet.
- traut sich der Studierende nicht zu, die Aufgabe erfolgreich zu erledigen.
- arbeitet der Studierende in zwei Jobs und pflegt Familienangehörige.
- weiß der Studierende nicht, wie man lernt oder anfängt.
- macht sich der Studierende mehr Sorgen um Punktverlust als ums Lernen.
- hat der Studierende entdeckt, dass er mit KI eine bessere Note bekommt.

Würde dieselbe Intervention bei allen diesen acht Studierenden gleichermaßen wirken?

Wahrscheinlich nicht.

Mehrere gut etablierte psychologische Theorien können uns helfen, diese Fragen zu durchdenken.

| Theorie oder Rahmenwerk | Fragen, die Sie sich zu Ihrem Kurs stellen könnten |
| --- | --- |
| [[self-determination-theory|Selbstbestimmungstheorie]] | Haben Studierende bedeutsame Wahlmöglichkeiten? Gelegenheiten, Erfolg zu erleben? Verbindungen zu anderen Menschen? |
| [[theory-of-planned-behavior|Theorie des geplanten Verhaltens]] | Was glauben Studierende über die Nutzung von KI? Was glauben sie, tun ihre Kommilitoninnen und Kommilitonen? Wie fähig fühlen sie sich, die Arbeit selbst zu erledigen? |
| [[self-efficacy|Selbstwirksamkeit]] | Haben Studierende ausreichende Belege dafür, dass sie durch eigene Anstrengung erfolgreich sein können? |
| [[self-regulated-learning|Selbstreguliertes Lernen]] | Haben Studierende gelernt, zu planen, ihr Verständnis zu beobachten, Hilfe zu holen und ihre Lernstrategien anzupassen? |
| [[belonging|Zugehörigkeit]] | Fühlen sich Studierende wohl dabei, zuzugeben, dass sie Schwierigkeiten haben? |

Diese eröffnen deutlich mehr Möglichkeiten, [[ai-misuse-learning-harm|KI-Missbrauch]] zu begegnen, als einfach einen weiteren Absatz in Ihren Lehrplan aufzunehmen.

Wenn zum Beispiel Prokrastination zum KI-Missbrauch beiträgt, könnten Sie Studierende die ersten fünf Minuten einer größeren Aufgabe im Unterricht oder als Teil einer früheren Onlineaktivität erledigen lassen.

Wenn Studierende an ihrer Fähigkeit zweifeln, erfolgreich zu sein, geben Sie Beispiele für die Schwierigkeiten und Fortschritte früherer Studierender, Gelegenheiten zum Üben mit geringem Risiko und Rückmeldung, die sie tatsächlich nutzen können, bevor sie eine Endnote erhalten.

### „Aber Studierende werden in ihrem Beruf mit KI arbeiten. Sollten wir sie nicht schon jetzt damit arbeiten lassen?“

Oft ja.

Bedenken Sie jedoch den Unterschied zwischen dem, was eine erfahrene Buchhalterin und ein angehender Buchhaltungsstudent aus der Nutzung von KI beim Erstellen eines Jahresabschlusses lernen könnten.

Die Buchhalterin spart vielleicht Zeit bei etwas, das sie bereits zu tun gelernt hat. Der Studierende spart vielleicht Zeit, indem er die Aktivität vermeidet, durch die er es gelernt hätte.

Sie könnten drei verschiedene didaktische Ziele unterscheiden.

- **Eine Fertigkeit selbstständig ausüben lernen.** Lassen Sie Studierende die Fertigkeit mit angemessener didaktischer Unterstützung selbst üben und zeigen.
- **Eine Fertigkeit mit KI ausüben lernen.** Bringen Sie Studierenden bei, KI wirksam zu nutzen und ihre Fehler zu erkennen und zu korrigieren.
- **Lernen, wann und ob KI zu nutzen ist.** Lassen Sie Studierende Alternativen vergleichen und ihre Entscheidungen begründen.

Alle drei könnten Lernziele im selben Kurs sein.

### Machen Sie Ihre KI-Richtlinien konkreter

Statt Studierenden nur mitzuteilen, dass KI erlaubt oder verboten ist, geben Sie einige Beispiele zur jeweiligen Aufgabe.

Für eine Forschungsarbeit könnten Sie Studierenden zum Beispiel diese Vorgaben geben.

- **Empfohlen.** Die KI bitten, mögliche Gegenargumente gegen die eigene These vorzuschlagen.
- **Mit Offenlegung erlaubt.** Rückmeldung zur Gliederung des Entwurfs einholen und erläutern, welche Vorschläge übernommen wurden.
- **Nicht erlaubt.** Eine KI-generierte Analyse von Quellen einreichen, die man nicht gelesen hat.

Erläutern Sie, warum Sie diese Unterscheidungen getroffen haben, und zwar mit Blick darauf, was Studierende lernen sollen. Siehe [[course-ai-policy|Eine KI-Richtlinie für den Kurs entwickeln]].

### Und wie steht es mit der eigenen KI-Nutzung?

Auch hier gibt es einige vielversprechende Befunde.

In einer [[roy-chatgpt-lesson-preparation-nfer-2024|randomisierten Studie mit 68 weiterführenden Schulen in England]] verbrachten Lehrkräfte der Naturwissenschaften mit ChatGPT etwa 56 Minuten pro Woche damit, Unterricht und Materialien für die untersuchten Klassen vorzubereiten, gegenüber 82 Minuten in der Vergleichsgruppe. Unabhängige Gutachterinnen und Gutachter fanden keinen signifikanten Unterschied in der Qualität der Materialien.

Einige Dinge, für die Sie KI ausprobieren könnten, sind die folgenden.

- Beispiele und Gegenbeispiele zu einem schwierigen Konzept erzeugen.
- Mögliche Fehlvorstellungen oder verwirrende Aspekte einer Aufgabe identifizieren.
- Zusätzliche Übungsaufgaben mit Rückmeldung entwickeln.
- Fälle und Szenarien erstellen, die zu den Interessen und Berufszielen der Studierenden passen.
- Alternative Erklärungen für etwas vorschlagen, womit Studierende Schwierigkeiten haben.
- Mögliche Abstimmungsprobleme zwischen Ihren Lernzielen, Aktivitäten und Assessments identifizieren.

Bei der Übertragung von [[ai-grading-fairness-reliability|Bewertung]], [[ai-feedback-at-scale|folgenreicher Rückmeldung]] und Entscheidungen über einzelne Studierende an KI wäre ich deutlich vorsichtiger. Prüfen Sie generierte Materialien selbst und schützen Sie die [[privacy|Privatsphäre der Studierenden]].

Sie könnten außerdem überlegen, was Sie mit der gewonnenen Zeit tun könnten. Könnten Sie zum Beispiel etwas mehr davon mit Studierenden verbringen, die sonst verhältnismäßig wenig individuelle Aufmerksamkeit erhalten?

### Etwas, das Sie vor dem nächsten Semester ausprobieren können

Wählen Sie eine wichtige Aufgabe in Ihrem Kurs. Erledigen Sie sie selbst mit KI, unter Bedingungen, die denen Ihrer Studierenden ähneln.

Stellen Sie sich dann die folgenden Fragen.

1. Was musste ich wissen, um diese Aufgabe zu erledigen?
2. Worüber hätte ich überhaupt nichts wissen können und es trotzdem geschafft?
3. Welche dieser Dinge sollen meine Studierenden tatsächlich lernen?
4. Welche Änderungen könnte ich vornehmen, um Studierenden mehr Übung zu geben und mir bessere Belege für ihr Lernen zu liefern?

**Siehe auch**

- [[reducing-over-reliance|Wie halte ich Studierende davon ab, übermäßig von KI abhängig zu werden?]]
- [[reduce-ai-cheating|Wie kann ich KI-Betrug in meinem Kurs reduzieren?]]
- [[incorporating-ai-literacy|Wie soll ich KI-Kompetenz in meinen Kurs einbringen?]]
- [[asynchronous-online-courses-ai|KI in asynchronen Onlinekursen]]
- [[what-not-to-do-ai-education|Was sollten Pädagoginnen und Pädagogen im Umgang mit KI vermeiden?]]

## Für Eltern und Bezugspersonen

**Die Kurzfassung.** Achten Sie mindestens genauso darauf, was Ihr Kind zu tun lernt, wie auf seine Noten und darauf, ob es seine Hausaufgaben erledigt hat.

### Wann sollten Sie sich Sorgen machen?

Angenommen, Ihr Kind brauchte früher eine Stunde für die Mathehausaufgaben, blieb häufig hängen und bat Sie gelegentlich um Hilfe.

Jetzt erledigt es die Hausaufgaben in 15 Minuten, hat fast alles richtig und bittet selten um Unterstützung.

Würden Sie das als gute Nachricht betrachten?

Das könnte es durchaus sein. Vielleicht hat es ein viel besseres Verständnis des Stoffs entwickelt.

Es könnte aber auch bedeuten, dass jemand oder etwas anderes zunehmend mehr Arbeit für Ihr Kind erledigt.

In einem [[generative-ai-guardrails-harm-learning|großen Experiment mit Schülerinnen und Schülern der Oberstufe im Fach Mathematik]] schnitten diejenigen mit Zugang zu einem allgemeinen KI-Chatbot bei den Übungsaufgaben 48 % besser ab, erzielten danach aber in einer Prüfung ohne KI 17 % schlechtere Ergebnisse als Schülerinnen und Schüler, die ohne KI geübt hatten.

### „Mein Kind sollte bei den Hausaufgaben keine Hilfe brauchen.“

Tatsächlich ist es eine wichtige Fähigkeit für sich, [[help-seeking|zu lernen, wie und wann man Hilfe holt]].

Bedenken Sie einige der verschiedenen Arten, wie Sie einem Kind das Fahrradfahren beibringen könnten.

Sie könnten das Fahrrad festhalten, während es balancieren lernt, ihm zeigen, wie die Bremsen funktionieren, oder ihm helfen, nach einem Sturz wieder aufzustehen.

Sie könnten es auch in einen Fahrradanhänger setzen und durch die Nachbarschaft ziehen.

Mit dem zweiten Ansatz kommen Sie wahrscheinlich deutlich weiter.

Dasselbe gilt für Hilfe bei den Hausaufgaben von Eltern, Tutorinnen und Tutoren, Geschwistern und KI.

### Ein paar Dinge, die Sie ausprobieren können

- Bitten Sie Ihr Kind gelegentlich, Ihnen etwas beizubringen, das es kürzlich gelernt hat.
- Fragen Sie, was es zunächst schwierig fand und was ihm geholfen hat, es zu verstehen.
- Lassen Sie sich ein Beispiel zeigen, bei dem die KI etwas falsch gemacht hat.
- Ermutigen Sie es, eine Aufgabe zu versuchen, bevor es um Hilfe bittet, wenn das angemessen ist.
- Wenn es Schwierigkeiten hat, helfen Sie ihm, eine konkrete Frage zu formulieren, die es seiner Lehrkraft stellen kann.
- Fragen Sie die Lehrkraft, welche KI-Nutzung für die jeweiligen Aktivitäten angemessen ist.
- Finden Sie heraus, welche Informationen ein KI-Werkzeug sammelt, für welche Altersgruppen es gedacht ist und welche Aufsicht oder Erlaubnis erforderlich ist.

Sie müssen nicht unbedingt selbst die Antwort kennen, um hilfreich zu sein.

Mit einem altersgerechten, zugelassenen Werkzeug könnten Sie zum Beispiel die folgende Frage stellen.

> Mein Kind hat Schwierigkeiten zu verstehen, warum 1/4 kleiner ist als 1/3. Schlage eine Aktivität vor, die wir gemeinsam mit Dingen durchführen können, die wir zu Hause haben. Nimm einige Fragen auf, die ich stellen kann, um herauszufinden, was es denkt.

Am Ende falten Sie vielleicht zwei gleiche Blätter Papier, eines in Drittel und eines in Viertel. Bitten Sie Ihr Kind, vorherzusagen, welches Stück größer sein wird, bevor Sie eines auf das andere legen.

Übrigens kann es deutlich aufschlussreicher sein, ein Kind erklären zu lassen, was es denkt, als einfach herauszufinden, ob es die Antwort richtig hatte.

### Was, wenn mein Kind beschuldigt wird, mit KI zu betrügen?

Fragen Sie, welche Belege vorliegen, was in der Aufgabenstellung stand und ob Ihr Kind Gelegenheit hat, seine Arbeit zu erklären.

Der [[should-we-use-ai-detectors|Wert eines KI-Detektors]] allein kann nicht belegen, dass ein Studierender betrogen hat.

Und wenn Ihr Kind übermäßig abhängig von KI wird, versuchen Sie herauszufinden, warum. [[anxiety-and-stress|Angst]], Schwierigkeiten mit dem Stoff, mangelndes Selbstvertrauen, Zeitdruck und Unsicherheit über die Erwartungen können unterschiedliche Formen der Unterstützung erfordern.

**Siehe auch**

- [[parents-and-families|Eltern und Familien]]
- [[ai-guidance-children-under-13|Wie sollten Eltern und Pädagogische Fachkräfte mit Kindern unter 13 Jahren an KI herangehen?]]
- [[ai-anxiety-wellbeing|Wie beeinflusst KI Angst und Wohlbefinden von Studierenden, und was können wir tun?]]

## Für Lehr- und Curriculumsentwicklerinnen und -entwickler

**Die Kurzfassung.** Wenn Sie KI in eine Lernaktivität einbauen, identifizieren Sie genau, welche intellektuellen Aktivitäten Sie an die KI übertragen und welche Sie den Lernenden überlassen.

### Wer lernt hier eigentlich?

Angenommen, Sie haben eine Onlinelektion entwickelt, in der Studierende bisher Folgendes tun mussten.

- Mehrere Artikel lesen.
- Die wichtigsten Ideen identifizieren.
- Verschiedene Erklärungen vergleichen.
- Diese Ideen in einer Concept Map organisieren.
- Die Beziehungen zwischen den Konzepten erklären.

Sie beschließen, die Lektion ansprechender und zugänglicher zu machen, indem Sie ein KI-Werkzeug einbauen, das die Artikel zusammenfasst, die Hauptideen identifiziert, eine Concept Map erzeugt und die Beziehungen zwischen den Konzepten erklärt.

Die Studierenden lieben es. Sie erledigen die Aktivität in der halben Zeit.

Was ist mit den Lernzielen passiert?

Möglicherweise haben Sie gerade den größten Teil der Lernaktivität erfolgreich automatisiert.

### „Aber wir reduzieren doch die kognitive Belastung.“

Die Reduktion [[cognitive-load-theory|kognitiver Belastung]] kann sicherlich hilfreich sein, besonders für Studierende, die mit einem Thema nicht vertraut sind.

Die didaktischen Implikationen hängen jedoch stark davon ab, *welche* kognitiven Aktivitäten Sie beseitigen.

Betrachten Sie zum Beispiel zwei Verwendungen von KI in einem Geschichtskurs.

- KI hilft einem Studierenden, sich in einer schlecht geordneten Sammlung historischer Dokumente zurechtzufinden.
- KI identifiziert die widersprüchlichen Perspektiven in diesen Dokumenten und entwickelt eine Interpretation, warum sie sich unterscheiden.

Wenn das Lernziel darin besteht, widersprüchliche historische Darstellungen zu interpretieren, gibt es einen ziemlich wichtigen Unterschied zwischen diesen beiden Verwendungen.

Dieselbe KI-generierte Zusammenfassung kann für ein Lernziel äußerst hilfreich und für ein anderes kontraproduktiv sein.

Siehe [[cognitive-offloading|Kognitive Auslagerung]] und [[worked-examples|Ausgearbeitete Beispiele]].

### Überdenken Sie, was eine interaktive Lernaktivität ausmacht

Ein Rahmenwerk, das ich für besonders nützlich halte, um über KI-gestützte Lernaktivitäten nachzudenken, ist Michelene Chis [[icap-framework|ICAP-Rahmen]].

Betrachten Sie vier verschiedene Arten, eine KI-generierte Erklärung in eine Lektion einzubauen.

| Art der Beteiligung | Beispiel |
| --- | --- |
| Passiv | Eine KI-generierte Erklärung lesen. |
| Aktiv | Wichtige Teile der Erklärung markieren. |
| Konstruktiv | Eine alternative Erklärung entwickeln oder eine unausgesprochene Annahme identifizieren. |
| Interaktiv | Mit einem anderen Studierenden einen Dissens über die Erklärung ausräumen und dabei auf dem Denken des anderen aufbauen. |

Einfach mit einem Chatbot zu interagieren, stellt nicht zwangsläufig eine interaktive Beteiligung im Sinne dieses Rahmenwerks dar. Ein Studierender könnte ein ausführliches Gespräch mit einem KI-Werkzeug führen und dabei sehr wenig eigenes Denken beitragen.

### Gestalten Sie für abnehmende Abhängigkeit von didaktischer Unterstützung

Es gibt eine lange Forschungstradition zu [[scaffolding|Scaffolding]], [[worked-examples|ausgearbeiteten Beispielen]], kognitiver Lehre und angeleitetem Üben, die für die Gestaltung KI-gestützter Lernaktivitäten besonders relevant ist.

Sie könnten zum Beispiel eine Sequenz gestalten, in der Studierende Folgendes tun.

1. Ein Beispiel studieren, in dem jemand eine Aufgabe löst und seine Entscheidungen erklärt.
2. Eine teilweise gelöste Aufgabe vervollständigen.
3. Eine Aufgabe mit verfügbaren Hinweisen lösen.
4. Eine ähnliche Aufgabe selbstständig lösen.
5. Das Gelernte in einer ungewohnten Situation anwenden.
6. Eine KI-generierte Lösung bewerten, die einen plausiblen Fehler enthält.

KI könnte bei der Entwicklung und Unterstützung jeder dieser Aktivitäten nützlich sein.

Umfang und Art der Unterstützung, die Studierende brauchen, variieren stark mit ihrem [[prior-knowledge|Vorwissen]]. Von einer völligen Anfängerin zu verlangen, endlos zu ringen, bevor sie irgendeine Erklärung erhält, kann genauso kontraproduktiv sein wie das sofortige Liefern aller Antworten.

### Überdenken Sie, was Sie unter Barrierefreiheit verstehen

KI kann sehr nützliche Unterstützung bei Transkription, Übersetzung, alternativen Darstellungen, Organisation, Lesen und Kommunikation bieten.

Seien Sie vorsichtig mit der Annahme, eine Anpassung behindere das Lernen, nur weil sie etwas leichter macht.

Wenn ein Studierender zum Beispiel [[speech-and-voice-technologies|Text-to-Speech]] nutzt, um ein [[biology-education|Biologielehrbuch]] zu lesen, und Ihr Ziel das Verständnis der Zellatmung ist: Welchem pädagogischen Zweck würde es dienen, diesem Studierenden den Zugang zum Text schwerer zu machen?

Die Antwort könnte in einer Aktivität anders aussehen, die speziell darauf ausgelegt ist, die selbstständige Leseflüssigkeit zu prüfen.

Siehe [[ai-disabled-neurodivergent-learners|Wie kann KI behinderte und neurodivergente Lernende in meinem Kurs unterstützen?]].

### Etwas, das Sie in Ihrem nächsten Designprojekt ausprobieren können

Fügen Sie Ihrem bestehenden Kursabstimmungsdokument oder Storyboard zwei Spalten hinzu.

| Lernziel | Was tut der Lernende tatsächlich? | Was tut die KI? |
| --- | --- | --- |
| Konkurrierende Erklärungen bewerten | Annahmen identifizieren und Evidenz abwägen | Alternative Erklärungen zur Bewertung bereitstellen |
| Einen Fehler diagnostizieren | Den Fehler finden und erklären | Beispiele mit typischen Fehlern erzeugen |
| Mit einer Kundin oder einem Kunden kommunizieren | Fragen stellen und auf Anliegen eingehen | Eine Kundin oder einen Kunden mit bestimmten Bedürfnissen simulieren |
| Ein Argument entwickeln | Evidenz auswählen und eine Position verteidigen | Einwände erheben und mögliche Schwachstellen identifizieren |

Wenn die meisten Verben in Ihren Lernzielen in die KI-Spalte gewandert sind, sollten Sie Ihr Design vielleicht überdenken.

**Siehe auch**

- [[designing-ai-into-learning|Wie sollte KI in die Lernerfahrung designed werden?]]
- [[learning-design|Lerndesign]]
- [[transfer-of-learning|Lerntransfer]]
- [[universal-design-for-learning|Universelles Design für das Lernen (UDL)]]

## Für Lehrkräftefortbildung und berufliche Weiterbildung

**Die Kurzfassung.** Überlegen Sie, weniger Ihrer Fortbildungszeit darauf zu verwenden, zu zeigen, was KI kann, und mehr darauf, Pädagoginnen und Pädagogen dabei zu helfen, zu überdenken, was sie von Studierenden verlangen.

### Wie wirksam war Ihre letzte KI-Fortbildung?

Welcher Anteil der Teilnehmenden hat anschließend etwas der Folgenden getan?

- Eine Aufgabe oder ein Assessment verändert.
- Die Art der Rückmeldung geändert.
- Eine [[ai-literacy|KI-Kompetenz]]-Aktivität in einen Kurs eingebaut.
- Den Umgang mit vermutetem akademischem Fehlverhalten geändert.
- Bessere Belege für das Lernen der Studierenden gesammelt.

Woher würden Sie das wissen?

Manchmal machen wir dieselben Annahmen über das Lernen von Lehrenden, die wir Lehrenden nahelegen, über das Lernen von Studierenden zu überdenken.

Wir halten einen Vortrag, demonstrieren einige interessante Werkzeuge, teilen eine Ressourcenliste und fragen die Teilnehmenden, wie nützlich sie die Veranstaltung fanden.

Dann hoffen wir, dass sie das Gelernte anwenden.

### „Lehrende müssen im Umgang mit KI sicherer werden.“

Manche sicherlich.

Andere müssten vielleicht mit einigen der Arten, wie sie KI bereits nutzen, etwas weniger sicher werden.

In einer [[ai-literacy-assessment-misalignment|Studie mit 288 Lehrkräften]] verglichen Forschende die selbst berichtete KI-Kompetenz der Lehrkräfte mit ihrer Leistung in einem Test zur KI-Kompetenz.

Unter den Teilnehmenden schätzten sich 43 durchgängig verhältnismäßig hoch ein und schnitten im Test schlechter ab. Weitere 59 zeigten das umgekehrte Muster. Insgesamt waren die Zusammenhänge zwischen wahrgenommener und gezeigter Kompetenz schwach. Diese Studie lag als Preprint vor und betraf Lehrkräfte der Klassenstufen K–12, daher wäre ich vorsichtig damit, die genauen Zahlen auf [[higher-ed|Hochschul]]lehrende zu verallgemeinern.

Das Vertrauen in die Nutzung von KI zu erhöhen und die Kompetenz in der Nutzung von KI zu erhöhen, sind unterschiedliche Fortbildungsziele.

### Ein paar Alternativen zur klassischen Werkzeugfortbildung

**1. Lassen Sie Teilnehmende ihre eigenen Aufgaben mit KI erledigen.**

Bitten Sie sie zu identifizieren, was Studierende vermeiden lernen könnten, während sie die Aufgabe trotzdem erfolgreich abschließen.

Geben Sie ihnen dann Zeit, sie neu zu gestalten.

**2. Lassen Sie Teilnehmende einige tatsächliche Beispiele bewerten.**

Hier sind einige Möglichkeiten, bei Bedarf mit fiktiven oder angemessen anonymisierten Beispielen.

- Drei Arbeiten von Studierenden, einige mit KI-Unterstützung geschrieben.
- Mehrere KI-generierte Multiple-Choice-Fragen mit verschiedenen Arten von Problemen.
- KI-generierte Rückmeldung zu einer absichtlich fehlerhaften Antwort eines Studierenden.
- Ein Fall von [[academic-integrity|akademischer Integrität]] mit uneindeutigen Belegen.
- Ein KI-generierter Unterrichtsplan, der beeindruckend aussieht, aber wenige Übungsgelegenheiten für Studierende bietet.

Lassen Sie die Teilnehmenden einzeln entscheiden, bevor sie sich mit Kolleginnen und Kollegen austauschen.

**3. Bauen Sie Vorhersage und Rückmeldung in Ihre Fortbildungen ein.**

Bevor Sie Forschungsbefunde präsentieren, bitten Sie die Teilnehmenden, sie vorherzusagen.

Zum Beispiel: In einem [[generative-ai-guardrails-harm-learning|Matheexperiment an weiterführenden Schulen]] übten Schülerinnen und Schüler mit einem allgemeinen Chatbot, einem eigens entwickelten KI-Tutor oder ohne KI. Welche Gruppe würden die Teilnehmenden in einer Prüfung ohne KI vorn erwarten? Wie zuversichtlich sind sie, dass sie KI-generiertes Schreiben erkennen können?

Menschen sind vielleicht eher bereit, eine Überzeugung zu überdenken, wenn sie zuerst Gelegenheit hatten, zu erkennen, dass sie sie haben.

Siehe [[refutation-text|Refutationstext]] und [[misconceptions|Missverständnisse über KI]].

**4. Entwickeln Sie [[discipline-specific-aied|fachspezifische]] Lerngemeinschaften.**

Eine Lehrkraft für Englisch, eine für Schweißtechnik, eine für Pflege und eine für Analysis haben vielleicht sehr unterschiedliche Anliegen zu KI.

Geben Sie Teilnehmenden Gelegenheit, mit Kolleginnen und Kollegen an den besonderen Problemen ihres Fachunterrichts zu arbeiten.

**5. Bleiben Sie nach der Fortbildung dran.**

Sie könnten zum Beispiel ein Programm mit drei Sitzungen organisieren.

| Sitzung | Aktivität |
| --- | --- |
| Vor dem Semester | Eine bestehende Aufgabe mit Kolleginnen und Kollegen neu gestalten. |
| Während des Semesters | Arbeiten von Studierenden, ihre Fragen und unerwartete Schwierigkeiten untersuchen. |
| Nach dem Semester | Die Ergebnisse bewerten, die Aufgabe überarbeiten und Beispiele teilen. |

### Etwas zum Überdenken

Angenommen, jedes KI-Werkzeug, das Sie im vergangenen Jahr in Ihren Fortbildungen demonstriert haben, wäre morgen verschwunden.

Wie viel von dem, was die Teilnehmenden gelernt haben, wäre für sie noch nützlich?

Wissen über [[assessment|Assessment-Design]], [[motivation|Lernmotivation]], [[feedback|Rückmeldung]], [[learning-theories|Lernwissenschaft]], [[accessibility|Barrierefreiheit]], [[verify-ai-output|Verifikation]] und [[ethics|ethische Entscheidungsfindung]] würde wahrscheinlich so manchen Technologiewechsel überstehen.

Ich würde diese Themen zu durchgehenden Fäden eines KI-Fortbildungsprogramms machen.

**Siehe auch**

- [[faculty-development-ai|Wie designe ich Fakultätsentwicklung für KI, die die Praxis tatsächlich verändert?]]
- [[faculty-ai-competencies|Welche Kompetenzen braucht die Fakultät in Bezug auf KI?]]
- [[educational-development|Lehr- und Curriculumsentwicklung]]

## Für Entwicklerinnen und Entwickler von Bildungssoftware und KI-Werkzeugen

**Die Kurzfassung.** Eine der wichtigsten Eigenschaften eines pädagogischen KI-Werkzeugs ist vielleicht, wozu es den Lernenden irgendwann ohne dieses Werkzeug befähigt.

### Würde Ihr Produkt diesen Test bestehen?

Angenommen, Studierende nutzen Ihre Bildungsanwendung ein ganzes Semester lang.

Ihre Werte innerhalb der Anwendung verbessern sich. Sie erledigen mehr Aktivitäten. Sie berichten, dass sie es hilfreich finden. Lehrende berichten, dass es ihnen Zeit spart.

Dann beurteilt jemand unabhängig die Fähigkeit der Studierenden, das Gelernte auf ungewohnte Probleme anzuwenden.

Es gibt keinen Unterschied zwischen Studierenden, die Ihre Anwendung genutzt haben, und denen, die sie nicht genutzt haben.

Würden Sie Ihr Produkt dann noch als erfolgreich betrachten?

Möglicherweise, je nach Zweck und Kosten. Aber wenn Sie behaupten, es verbessere das Lernen, haben Sie ein Problem.

### „Sobald die zugrunde liegende KI intelligent genug ist, haben wir einen exzellenten Tutor.“

Stellen Sie sich vor, Sie stellen einen Analysis-Tutor ein, der Folgendes kann.

- Jede Aufgabe in Ihrem Lehrbuch korrekt lösen.
- Sofort eine Erklärung jeder Lösung erzeugen.
- Studierenden vollständige Antworten geben, wann immer sie danach fragen.

Der Tutor erfährt selten, was Studierende denken, bemerkt nicht, wenn Studierende zunehmend von Unterstützung abhängig werden, und hat keine Ahnung, woran sich Studierende von einer Sitzung zur nächsten erinnern.

Würden Sie diese Person als exzellenten Tutor betrachten?

Über ein Fach Bescheid zu wissen und zu wissen, wie man anderen hilft, dieses Fach zu lernen, sind unterschiedliche Kompetenzen.

Diese Unterscheidung hat eine lange Geschichte in der Bildungsforschung (siehe [[tpack|pädagogisches Inhaltswissen und TPACK]]).

### Jede Entscheidung über die Oberfläche ist potenziell eine didaktische Entscheidung

Betrachten Sie einige der Alternativen, die verfügbar sind, wenn ein Studierender auf ein schwieriges Problem stößt.

| Funktion | Alternative, die es zu prüfen lohnt |
| --- | --- |
| Antwort anzeigen | Ein verwandtes ausgearbeitetes Beispiel zeigen |
| Erklärung erzeugen | Den Studierenden zuerst fragen, was seiner Meinung nach passiert |
| Meinen Aufsatz umschreiben | Einen Bereich benennen, der Klärung braucht |
| Gib mir noch einen Hinweis | Den Studierenden bitten, den vorherigen Hinweis anzuwenden |
| Herzlichen Glückwunsch! | Erklären, welcher Teil des Denkens wirksam war |
| Weiter zur nächsten Lektion | Später eine Gelegenheit einplanen, das Konzept abzurufen und anzuwenden |
| Einen Kompetenzwert anzeigen | Zeigen, was der Studierende selbstständig und mit Unterstützung kann |

Das sind Designhypothesen, die es zu prüfen lohnt. Manche Studierende brauchen explizitere Anleitung, und jede Interaktion zu einer endlosen Reihe [[socratic-method|sokratischer Fragen]] zu machen, kann frustrierend und unwirksam sein.

### Entwickeln Sie KI-Werkzeuge für die Menschen, die Studierende beim Lernen unterstützen

Eines der interessanteren Beispiele ist [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Statt menschliche Tutorinnen und Tutoren durch KI zu ersetzen, entwickelten Forschende ein KI-Werkzeug, das menschlichen Tutorinnen und Tutoren während der Sitzungen Vorschläge machte.

In einem randomisierten Experiment zeigten Studierende, deren Tutorinnen und Tutoren Zugang zum Werkzeug hatten, **eine um 4 Prozentpunkte höhere Wahrscheinlichkeit, das Thema auf einem Exit Ticket zu beherrschen**. Bei Studierenden, die mit schlechter bewerteten Tutorinnen und Tutoren arbeiteten, betrug der Unterschied 9 Prozentpunkte.

Das legt einige interessante Alternativen zur Entwicklung eines weiteren allgemeinen Studierenden-Chatbots nahe.

Was wäre zum Beispiel, wenn KI einer Lehrkraft oder einem Tutor dabei helfen würde, eines der Folgenden zu tun?

- Die zugrunde liegende Fehlvorstellung eines Studierenden identifizieren.
- Eine nützliche Anschlussfrage finden.
- Erkennen, dass mehrere Studierende dieselbe Schwierigkeit haben.
- Eine andere Darstellung eines schwierigen Konzepts entwickeln.
- Bemerken, welche Studierenden keine Gelegenheit zur Beteiligung bekommen.

### Überdenken Sie, was Personalisierung bedeutet

Jedem Studierenden eine etwas andere Erklärung desselben Stoffs zu geben, ist eine verhältnismäßig begrenzte Form der [[personalized-learning|Personalisierung]].

Angenommen, zwei Studierende beantworten dieselbe Mathefrage falsch.

Der eine versteht Brüche nicht. Die andere versteht Brüche einwandfrei, hat aber die Formulierung der Frage missverstanden.

Sie brauchen wahrscheinlich unterschiedliche didaktische Interventionen.

Ein wirklich nützliches [[adaptive-learning|adaptives System]] sollte helfen, diese Unterschiede zu identifizieren, Unsicherheit über seine Diagnose einzuräumen und Studierenden wie Lehrenden Gelegenheit geben, seine Annahmen zu korrigieren.

### Was sollten Sie messen?

Zusätzlich zu [[usability-research|Usability]], Engagement, Abschluss und Zufriedenheit sollten Sie erwägen, Folgendes zu messen.

- Leistung in unabhängig entwickelten Assessments.
- Behaltensleistung mehrere Wochen oder Monate später.
- [[transfer-of-learning|Transfer auf ungewohnte Probleme und Situationen]].
- Veränderungen im Umfang der Unterstützung, die Studierende benötigen.
- Die Fähigkeit der Studierenden, eigene Fehler zu erkennen.
- Unterschiede in den Ergebnissen zwischen Studierenden mit unterschiedlichem Vorwissen, unterschiedlicher Sprachkompetenz und unterschiedlichem [[accessibility|Barrierefreiheitsbedarf]].
- Zusätzliche Arbeit, die das System Lehrenden verursacht.
- Was passiert, wenn das System falsche oder unangemessene Hinweise gibt.

Und geben Sie Lehrenden und Studierenden echte Kontrolle darüber, wie das System funktioniert und was mit ihren Daten geschieht.

**Siehe auch**

- [[designing-educational-ai-software|Was sind Best Practices und Tipps für das Design wirksamer Bildungs-KI-Software?]]
- [[developing-ai-tutor|Was sind Best Practices für die Entwicklung eines wirksamen KI-Tutors?]]
- [[what-personalized-learning-means|Was bedeutet personalisiertes Lernen eigentlich, und wann hilft es?]]
- [[checking-whether-educational-ai-works|Woran erkennen wir, dass eine Bildungs-KI richtig funktioniert und nicht nur gut punktet?]]
- [[pedagogical-safety|Pädagogische und psychologische Sicherheit]]

## Für Bildungsadministration und Bildungspolitik

**Die Kurzfassung.** Bevor Sie einen erheblichen Betrag für KI ausgeben, identifizieren Sie das pädagogische Problem, das Sie lösen wollen, und wie Sie feststellen werden, ob Sie es gelöst haben. Schließen Sie die Möglichkeit ein, dass etwas anderes als KI die bessere Investition wäre.

### Angenommen, Sie hätten zusätzlich 100.000 \$ für die Verbesserung des Studienerfolgs zur Verfügung.

Worin würden Sie investieren?

- Einen campusweiten KI-Assistenten.
- Zusätzliche menschliche Tutorinnen und Tutoren.
- Einen KI-Assistenten für bestehende Tutorinnen und Tutoren.
- Einen KI-Detektionsdienst.
- Freistellung für Lehrende, um stark nachgefragte Kurse neu zu gestalten.
- Zusätzliche Studienberatung.
- Ein Fortbildungsprogramm für Lehrende.
- Nothilfe in finanziellen Notlagen für Studierende.

Welche Informationen bräuchten Sie, um diese Entscheidung zu treffen?

Überlegen Sie nun, wie Ihre Einrichtung derzeit über den Kauf von KI-Produkten entscheidet.

Werden die Alternativen miteinander verglichen?

### „Wir brauchen eine KI-Strategie.“

Wahrscheinlich ja.

Sie könnten außerdem überlegen, ob Ihre bestehenden Strategien zur Verbesserung von Lernen, Studienerfolg, Barrierefreiheit, Berufsvorbereitung und Wirksamkeit der Lehre die Chancen und Probleme im Zusammenhang mit KI angemessen adressieren.

Wenn Studierende zum Beispiel vorhandene Tutoringangebote nicht nutzen, kann ein rund um die Uhr verfügbarer KI-Tutor bei Terminproblemen helfen.

Für Studierende, die nicht erkennen, dass sie Schwierigkeiten haben, die sich beim Bitten um Hilfe unwohl fühlen oder die nicht wissen, wie sie eine brauchbare Frage formulieren, wird er deutlich weniger tun.

Zugang zu einer Bildungsressource zu bieten und Studierende dazu zu bringen, von dieser Ressource zu profitieren, sind zwei verschiedene Probleme.

Siehe [[help-seeking|Hilfesuche]] und [[student-support-and-success|Unterstützung und Erfolg von Studierenden]].

### Überdenken Sie, wie Sie KI-Richtlinien entwickeln

Hier ist eine verhältnismäßig einfache Möglichkeit, die [[educational-policy-ai|KI-Richtlinie]] Ihrer Einrichtung zu bewerten.

Geben Sie einer Gruppe von Studierenden, Lehrenden, Beratenden und Führungskräften dieselben Szenarien.

Stellen Sie sich zum Beispiel vor, ein Studierender tut jeweils Folgendes.

- Nutzt KI, um Aufgabenstellungen zu übersetzen.
- Nutzt KI, um eine Gliederung für eine Arbeit zu erzeugen.
- Nutzt KI, um grammatische Fehler zu finden.
- Nutzt KI, um mehrere Absätze umzuschreiben.
- Nutzt KI, um zu erklären, warum sein Computerprogramm nicht funktioniert.
- Nutzt KI, um aus seinen Notizen Übungsfragen zu erzeugen.
- Nutzt ein Barrierefreiheitswerkzeug, das [[generative-ai|generative KI]] enthält.

Bitten Sie die Teilnehmenden anzugeben, ob jede Aktivität erlaubt, verboten, offenlegungspflichtig ist oder von der jeweiligen Aufgabe abhängt.

Vergleichen Sie dann ihre Antworten.

Wenn sich die Personen, die für die Entwicklung und Durchsetzung der Richtlinie verantwortlich sind, nicht darüber einigen können, wie sie auf übliche Situationen anzuwenden ist, sollten Sie überdenken, wie vernünftig es ist, von Studierenden zu erwarten, dass sie sie verstehen.

### Seien Sie besonders vorsichtig bei automatisierten Entscheidungen über Studierende

KI-Werkzeuge können potenziell bei Bewertung, Studienberatung, der Identifikation von Studierenden mit Schwierigkeiten und der Zuteilung von Unterstützungsangeboten helfen.

Sie können bestimmte Gruppen von Studierenden auch systematisch benachteiligen.

In einer [[ai-scoring-language-bias-physics|Studie mit 116 schriftlichen Erklärungen physikalischer Konzepte]] bewerteten Forschende 11 verschiedene Ansätze der [[automated-assessment|automatisierten Bewertung]]. Alle neigten dazu, das konzeptuelle Verständnis in Erklärungen mit geringerer sprachlicher Qualität zu unterschätzen.

Interessanterweise wurden ähnliche Probleme auch bei menschlichen Bewertenden festgestellt.

Ein Gesamtwert für Genauigkeit oder Übereinstimmung kann sehr folgenreiche Unterschiede dabei verdecken, wer eine ungenaue Bewertung erhält.

Für jede folgenreiche Verwendung von KI hätte ich gern Antworten auf ein paar Fragen.

- Wer ist für die Überprüfung von Entscheidungen verantwortlich?
- Wie kann ein Studierender eine Entscheidung anfechten oder Einspruch einlegen?
- Wie oft macht das System Fehler, und bei wem?
- Welche Informationen werden gesammelt und aufbewahrt?
- Was passiert, wenn Studierende das System nicht nutzen können oder nicht nutzen wollen?
- Was passiert, wenn der Anbieter seine Bedingungen, Modelle oder Preise ändert?

### Ein paar Fragen, die Sie KI-Anbietern stellen sollten

1. Was haben Studierende durch die Nutzung Ihres Produkts tatsächlich gelernt?
2. Wie wurde dieses Lernen gemessen?
3. Was tat die Vergleichsgruppe der Studierenden?
4. Wie gut schnitten Studierende ab, wenn sie Ihr Produkt nicht nutzten?
5. Wie viel erinnerten sie mehrere Wochen oder Monate später?
6. Welche Studierenden profitierten am wenigsten?
7. Hat jemand unabhängig von Ihrem Unternehmen die Befunde repliziert?
8. Welchen zusätzlichen Zeitaufwand, welche Schulung, Unterstützung und Infrastruktur brauchen wir?
9. Würden wir mit etwas deutlich Günstigerem ähnliche Ergebnisse erzielen?
10. Welche Belege würden Sie davon überzeugen, dass Ihr Produkt für unsere Einrichtung nicht geeignet ist?

Die letzte Frage könnte besonders interessant sein.

### Etwas, in das sich unabhängig von den gekauften KI-Werkzeugen investieren lässt

Geben Sie Lehrenden die Zeit, die Unterstützung und die Gelegenheiten, mit Kolleginnen und Kollegen und Lehr- und Curriculumsentwicklerinnen und -entwicklern ihre Kurse und Assessments zu verbessern.

Eine Investition in die Fähigkeit von Lehrenden, wirksame Lernerfahrungen zu gestalten, Evidenz zu bewerten und professionelles Urteilsvermögen auszuüben, kann Studierenden noch lange zugutekommen, nachdem Ihr aktuelles KI-Abonnement ausgelaufen ist.

**Siehe auch**

- [[institutional-ai-policy|Wie schreiben und implementieren wir eine institutionelle KI-Richtlinie?]]
- [[adopting-ai-options-and-issues|Welche Optionen und Probleme sind bei der Einführung von KI-Werkzeugen zu bedenken?]]
- [[governance|KI-Governance]]
- [[equity-in-ai-education|Gerechtigkeit]]
- [[should-we-use-ai-detectors|Sollten wir KI-Detektoren nutzen?]]

## Für Bildungsforschende

**Die Kurzfassung.** Wir könnten deutlich mehr Forschung dazu gebrauchen, wie Menschen lernen, Expertise entwickeln, ihr Verhalten ändern und in Umgebungen mit KI miteinander interagieren. Es gibt bereits ziemlich viele Studien, die zeigen, dass KI etwas erzeugen kann.

### Was dürfte jemand aus Ihrer Studie berechtigterweise schließen?

Angenommen, Sie stellen fest, dass Studierende mit KI all das getan haben.

- Eine Aufgabe schneller erledigt.
- Qualitativ bessere Arbeiten erstellt.
- Größere Zufriedenheit berichtet.
- Berichtet, mehr gelernt zu haben.
- Höhere Kursnoten erhalten.

Wären Sie berechtigt zu schließen, dass KI das Lernen der Studierenden verbessert hat?

Möglicherweise. Sie könnten aber alle fünf dieser Ergebnisse auch in einer Situation erzielen, in der Studierende weniger gelernt haben.

Das ist eines der folgenreicheren methodischen Probleme in der [[research-methods-aied|Forschung zu KI in der Bildung]].

### Überdenken Sie die abhängige Variable

Bedenken Sie die folgenden Unterscheidungen.

| Wenn Sie sich interessieren für … | Seien Sie vorsichtig damit, sich ausschließlich zu verlassen auf … | Erwägen Sie außerdem zu messen … |
| --- | --- | --- |
| Lernen | Qualität KI-gestützter Arbeit | Selbstständige Performanz und verzögerte Behaltensleistung |
| [[critical-thinking|Kritisches Denken]] | Eine Selbstauskunftsskala zum kritischen Denken | Bewertung ungewohnter Behauptungen und Belege |
| KI-Kompetenz | Zuversicht in der KI-Nutzung | Erkennen und Korrigieren plausibler KI-Fehler |
| Metakognition | Wahrgenommene Verbesserung | Genauigkeit der Vorhersagen über die eigene Leistung |
| Engagement | Klicks, Nachrichten und Zeit auf die Aufgabe | Erklärungen, Überarbeitungen, Fragen und Begründungen |
| [[ai-feedback-quality|Wirksamkeit von Rückmeldung]] | Qualität der generierten Rückmeldung | Wie Lernende Rückmeldung nutzen und danach abschneiden |
| [[creativity|Kreativität]] | Qualität eines generierten Produkts | Selbstständige Ideenfindung und Vielfalt späterer Lösungen |
| Fakultätsentwicklung | Teilnahme und Zufriedenheit | Veränderungen in [[pedagogy|Lehrpraktiken]] und im [[student-experience|Erleben der Studierenden]] |
| Gerechtigkeit | Durchschnittliche Leistung | Unterschiede bei Nutzen, Fehlern und Zugang zwischen Gruppen |

Siehe [[self-report-measures|Selbstauskunftsmaße]] und [[assessment-validity|Assessmentvalidität]].

### „Verbessert KI das Lernen?“

Verbessern Bücher das Lernen?

Verbessert die Zusammenarbeit mit einem anderen Menschen das Lernen?

Verbessert die Nutzung des Internets das Lernen?

Das sind alles potenziell untersuchbare Fragen, auch wenn Sie Schwierigkeiten haben könnten, herauszufinden, was Sie mit den Antworten anfangen sollen.

Ein KI-System kann als Lehrbuch, Lösungsschlüssel, Tutor, simulierter Patient, Redakteur, Mitarbeiter, Taschenrechner, Suchmaschine, Coach oder als jemand fungieren, der Ihre Hausaufgaben für Sie erledigt.

Manchmal innerhalb desselben Gesprächs.

Wir brauchen deutlich mehr Klarheit darüber, was Menschen mit KI tun, was sie sonst getan hätten und was sich dadurch ändert.

### Achten Sie stärker auf die Vergleichsbedingung

Angenommen, ein KI-Tutor bietet Studierenden individualisierte Übung, sofortige Rückmeldung, ausgearbeitete Beispiele, Hinweise und Gelegenheiten, ihre Fehler zu korrigieren.

Studierende in der Vergleichsgruppe hören einen Vortrag.

Wenn die KI-Gruppe besser abschneidet: Wie viel des Unterschieds ist der KI zuzuschreiben?

Was würde passieren, wenn Sie der Vergleichsgruppe dieselben Übungsgelegenheiten, Rückmeldungen, Beispiele und Hinweise mit herkömmlichen Lehrmaterialien geben würden?

Das ist eine Variante einer jahrzehntealten Debatte in der Forschung zu Bildungstechnologie über den relativen Beitrag von Lehrmedien und Lehrmethoden.

KI verkompliziert diese Debatte erheblich, da sie selbst dynamisch an der Lehrmethode teilnehmen und sie verändern kann.

### Ziehen Sie andere theoretische Perspektiven in Betracht

Viel von der Diskussion über KI enthält die implizite Annahme, Wissen sei etwas, das von einem informationsverarbeitenden System auf ein anderes übertragen werden kann.

Wenn Lernen vor allem darin bestünde, genaue, angemessen formatierte Informationen zu erhalten, wäre das pädagogische Problem deutlich einfacher, als es ist.

Mehrere andere Perspektiven legen andere Forschungsfragen nahe.

| Theoretische Perspektive | Beispielhafte Forschungsfrage |
| --- | --- |
| [[constructivist|Konstruktivismus]] | Wie beeinflusst KI-Unterstützung den Aufbau und die Überarbeitung eigener Erklärungen durch Lernende? |
| [[sociocultural-learning|Soziokulturelles Lernen]] | Wie verändert KI Teilnahme, Lehre, Dialog und Beziehungen innerhalb einer Lerngemeinschaft? |
| [[distributed-cognition|Verteilte Kognition]] | Welche Fähigkeiten entstehen aus der gemeinsamen Aktivität von Menschen, KI-Systemen und anderen Ressourcen? |
| [[embodied-learning|Verkörpertes Lernen]] | Was passiert, wenn körperliche Manipulation, Wahrnehmung, Experimentieren und Handeln durch sprachbasierte Erklärungen ersetzt werden? |
| [[situated-learning|Situiertes Lernen]] | Können Lernende das in KI-gestützten Aktivitäten Gelernte in den Situationen anwenden, in denen das Wissen tatsächlich gebraucht wird? |
| [[self-determination-theory|Selbstbestimmungstheorie]] | Unter welchen Bedingungen unterstützt oder untergräbt KI [[self-determination-theory|Autonomie, Kompetenz und Beziehungen]]? |
| [[activity-theory-aied|Aktivitätstheorie]] | Wie verändert die Einführung von KI Ziele, Rollen, Regeln und Arbeitsteilung innerhalb einer Bildungsaktivität? |

Stellen Sie sich zum Beispiel vor, Sie wollten jemandem das Fahrradfahren ausschließlich durch ein Gespräch mit einem äußerst kenntnisreichen KI-Tutor beibringen.

Überlegen Sie nun, wie viel von unserem Verständnis abstrakterer Konzepte (Kraft, Gleichgewicht, Beschleunigung, Grenzwerte, Änderungsraten usw.) ebenfalls Erfahrungen des Handelns in und mit der Welt umfassen könnte.

Wie könnte ein KI-Tutor aussehen, der aus einer verkörperten oder enaktivistischen Perspektive gestaltet ist?

Vielleicht würde er deutlich weniger Zeit mit dem Erzeugen von Erklärungen verbringen und deutlich mehr damit, Studierende dazu zu bringen, Objekte zu manipulieren, Vorhersagen zu treffen, Phänomene zu beobachten, Ideen zu testen und ihre Deutungen zu überdenken.

Das sind theoretische und gestalterische Möglichkeiten, deren Untersuchung ich besonders gern sehen würde.

### Ein paar Forschungsfragen, denen ich mehr Aufmerksamkeit wünsche

- Was passiert, wenn Studierende während eines gesamten Studiengangs Zugang zu KI haben?
- Wie unterscheiden sich Studierende, die Expertise zunächst ohne KI entwickeln, von denen, die sie mit umfangreicher KI-Unterstützung entwickeln?
- Welche Art von Wissen und Erfahrung ist nötig, um KI-generierte Fehler zu erkennen?
- Wann setzt [[cognitive-offloading|kognitive Auslagerung]] Ressourcen für anspruchsvolleres Denken frei, und wann behindert sie die Entwicklung von Expertise?
- Wie beeinflusst KI die Bereitschaft von Studierenden, durchzuhalten, Hilfe zu suchen, Unsicherheit zu ertragen und ihre Überzeugungen zu überdenken?
- Wie wirkt sich umfangreiche Interaktion mit KI auf die Interaktion von Studierenden mit Lehrenden und anderen Studierenden aus?
- Kann KI Lehrenden helfen, wirksamere Lehrpersonen zu werden, auch wenn die KI nicht mehr verfügbar ist?
- Welche verhältnismäßig günstigen, nicht KI-basierten Interventionen erzielen vergleichbare oder bessere pädagogische Ergebnisse?
- Wie können wir pädagogische KI gestalten, die Menschen hilft, schrittweise weniger abhängig von ihrer Unterstützung zu werden?
- Welche pädagogischen Fähigkeiten werden durch anhaltende [[human-ai-collaboration|Mensch-KI-Zusammenarbeit]] möglich, die keiner der beiden allein erreichen könnte?

Die letzte Frage ist besonders wichtig. Die selbstständige Performanz zu messen ist wesentlich, wenn wir an der Entwicklung selbstständiger Fähigkeiten interessiert sind. Sie erfasst aber nicht alles, was Studierende berechtigterweise über die Arbeit mit anderen Menschen und Technologien lernen sollen.

Wir brauchen gute Maße für beides.

**Siehe auch**

- [[limitations-in-aied-research|Grenzen der AIED-Forschung]]
- [[research-gaps-aied|Was sind bemerkenswerte Lücken in der Forschungsliteratur zu KI in der Bildung?]]
- [[evaluating-ai-interventions-methods|Welche Maße und Forschungsmethoden kann eine Lehrkraft nutzen, um KI-bezogene Interventionen zu evaluieren?]]
- [[reporting-interpreting-aied-research|Was sind Best Practices für das Berichten und Deuten von Forschung zu KI in der Bildung?]]
- [[theories-and-frameworks|Theorien und Rahmenwerke]]

## Ein paar Dinge, die Sie über die Forschung zu KI in der Bildung im Kopf behalten sollten

Tausende Forschungsartikel zu einem Thema zu haben, bedeutet nicht zwangsläufig, dass wir ebenso viele unabhängige, gleich verlässliche Belege für eine bestimmte Schlussfolgerung haben.

Einige dieser Artikel sind Experimente, einige sind Befragungen, einige sind Literaturübersichten, einige beschreiben die Entwicklung neuer Technologien, einige sind theoretische Arbeiten, und einige sind Preprints, die noch kein Peer-Review durchlaufen haben.

Außerdem stammt ein erheblicher Teil der [[history-of-aied|Forschung zu KI in der Bildung aus der Zeit vor der Veröffentlichung von ChatGPT]].

Es gibt mehrere Gründe, einzelne Befunde vorsichtig zu interpretieren.

- Viele Studien umfassen verhältnismäßig kleine Zahlen von Teilnehmenden in bestimmten Kursen oder Einrichtungen.
- Viele messen verhältnismäßig kurzfristige Ergebnisse.
- Einige stützen sich stark auf die Wahrnehmung der Teilnehmenden von ihrem eigenen Lernen.
- Einige vergleichen erheblich unterschiedliche didaktische Ansätze.
- KI-Werkzeuge können sich zwischen dem Zeitpunkt einer Studie und dem Zeitpunkt ihrer Veröffentlichung erheblich verändern.
- Die Studierenden, die eine bestimmte Technologie nutzen wollen, unterscheiden sich möglicherweise schon vorher von denen, die es nicht tun.
- Eine durchschnittliche Verbesserung kann erhebliche Unterschiede dabei verdecken, wer profitiert und wer Schwierigkeiten hat.

Weitere Informationen finden Sie unter [[limitations-in-aied-research|Grenzen der AIED-Forschung]].

Besonders vorsichtig wäre ich damit, aus einer Schlagzeile zu verallgemeinern, KI verbessere oder verschlechtere das Lernen um einen bestimmten Prozentsatz.

Wir müssen aber auch nicht weitere zehn Jahre warten, um fundierte pädagogische Entscheidungen zu treffen.

Wir haben bereits Jahrzehnte der Forschung zu Lernen, Gedächtnis, Motivation, Rückmeldung, Übung, didaktischem Design, Mensch-Computer-Interaktion und der Entwicklung von Expertise, die zu diesen Entscheidungen beitragen kann.

KI gibt uns einige interessante neue Möglichkeiten, diese Forschung anzuwenden, zu untersuchen und gelegentlich zu überdenken.

## Ein letzter Gedanke

Stellen Sie sich vor, Sie könnten alle Produkte der Bildung einer anderen Person erwerben.

Sie könnten alle ihre erledigten Aufgaben, ihre Notizen, ihre Forschungsarbeiten, ihre Computerprogramme, ihre [[technical-and-professional-writing|Laborberichte]], ihre richtigen Antworten auf Prüfungsfragen usw. haben.

Hätten Sie dann ihre Bildung?

Offensichtlich fehlen einige ziemlich wichtige Dinge.

Stellen Sie sich nun vor, Sie hätten Zugang zu jemandem, der Ihnen zusätzliche Erklärungen geben könnte, wann immer Sie sie brauchen, Ihnen helfen könnte, Dinge zu üben, mit denen Sie ringen, Ihre Annahmen infrage stellen, Ihnen andere Perspektiven eröffnen, Situationen simulieren könnte, die Ihnen im Beruf begegnen, und Ihnen Rückmeldung geben könnte, wann immer Sie etwas Neues versuchen.

Was könnten Sie lernen, das Sie vorher nicht konnten?

KI macht beide Szenarien potenziell deutlich mehr Menschen zugänglich.

**Welche dieser Erfahrungen gestalten unsere Bildungssysteme so, dass sie gefördert, belohnt und ermöglicht werden?**

## Wie es weitergeht

Wenn Sie einige der Forschung hinter diesen Empfehlungen erkunden möchten, könnten Sie mit Folgendem beginnen.

- [[top-10-findings-ai-education-instructors|Was sind die 10 wichtigsten Befunde aus der Forschung zu KI in der Bildung, die Lehrkräfte kennen sollten?]]
- [[addressing-common-misconceptions-ai-education|Wie können wir verbreitete Fehlvorstellungen über KI in der Bildung ausräumen?]]
- [[does-ai-help-students-learn|Hilft KI-Nutzung meinen Studierenden tatsächlich beim Lernen?]]
- [[what-not-to-do-ai-education|Was sollten Pädagoginnen und Pädagogen im Umgang mit KI vermeiden?]]
- [[making-ai-better-at-supporting-learning|Wie können wir KI darin besser machen, Lernen in unserem eigenen Fach zu unterstützen?]]
- [[interpreting-and-applying-aied-research|AIED-Forschung interpretieren und anwenden]]
