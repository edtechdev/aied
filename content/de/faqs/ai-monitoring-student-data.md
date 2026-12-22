---
title: "Was sollten Lehrkräfte über KI-Überwachung und die Erfassung von Studierendendaten wissen?"
created: "2026-12-17T15:49:21-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
translation_of: faqs/ai-monitoring-student-data
source_updated: "2026-12-17T09:45:30-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

Angenommen, Ihre Fachbereichsleitung fragt Sie, wie viele Studierende in diesem Semester in Ihre Sprechstunde gekommen sind.

Sie müssten wahrscheinlich schätzen.

Was, wenn man Sie bäte, eine Liste der Studierenden und der Fragen vorzulegen, die jede einzelne gestellt hat?

Oder eine Aufzeichnung jedes Gesprächs? Eine Schätzung, wie ängstlich oder verwirrt jede Studierende wirkte? Eine Vorhersage, wie wahrscheinlich es ist, dass sie Ihren Kurs nicht besteht?

Übrigens: Wenn Sie Ihren Studierenden vorher gesagt hätten, dass Sie all diese Informationen weitergeben, wie viele wären dann zu Ihnen gekommen?

Angenommen, Sie fügen Ihrem Online-Kurs einen [[intelligent-tutoring|KI-Tutor]] hinzu. Welche der genannten Informationen sähen Sie gern auf Ihrem Dashboard für Lehrkräfte?

**Welche dieser Dinge werden aufgezeichnet, selbst wenn Sie das Dashboard nie öffnen?**

## Wenn Sie nur eine Minute haben

**Entscheiden Sie, was Sie für eine studierende Person anders tun würden, wenn Sie die Information hätten. Prüfen Sie dann, wie wenig Information Sie dafür brauchen.**

Wenn 20 Studierende Ihren KI-Tutor fragen, was Sie mit „kritisch bewerten“ meinen, möchten Sie vielleicht ein Beispiel geben. Brauchen Sie dafür ihre Namen? Ihre gesamten Gespräche? Ein Maß für die Frustration jeder einzelnen Person?

Wenn eine Studierende möchte, dass Sie sich einen bestimmten Austausch ansehen, geben Sie ihr eine Möglichkeit, ihn Ihnen zu schicken.

Ich würde automatische Aufmerksamkeits- und Emotionsbewertungen ausgeschaltet lassen. Nutzen Sie die Bitten um Hilfe einer studierenden Person nicht als Beweis gegen sie, wenn Sie benoten, beraten oder Zulassungsentscheidungen treffen.

**Werden Studierende sich weiterhin wohl fühlen, um Hilfe zu bitten, Fehler zu machen und Ideen auszuprobieren, sobald sie wissen, wer zusieht?** Das ist eine pädagogische Frage ebenso wie eine Frage des [[privacy|Datenschutzes]].

## Was genau überwachen wir?

[[learning-analytics|Learning Analytics]] betreiben wir schon lange vor ChatGPT. Sie können Informationen über Studierende nutzen, um einen Kurs zu verbessern, ganz ohne KI. Und Sie können [[ai-education|KI in Ihrer Lehre]] einsetzen, ohne ihr Informationen über einzelne Studierende zu geben.

Angenommen, Ihr [[edtech-platform|Lernmanagementsystem]] meldet, dass eine Studierende Kapitel 4 nicht geöffnet hat.

- **Was wurde aufgezeichnet?** Es gibt keinen Eintrag darüber, dass die Studierende den Link zu Kapitel 4 in Ihrem Kurs geöffnet hat.
- **Was haben wir daraus geschlossen?** Die Studierende hat den Lesestoff nicht bearbeitet.
- **Was haben wir dagegen unternommen?** Wir haben Punkte für die Mitarbeit abgezogen.

Was, wenn die Studierende in der ersten Woche das gesamte Lehrbuch heruntergeladen hat?

Die Software könnte ein völlig korrektes Protokoll geführt haben. Den Fehler haben wir gemacht. KI kann auch die letzten beiden Schritte automatisieren.

Und angenommen, die Studierende hätte den Lesestoff *nicht* bearbeitet. Würden Sie anders reagieren, wenn Sie herausfänden, dass der Link zu Kapitel 4 bei allen, die ein Smartphone benutzen, defekt war?

## Welche Arten von Studierendendaten werden manchmal gesammelt?

Was ein bestimmtes Werkzeug **beobachtet, ableitet, speichert und weitergibt**, können vier verschiedene Dinge sein. Diese Beispiele stammen aus unterschiedlichen Produkten und Forschungsprojekten. Prüfen Sie, welche Funktionen Ihre Institution tatsächlich nutzt.

| Daten | Was könnte gesammelt oder abgeleitet werden? | Was könnte schiefgehen, und was könnten Sie anders machen? |
| --- | --- | --- |
| Kursaktivität | Anmeldungen, Klicks, Zeit auf einer Seite, Videopausen, Anwesenheit und Diskussionsbeiträge. | Eine offen gelassene Seite kann wie stundenlanges Lernen aussehen. Bitten Sie Studierende, eine Idee aus dem Lesestoff anzuwenden. |
| Studienleistungen und Übungen | Antworten, falsche Versuche, Bitten um Hinweise, Entwürfe, Überarbeitungen, Code und Feedback. | Jeden Fehler gegen Studierende zu zählen, gibt ihnen einen ziemlich guten Anreiz, woanders zu üben. Sagen Sie ihnen, welche Versuche zählen, und halten Sie Übung und Benotung getrennt. |
| Gespräche und Dateien | Prompts, Antworten, Chat-Titel, Audiodateien, Transkripte, hochgeladene Arbeiten, Fotos und Dokumente. | Eine Studierende könnte eine Behinderung, ein Familienproblem oder die persönlichen Daten einer anderen Person erwähnen. Lassen Sie die studierende Person einen ausgewählten Austausch selbst teilen. Prüfen Sie, wer auf den Rest zugreifen kann. |
| Schreiben und Computeraktivität | Tipprhythmus, Pausen, eingefügter Text, Bearbeitungen, Wechsel zwischen Fenstern und Bildschirmaufnahmen. | Eine Studierende könnte offline formulieren, Diktierfunktionen nutzen oder zu einem zugelassenen Nachschlagewerk wechseln. Fragen Sie nach der Arbeit, bevor Sie Schlüsse über die Urheberschaft ziehen. |
| Konto-, Geräte- und Standortinformationen | E-Mail-Adressen, IP-Adressen, Gerätekennungen, Cookies, Anmeldezeiten und manchmal Standort- oder Campus-WLAN-Daten. | Daten, die zur Fehlerbehebung bei einer Verbindung erhoben wurden, lassen sich kombinieren, um die Bewegungen einer Person nachzuvollziehen. Beschränken Sie den Zugriff und schließen Sie sachfremde Nutzungen aus. |
| Prüfungsumgebung | Aufzeichnungen von Webcam und Mikrofon, Raumscans, Stimmen im Hintergrund und andere Personen, die zufällig zu Hause sind. | Eine Mitbewohnerin hat sich nie in Ihren Kurs eingeschrieben. Erwägen Sie eine beaufsichtigte Option auf dem Campus oder eine andere Art, die Kompetenz nachzuweisen. |
| Identitäts- und biometrische Daten | Ausweisfotos, Gesichtsabgleich oder eine numerische Darstellung eines Gesichts oder einer Stimme, mit der jemand erkannt wird. | Ein fehlgeschlagener Abgleich könnte eine Studierende von einer Prüfung aussperren. Bieten Sie einen anderen Weg zur raschen Identitätsprüfung. Fragen Sie, ob das System einen wiederverwendbaren biometrischen Datensatz speichert. |
| Aufmerksamkeit und Emotion | Blickrichtung, Kopfbewegungen, Gesichtsausdruck, Stimme oder Wortwahl, mit denen Langeweile, Angst, Aufmerksamkeit oder Verwirrung geschätzt werden. | Nach unten zu schauen, um eine Aufgabe auf Papier zu rechnen, kann wie Unaufmerksamkeit wirken. Bitten Sie Studierende, Ihnen zu zeigen, wie sie an die Aufgabe herangegangen sind. |
| Physiologische Signale | Herzfrequenz, Hautleitfähigkeit oder in manchen Forschungsumgebungen elektrische Gehirnaktivität, aufgezeichnet mit [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Eine Veränderung der Erregung hat viele mögliche Erklärungen. Fragen Sie, welche pädagogische Entscheidung es überhaupt rechtfertigt, ein Körpersignal zu erheben. |
| Kombinierte Datensätze und Vorhersagen | Noten, Einschreibungsverlauf, Beratungsnotizen und Daten zur Studienfinanzierung, kombiniert mit Aktivitätsdaten, um einen Abbruch vorherzusagen oder einen Kurs zu empfehlen. | Eine Schätzung kann eine Studierende in einen anderen Kurs begleiten oder die Empfehlung einer Beraterin beeinflussen. Zeigen Sie die Belege, lassen Sie Studierende sie korrigieren und legen Sie fest, wann die Vorhersage verfällt. |

Und was ist mit ethnischer Herkunft, Alter, Behinderung oder Erstsprache? Sie könnten einen guten Grund haben zu prüfen, ob ein System eine Gruppe von Studierenden häufiger markiert als eine andere. Geben Sie den Personen, die diese Analyse durchführen dürfen, nur die Informationen, die sie brauchen. Das bedeutet nicht, dass die Tutor-Software den Behindertenstatus einer studierenden Person kennen muss, um einen Hinweis zu geben.

Eine leicht übersehene Quelle für Studierendendaten sind **Sie selbst**. Haben Sie schon einmal die E-Mail, einen Diskussionsbeitrag oder eine Hausarbeit einer studierenden Person in ein KI-Werkzeug eingefügt, um bei der Antwort zu helfen?

Selbst wenn Sie den Namen entfernen: Wie anonym ist eine E-Mail von der einzigen Studierenden in Ihrer klinischen Dienstagsabendgruppe, die letzte Woche die Rotation verpasst hat? Sie könnten um Hilfe bitten, die Nachholregelung anhand eines fiktiven Beispiels zu erklären.

## Wie könnte ich Learning Analytics nutzen, um meine Lehre zu verbessern?

Angenommen, Sie fragen Ihre Klasse, was ein Lehrbuch für \$100 kostet, wenn der Preis erst um 20 % steigt und dann um 20 % sinkt.

Ziemlich viele antworten \$100.

Mich würde interessieren, warum. Hier ist ein Prompt, den Sie einem KI-Assistenten geben könnten, ohne ihm das Notenbuch zu geben.

> Meine Studierenden denken, dass eine Erhöhung um 20 % und eine anschließende Senkung um 20 % den Preis unverändert lassen. Schlagen Sie zwei mögliche Erklärungen für ihre Antwort vor und eine Frage, mit der ich sie voneinander unterscheiden kann.

Zum Beispiel: Denken Studierende, dass sich die beiden Prozentsätze einfach aufheben, oder fällt es ihnen schwer, den zweiten Prozentsatz zu berechnen?

Fragen Sie etwa: „Was sind 20 % von \$120?“

Lassen Sie Studierende nun erklären, warum der Preis um \$20 gestiegen und um \$24 gesunken ist, sodass ein Lehrbuch für \$96 übrig bleibt. Versuchen Sie eine Woche später eine ähnliche Frage mit einer Gehaltserhöhung und einer Gehaltskürzung.

Damit haben Sie Informationen über Ihre Studierenden genutzt, um die Wirksamkeit *Ihrer Lehre* zu beurteilen.

In [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|einer Studie zum Mathematik-Tutorsystem ASSISTments]] ermutigten die Forschenden zufällig ausgewählte Lehrkräfte, einen Aufgabenbericht anzusehen. Sie fanden Hinweise darauf, dass das Ansehen des Berichts mehr Studierenden half, die nächste Aufgabe abzuschließen. Beim Lernmaß der Studie fanden sie keine verlässliche Verbesserung.

Wenn Sie tatsächlich eine einzelne studierende Person erreichen müssen, welche Nachricht würden Sie lieber erhalten?

> Unser Frühwarnsystem hat Sie als desinteressierte studierende Person mit hohem Scheiterrisiko eingestuft.

> Ich sehe Ihre erste Aufgabe nicht im Notenbuch. Wenn Sie sie eingereicht haben, sagen Sie mir bitte Bescheid, damit ich prüfen kann, was passiert ist. Wenn Ihnen der Einstieg schwerfällt, würde es helfen, die erste Frage gemeinsam durchzugehen?

Übrigens: Brauchten Sie KI, um die zweite Nachricht zu senden?

## Was, wenn das Frühwarnsystem zu 90 % genau ist?

Angenommen, wir haben ein System anhand der Daten des letzten Semesters bewertet. Wir gaben ihm nur Informationen, die eine Woche vor der Abgabefrist einer Aufgabe verfügbar gewesen wären. Von 100 Studierenden haben 10 die Aufgabe nicht abgegeben.

Das System erkennt 90 % der Studierenden, die die Aufgabe nicht abgegeben haben, und 90 % derer, die sie abgegeben haben, korrekt.

**Wie viele der markierten Studierenden haben die Aufgabe tatsächlich nicht abgegeben?**

| Was geschah | Markiert | Nicht markiert |
| --- | ---: | ---: |
| Aufgabe nicht abgegeben | 9 | 1 |
| Aufgabe abgegeben | 9 | 81 |

**Die Hälfte.** Neun der 18 Warnungen waren Fehlalarme. Das System übersah außerdem eine studierende Person, der etwas Hilfe geholfen hätte.

Es gibt noch eine andere Art, zu 90 % genau zu sein: Sagen Sie vorher, dass *alle* die Aufgabe abgeben werden.

Das sind ausgedachte Zahlen. Bitten Sie Ihren Anbieter, dieselbe Tabelle mit Daten aus Kursen wie Ihrem zu füllen. Fragen Sie, wer unnötig markiert und wer übersehen wird. In [[fairness-theatre-early-warning-systems-2026|einem Preprint mit 168.550 Datensätzen eines Colleges in Ontario]] versuchten Forschende sechs Wege, ein rekonstruiertes Frühwarnsystem fairer zu machen. Manche Änderungen verlagerten Fehler von einer Gruppe auf eine andere. Keine löste das Problem durchgängig.

Würden Sie diese 18 Warnungen nutzen, um eine Erinnerung zu schicken? Um in der Beratungsakte jeder studierenden Person einen Warnhinweis zu vermerken? Um einen Studienfachwechsel zu empfehlen?

Übrigens: Wie viel würde es kosten, alle 100 Studierenden an die Abgabefrist zu erinnern?

Sobald Sie anfangen, Studierende anzuschreiben, gibt es eine weitere Komplikation. Wenn eine Studierende die Aufgabe *aufgrund* Ihrer Kontaktaufnahme abgibt, war das dann ein Fehlalarm? Vergleichen Sie den neuen Ansatz mit Ihrer üblichen Ansprache. Finden Sie heraus, wer rechtzeitig nützliche Hilfe erhielt, wer die Arbeit abschloss und was sie gelernt haben. Lassen Sie Studierenden weiterhin einen Weg, um Hilfe zu bitten, egal ob sie markiert wurden oder nicht.

## Wäre es nicht hilfreich zu wissen, wann Studierende verwirrt sind?

Sicher. Ich würde aber auch gern wissen, *worüber* sie verwirrt sind.

Angenommen, Sie sehen einer studierenden Person bei einer Matheaufgabe zu. Sie runzelt die Stirn, blickt zur Seite und hört auf zu tippen. Soll der KI-Tutor eingreifen? Einen Hinweis geben? Die Aufgabe leichter machen?

Was, wenn die Studierende gerade vor hatte, es selbst herauszufinden?

Ein Weg, das herauszufinden, ist, der studierenden Person eine Wahl zu geben.

> Möchten Sie einen Hinweis, ein ähnliches Beispiel oder etwas mehr Zeit?

Das können Sie tun, ohne die Webcam einzuschalten.

[[affective-computing|Affective Computing]] umfasst Bestrebungen, Gefühle aus Gesichtsausdrücken, Stimme und Verhalten abzuleiten. [[sensor-and-gaze-analytics|Eye-Tracking]] kann schätzen, wohin Sie geschaut haben. Was wäre nötig, um festzustellen, [[student-engagement|ob Sie engagiert waren]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] wirft eine Frage auf, die es wert ist, bedacht zu werden: Wessen Art, Interesse, Unbehagen oder Respekt auszudrücken, haben wir dem System beigebracht zu erkennen? Wie wohl wäre Ihnen dabei, wenn Ihre Note für Mitarbeit davon abhinge, dass Sie das erwartete Maß an Blickkontakt halten?

Und die Kamera selbst kann verändern, was Sie beobachten wollen. In [[fernando-multi-agent-scaffolding-articulation-gap-2026|einer Studie mit 31 Studierenden, die technische Bewerbungsgespräche übten]], berichtete etwa ein Drittel, sich unwohl zu fühlen, weil die Webcam ihre Reaktionen überwachte.

Zwei weitere Fragen werden meiner Meinung nach oft verwechselt.

- Vertrauen Sie dem KI-Tutor, Ihnen bei Englisch zu helfen?
- Vertrauen Sie ihm, herauszufinden, wie Sie sich fühlen, und diese Information an Ihre Lehrkraft weiterzugeben?

In [[ironsi-emotional-data-privacy-ai-elt-2026|Ironsis Umfrage unter 112 Erstsemesterstudierenden]] nach einer 15-minütigen Demonstration sahen Studierende mögliche Vorteile und äußerten Bedenken zum Schutz emotionaler Daten. Größere Datenschutzbedenken gingen mit geringerem Vertrauen in die Deutungen der Software einher. Dies war eine Studie zu Wahrnehmungen von Studierenden. Sie prüfte nicht, ob die Software erkennen konnte, wie sich jemand fühlte.

In [[huang-trust-emotions-agency-ai-language-2026|einer weiteren Umfrage unter 732 Sprachlernenden]] ging größeres Vertrauen in KI-Feedback damit einher, sich beim Lernen stärker unter Kontrolle zu fühlen. Was würde mit diesem Vertrauen geschehen, wenn Sie einem Werkzeug, das Studierende bereits hilfreich finden, eine Emotionsüberwachung hinzufügten?

## Was ist, wenn ich mir Sorgen wegen Betrugs mache?

Angenommen, Ihr [[remote-proctoring|Online-Proctoring-Dienst]] meldet, dass eine Studierende während einer Prüfung 14 Mal vom Bildschirm geblickt hat.

**Wie oft würde eine ehrliche studierende Person vom Bildschirm blicken?**

Hatten Sie Schmierpapier erlaubt? Wo stand der Taschenrechner der Studierenden? Konnte sie die gesamte Frage ohne Scrollen lesen? Haben Sie die Prüfung selbst unter denselben Bedingungen ausprobiert?

Eine [[harerimana-remote-proctoring-nursing-scoping-2026|Übersichtsarbeit zum Remote-Proctoring in der Pflegeausbildung]] beschreibt die Bandbreite der Daten, die diese Systeme erheben. Zu prüfen, wer eine Prüfung ablegt, und zwei Stunden lang alles aufzuzeichnen, was in ihrem Schlafzimmer geschieht, sind zwei getrennte Entscheidungen.

Eine Proctoring-Markierung würde ich ähnlich behandeln wie einen Wert eines [[ai-detection|KI-Schreibdetektors]]. Keines von beiden würde ich als Nachweis eines Fehlverhaltens nutzen. Prüfen Sie die relevanten Belege, erläutern Sie die Bedenken vertraulich und geben Sie der studierenden Person Gelegenheit zur Stellungnahme, bevor Sie entscheiden. Bieten Sie einen zeitnahen Einspruch bei jemandem an, der das Ergebnis ändern und den Vermerk korrigieren kann.

Wenn Sie herausfinden müssen, ob Studierende ein Laborergebnis interpretieren können, geben Sie ihnen versuchsweise ein leicht abweichendes Ergebnis und fragen Sie, was sie, wenn überhaupt, an ihrer Interpretation ändern würden. Das ist eine Frage danach, [[assessment-validity|was das Assessment tatsächlich misst]].

## Wir speichern den Chat nicht. Was könnte man sonst noch herausfinden?

Angenommen, der Titel des Gesprächs einer studierenden Person lautet: „Wie sage ich meiner Lehrkraft, dass ich in meinem Auto wohne?“

Wie viel des Gesprächs müssten Sie lesen?

In [[bekos-contextual-leakage-ai-chat-platforms-2026|einem Preprint von 2026 über eine Prüfung von 42 KI-Chat-Websites]] fanden Forschende, dass 21 Gesprächsttitel an Tracker Dritter sandten. Neun übermittelten den tatsächlichen Text von Prompts. Sie testeten eine Mischung aus allgemeinen und spezialisierten Websites, darunter auch Bildungswerkzeuge, wobei die Zustimmung zum Tracking akzeptiert worden war. Die Version Ihrer Institution kann anders konfiguriert sein. Bitten Sie Ihre IT, dies mit einem Testkonto zu prüfen.

Und was, wenn das Unternehmen den Chat löscht, aber eine Zusammenfassung, eine Einschätzung der finanziellen Lage der studierenden Person oder einen Risikowert behält, der teilweise auf diesem Gespräch beruht?

**Eine Schlussfolgerung über eine studierende Person ist auch eine Information über sie.** Beziehen Sie sie ein, wenn Sie fragen, wer Zugriff hat, was korrigiert wird und was gelöscht wird.

Hier besteht ein ethisches Problem, selbst wenn jedes Wort zutrifft und die Informationen sicher gespeichert sind. Eine Studierende wäre vielleicht durchaus bereit, dieses Gespräch mit jemandem zu teilen, der ihr bei der Wohnungssuche helfen kann. Wäre sie damit einverstanden, dass es mit der Lehrkraft geteilt wird, die entscheidet, wer ein begehrtes Praktikum bekommt?

## Haben die Studierenden dem nicht zugestimmt?

Was passiert, wenn sie auf „Ich stimme nicht zu“ klicken?

Wenn die Antwort lautet, dass sie die Aufgabe dann nicht bearbeiten können, was haben Sie dann über ihre Bereitschaft herausgefunden, überwacht zu werden?

In [[karran-multi-stakeholder-responsible-ai-2025|einer Studie mit 1.198 Studierenden, Lehrkräften und Eltern]] bewerteten die Teilnehmenden vier Anwendungen von KI, darunter das Beantworten von Fragen, Nachhilfe, Benotung und emotionale Unterstützung. Was Menschen akzeptabel fanden, unterschied sich je nach Anwendung und danach, wer gefragt wurde. Ich wäre skeptisch gegenüber einer Campus-Umfrage, die einfach fragte, ob man „KI in der Bildung“ unterstützt.

Geben Sie Studierenden eine Stimme dabei, was geteilt wird. In [[ko-hughes-vsd-student-centered-its-2026|einem Nachhilfeprojekt an einem Community College]] wollten Studierende Kontrolle darüber, was ihre Lehrkräfte sehen konnten. Die Lehrkräfte wollten genug Informationen, um zu helfen. Ein Design, das ich ausprobieren würde, ist eine Schaltfläche **„Diese Frage an meine Lehrkraft senden“**. Zeigen Sie den Studierenden genau, was gesendet wird, lassen Sie sie es bearbeiten und sagen Sie ihnen, wann sie eine Antwort erwarten können.

So lässt sich auch [[help-seeking|hilfesuchendes Verhalten]] fördern und Studierenden etwas [[agency|Kontrolle über ihr Lernen]] geben. Wenn ich mich fragen muss, ob eine Frage meine Note senkt, behalte ich sie vielleicht lieber für mich.

### Was könnte ich meinen Studierenden sagen?

Hier ist ein hypothetisches Beispiel für ein optionales Übungswerkzeug. Prüfen Sie jedes Versprechen, auch die 30 Tage, bevor Sie es für Ihren Kurs anpassen.

> Sie können so oft üben, wie Sie möchten. Ich kann sehen, welche Fragen der Klasse am schwersten gefallen sind. Ihre einzelnen Gespräche kann ich nicht sehen, es sei denn, Sie entscheiden sich, mir einen Teil davon zu schicken. Ihre Übungsversuche und Bitten um Hinweise zählen nicht zur Note.
>
> Das Unternehmen, das den Tutor betreibt, speichert Chats 30 Tage lang, um Probleme zu beheben. Der Support kann sie sehen. Bitte lassen Sie Namen und persönliche Angaben weg. Sie können stattdessen die Übungsaufgaben und Antworterklärungen im Kurs nutzen, ohne Auswirkung auf Ihre Note.
>
> Wenn Sie Hilfe möchten, einen Eintrag für falsch halten oder mehr darüber wissen wollen, was gespeichert wird, schicken Sie mir eine private Nachricht im Kurs.

Wenn Sie einen Teil dieser Erklärung nicht ausfüllen können, haben Sie soeben eine Frage gefunden, die Sie stellen sollten, bevor Sie das Werkzeug zuweisen.

## Was würde ich die Menschen fragen, die die Software entwickeln oder einkaufen?

Ich würde sie bitten, **die Frage einer fiktiven studierenden Person vom Eintippen bis zum Löschen zu verfolgen**. Nutzen Sie ein Testkonto. Öffnen Sie die Ansicht der Studierenden, die der Lehrkraft und die der Administration. Finden Sie dann heraus, was das Unternehmen und alle anderen Unternehmen, die es einsetzt, sehen können.

[[tettegah-beets-responsible-ai-2026|Tettegahs vorgeschlagenes BEETS-Framework]] verbindet [[bias-mitigation|Bias]], [[equity-in-ai-education|Chancengerechtigkeit]], [[ethics|ethische Rechenschaft]], [[trust|Vertrauen von Studierenden]] und Sicherheit. So würde ich es auf einen KI-Tutor anwenden, der Studierende markiert, die wiederholt um Hilfe bitten.

| Thema | Was ich fragen würde |
| --- | --- |
| Bias | Ändert es die Markierung, wenn jemand dieselbe Frage in einer zweiten Sprache stellt, Diktierfunktionen nutzt oder länger zum Tippen braucht? Testen Sie es. |
| Chancengerechtigkeit | Wer bekommt dadurch einen Tutor? Wer wird auf leichtere Aufgaben verschoben? Was geschieht mit leistungsschwachen Studierenden, die sich nie anmelden? |
| Ethik | Wir haben Studierende ermutigt, um Hilfe zu bitten. Haben wir auch beschlossen, einem Zulassungsausschuss zu zeigen, wie oft sie gefragt haben? Wer könnte eine solche Änderung genehmigen? |
| Vertrauen | Können Studierende herausfinden, warum sie markiert wurden, widersprechen und sehen, was daraufhin unternommen wurde? Würden sie die nächste Frage stellen? |
| Sicherheit | Kann eine Lehrkraft aus einem anderen Kursabschnitt, eine frühere Mitarbeiterin oder jemand mit einem weitergeleiteten Link den Eintrag sehen? Was geschieht mit heruntergeladenen Kopien? |

**Wenn Sie lehren oder Kurse gestalten**, versuchen Sie die Aktivität selbst als Studierende. Schalten Sie unnötige Überwachung ab. Stellen Sie sicher, dass die Ablehnung einer optionalen Funktion Studierenden eine vergleichbare Möglichkeit zur Teilnahme lässt, mit denselben Leistungspunkten, Fristen und demselben Zugang zu Hilfe. Bewahren Sie individuelle Nachteilsausgleiche.

**Wenn Sie Bildungssoftware entwickeln**, trennen Sie die Informationen, die Sie für einen Hinweis in diesem Moment brauchen, von dem, was über eine Person gespeichert wird. Verarbeiten Sie die Informationen nach Möglichkeit auf dem Gerät der studierenden Person und verwerfen Sie sie nach der Nutzung. Prüfen Sie Protokolle, Tracker Dritter und Exporte auf Kopien. Lassen Sie optionale Überwachung standardmäßig ausgeschaltet. Geben Sie Nutzenden die Möglichkeit, abgeleitete Schlussfolgerungen zu prüfen und eine Korrektur zu verlangen. Testen Sie, was nach einer Korrektur geschieht. Setzt das automatisierte Update von morgen das falsche Etikett einfach wieder ein?

**Wenn Sie ein Programm verwalten oder Software einkaufen**, legen Sie im Vertrag fest, wer welche Art von Daten zu welchem Zweck und für wie lange nutzen darf. Schließen Sie Werbung und unbefugte Weiternutzung für Modelltraining oder Forschung aus. Beziehen Sie Subunternehmer, Meldung von Vorfällen, Backups, Exporte und die Löschung nach Vertragsende ein. Bitten Sie jemanden, die Löschung nachzuweisen. Planen Sie Zeit für Mitarbeitende ein, die Warnungen prüfen und Studierenden antworten.

**Wenn Sie eine Warnung prüfen**, sehen Sie sich nach Möglichkeit die zugrunde liegende Arbeit an, bevor Sie die Empfehlung der KI lesen. [[human-in-the-loop-ai|Menschliche Prüfung]] erreicht nicht viel, wenn die prüfende Person fünf Sekunden, ein rotes Symbol und keine Befugnis hat zu widersprechen.

### Wie sieht es mit Gesetzen und institutionellen Regelungen aus?

Prüfen Sie die [[regulation|Regeln, die an Ihrem Lehrort gelten]], mit den für Datenschutz, [[accessibility|digitale Barrierefreiheit]] und Recht zuständigen Stellen Ihrer Institution. Fragen Sie, welche Aufzeichnungen aufbewahrt werden müssen, welche Nutzungen zulässig sind und wann Studierende oder [[parents-and-families|Familien]] benachrichtigt oder um Erlaubnis gebeten werden müssen. Trennen Sie vorgeschriebene Aufzeichnungen von optionaler Überwachung. Wenn Sie mit Kindern arbeiten, erklären Sie ihnen die Praxis in verständlichen Worten, auch wenn ein Erwachsener entscheidet.

In den USA beginnen Sie mit den Ressourcen des Bildungsministeriums zu [Schülerdatenschutz und Bildungstechnologie](https://studentprivacy.ed.gov/privacy-and-education-technology) sowie zu FERPA und den [Hinweisen der Federal Trade Commission zum Kinderschutz im Internet und zu Schulen unter COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). In der Europäischen Union verbietet [Artikel 5 Absatz 1 Buchstabe f der KI-Verordnung](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) den Einsatz von KI zur Ableitung von Emotionen aus biometrischen Daten in Bildungseinrichtungen, mit begrenzten Ausnahmen aus medizinischen oder Sicherheitsgründen.

Ihre Institution kann in ihrer [[educational-policy-ai|KI-Richtlinie]] außerdem eine Praxis ausschließen, selbst wo sie rechtlich zulässig ist.

## Eine letzte Frage

Angenommen, die Zahl der Studierenden, die Ihren KI-Tutor um Hilfe bitten, halbiert sich in der Woche, nachdem Sie ihnen gesagt haben, dass Sie ihre Gespräche lesen können.

Sind Ihre Studierenden plötzlich besser im Fach geworden?

Wenn Sie ein neues System evaluieren, fragen Sie Studierende auch privat, was sie *aufgehört haben* zu tun. Beziehen Sie Studierende ein, die es nicht mehr nutzen. Legen Sie vorher fest, wer aufgrund der Antworten handeln kann. Wenn Überwachung Studierende davon abhält zu üben, Fragen zu stellen oder zuzugeben, dass sie verwirrt sind, schalten Sie sie ab, während Sie der Sache nachgehen.

Beziehen Sie Studierende in Entscheidungen darüber ein, [[governance|was mit ihren Daten geschieht]]. Wie bei Ihrer Sprechstunde ist ein guter Ausgangspunkt, [[pedagogical-safety|es sicher zu machen, eine Frage zu stellen]].

## Wohin als Nächstes

- [[ai-bias-fairness-education|Wie können wir Bias in der KI in der Bildung erkennen und angehen?]]
- [[ai-anxiety-wellbeing|Wie beeinflusst KI Angst und Wohlbefinden von Studierenden?]]
- [[should-we-use-ai-detectors|Sollten wir KI-Detektoren einsetzen?]]
- [[adopting-ai-options-and-issues|Was sollten wir bei der Einführung von KI-Werkzeugen bedenken?]]
- [[institutional-ai-policy|Wie schreiben wir eine institutionelle KI-Richtlinie und setzen sie um?]]
- [[checking-whether-educational-ai-works|Woran erkennen wir, ob eine Bildungs-KI funktioniert?]]
- [[equity-ethics-pedagogical-safety-research|Wie sollten Forschende mit Chancengerechtigkeit, Barrierefreiheit, Datenschutz, Ethik und pädagogischer Sicherheit umgehen?]]
