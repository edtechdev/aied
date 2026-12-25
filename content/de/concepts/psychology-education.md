---
title: "Psychologieausbildung"
created: "2026-11-18T18:45:00-05:00"
updated: "2026-12-17T15:49:21-05:00"
source_updated: "2026-12-15T17:05:00-05:00"
translation_of: concepts/psychology-education
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [student-ai-interaction]
technology: [generative-ai]
assessment: [assessment-validity]
level: [higher ed, graduate]
confidence: medium
audience: [instructors, curriculum designers, faculty developers]
connected_resources: [integrating-generative-ai-in-psychology-courses]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: qwen/qwen4-max:free
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [social-sciences-education, humanities-education, ai-literacy, assessment-validity, feedback, self-efficacy, student-ai-interaction]
connected_articles: [richmond-nicholls-genai-psych-feedback-ai-literacies, baudin-ai-generated-mcq-psychology-exams-2025, ai-tutor-statistical-programming-adoption-2026, akkurt-counselor-trainees-chatgpt-simulated-client-2025, armagan-bogatekin-ai-attitudes-psychology-trainees-2026, mental-health-literacy-students-llms-2026, reed-ai-literacy-ethical-judgment-scenarios-2026, critical-genai-use-predictors, hu-psychological-predictors-continued-chatgpt-use-2026, hawkins-feedback-literacy-ai-essay-writing, burke-ai-proliferation-college-students-replication-2026, integrating-generative-ai-in-psychology-courses, bernal-suarez-virtual-patient-suicide-risk-assessment-2026, toffolo-critical-ai-engagement-sotl-2026, li-resistance-feedback-counselor-training-2026, graham-virtual-client-simulation-psychology-2026]
---


*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Psychologieausbildung** — die Lehre der Psychologie als Disziplin: die Einführungs- und Methodenkursreihe, das Bachelorstudium und die klinische und beratungsbezogene Ausbildung, die in die Praxis führt. Sie hat die umfangreichste KI-Literatur aller Disziplinen in dieser Basis, und der größte Teil dieser Literatur untersucht das [[curriculum-design|Psychologiecurriculum]] überhaupt nicht. Psychologiestudierende sind die bequemste Stichprobe in der [[higher-ed|Hochschulbildung]]. Sie liefern die Befragten für generische Studien zu [[motivation|Motivation]] und Feedback. Eine kleinere Gruppe von Studien untersucht die Lehrveranstaltungen selbst: Prüfungsdesign in einer Veranstaltung im zweiten Studienjahr, ein [[intelligent-tutoring|KI-Tutor]] in einem Statistikkurs und die klinische Ausbildung, in der KI sowohl Werkzeug als auch berufliches Risiko ist. Die Unterscheidung ist wichtig, denn ein Befund darüber, dass Psychologiestudierende [[generative-ai|generative KI]] auf eine bestimmte Weise nutzen, ist kein Befund über das Lehren von Psychologie.

## Fragen zum Nachdenken

- Psychologiestudierende sind die am leichtesten zu rekrutierende Stichprobe in der Hochschulbildung, daher sind die meisten Studien zu „[[student-ai-interaction|Studierenden und KI]]“ eigentlich Studien zu Psychologiestudierenden. Was könnte ein Befund aus einem Probandenpool Ihnen über Ihre eigene Lehrveranstaltung sagen — und was könnte er nicht sagen?
- Eine generierte Itembank kann nach akzeptablen Standards reliabel sein und dabei fast nichts oberhalb des Erinnerns prüfen. Was zählt mehr für die Note, die Ihre Studierenden erhalten: dass die Bewertungen konsistent sind, oder dass die Items messen, was der Studiengang verspricht?
- Die R-Tutor-Studie weist ein Modell per Prompt an, innerhalb eines Statistikkurses anzuleiten statt zu antworten. Wenn der Tutor die Antwort zurückhält, was lehrt er dann, was ein [[conversational-ai|Chatbot]], der antwortet, nicht lehrt?
- Angehende Beraterinnen und Berater übten mit einem simulierten Klienten, der zustimmend, emotional flach und kulturell neutral war. Welches dieser drei Merkmale würde Sie in der ersten echten Sitzung eines Auszubildenden am meisten beunruhigen, und warum?
- In der klinischen Ausbildung wird ein Werkzeug zu einer professionellen Aussage, nicht zu einer Lernhilfe: Ein System, das eine Behandlung empfiehlt, fällt ein Urteil über einen Menschen. Wo würden Sie die Grenze zwischen beidem ziehen, und wer in Ihrem Studiengang sollte sie ziehen?

## Einführung

Die Psychologie nimmt in dieser Literatur eine ungewöhnliche Position ein. Sie liefert die Methoden, die Konstrukte und die meisten Befragten der Disziplin, und sie lehrt zugleich ein Fach, dessen Kernkompetenzen — eine Studie entwerfen, eine Statistik lesen, Evidenz beurteilen — genau jene sind, deren Umgehung der generativen KI am häufigsten vorgeworfen wird. Diese Kombination macht die Psychologieausbildung sowohl zur am besten dokumentierten Disziplin in der KI-Literatur als auch zu einer der am wenigsten als Curriculum untersuchten.

Beides zu trennen, ist das gesamte KI-Problem der Disziplin. Was über das Lehren von Psychologie selbst bekannt ist, ist schmaler, als die Menge der Forschung vermuten lässt: Prüfungsdesign im Bachelorstudium, ein KI-Tutor in der Statistikkursreihe, die klinische und beratungsbezogene Ausbildung, in der KI als berufliche Frage auftritt, und die Befragungsevidenz dazu, was Psychologiestudierende wissen und glauben. Studien, die Psychologiestudierende als Gelegenheitsstichprobe für eine Frage über Studierende im Allgemeinen nutzen, sind keine Evidenz über die Disziplin, und es lohnt sich, diesen Unterschied jedes Mal zu benennen.

## Warum die Psychologie die Literatur dominiert

Drei Bedingungen erklären die Menge. Psychologische Institute betreiben Probandenpools, sodass es fast nichts kostet, einige Hundert [[undergraduate-education|Studierende im Bachelorstudium]] für die Teilnahme an einer Befragung zu rekrutieren. Die Scholarship of Teaching and Learning ist in der Disziplin gut etabliert, was [[teacher-role|Lehrenden]] einen Weg eröffnet, Arbeiten auf Lehrveranstaltungsebene zu publizieren, die Medizin und Rechtswissenschaft überwiegend über Akkreditierung kanalisieren. Und die Konstrukte, die das Feld untersucht — Motivation, Selbstwirksamkeit, Feedback, [[critical-thinking|kritisches Denken]] —, sind dieselben Konstrukte, die die KI-Literatur messen will, was die Psychologie zum natürlichen Ort macht, um Instrumente zu entwickeln und zu validieren.

Das Ergebnis ist eine Literatur, in der die Disziplin den Rahmen und nicht den Gegenstand bildet. Eine Befragung von 991 Studierenden an fünf Universitäten, davon 300 mit Psychologie als Hauptfach, sagt Ihnen, wie Studierende im Allgemeinen KI nutzen; sie sagt Ihnen nicht, ob ein Psychologiestudium einen Statistikkurs vorschreiben sollte, in dem das Werkzeug verboten ist. Beide Fragen sind es wert, gestellt zu werden, und für die zweite ist die Unterscheidung da.

## Die Evidenz auf Lehrveranstaltungsebene

Die klarste Lehrveranstaltungsstudie ist ein [[assessment|Prüfungsdesign]]. [[richmond-nicholls-genai-psych-feedback-ai-literacies|Richmond und Nicholls]] ersetzten in einer Psychologie-„Media Assignment“ im zweiten Studienjahr das [[peer-assessment|Peer-Assessment]] durch ChatGPT; dort übersetzen Studierende einen veröffentlichten Artikel in eine Pressemitteilung und ein Video für ein Laienpublikum, und bei der Neugestaltung geht es darum, was die Aufgabe verlangt, nicht darum, ob das Werkzeug erlaubt ist.

Prüfungsgenerierung ist der zweite Strang. [[baudin-ai-generated-mcq-psychology-exams-2025|Baudin]] ließ ChatGPT-4 80 Multiple-Choice-Items für einen Kurs in Experimenteller Psychologie schreiben und unterzog sie mit 120 Studierenden dem vollständigen psychometrischen Apparat: interne Konsistenz akzeptabel, Retest-Reliabilität moderat, 11,25 % der Items mit schlechter Trennschärfe und eine Bloom-Verteilung von 73,75 % Erinnern gegenüber 8,75 % Analysieren oder Evaluieren. Die Items waren reliable Evidenz dafür, dass Studierende Dinge benennen konnten, und schwiegen darüber, ob sie eine Studie entwerfen konnten.

Statistik ist die dritte und die am besten belegte Intervention. [[ai-tutor-statistical-programming-adoption-2026|Préau und Kollegen]] setzten einen eigens entwickelten „R-Tutor“ in einem semesterlangen R-Programmierkurs für Psychologiestudierende in Tübingen ein, in einem präregistrierten [[longitudinal-research|Längsschnittdesign]], wobei der Tutor per Prompt angewiesen wurde, anzuleiten statt zu antworten.

**Eine auf Verifikation ausgerichtete Neugestaltung in einem Bachelor-Kurs.** Toffolo, Vaassens und Hargis (2026) gestalteten zwei Aufgaben in einem Psychologiekurs des dritten Studienjahres neu, sodass Studierende einen wissenschaftlichen Text erzeugten, seine Quellen gegen die Kurslektüre prüften und über ihre Nutzung reflektierten. Von 51 Studierenden stieg die selbstberichtete GenAI-Kompetenz von 79,88 auf 93,76 und die kritische Bewertung von 19,27 auf 23,45, mit größeren Gesamtzuwächsen bei weniger erfahrenen Nutzenden; das unkontrollierte Prä-Post-Design kann keine kausalen oder dauerhaften Effekte zeigen ([[toffolo-critical-ai-engagement-sotl-2026|Toffolo et al. (2026)]]).

Ein Sammelband behandelt dieselbe Frage Kurs für Kurs statt Studie für Studie. [[integrating-generative-ai-in-psychology-courses|Integrating Generative AI in Psychology Courses]] versammelt einundzwanzig Berichte der Society for the Teaching of Psychology, geordnet nach dem Kurs, den eine Lehrende als Nächstes unterrichten wird: Grundlagen und Querschnitt, Klinik und Beratung sowie [[research-methods-aied|Forschungsmethoden]] mit Statistik. Die Kapitel sind Praxisberichte und keine Studien, und ihre Evidenz ist ungleich. Doch sie liefern, was die experimentelle Literatur hier nicht kann, nämlich Designs, die in bestimmten Lehrveranstaltungen gelaufen sind. Drei Verpflichtungen kehren in ihnen wieder. Der Zugang wird so gestaffelt, dass Studierende etwas haben, woran sie das Tool messen können. Verifizierung wird verlangt und sichtbar gemacht. Und die Einschätzung der Lehrenden, wann das Tool nicht eingesetzt werden sollte, wird als angestrebtes Ergebnis behandelt.

## Klinische und beratungsbezogene Ausbildung

In der Klinischen Psychologie tritt KI als berufliche Frage auf, nicht als Lernhilfe. Die beiden Studien hier teilen sich entlang dieser Linie: eine dazu, was ein simulierter Klient mit den Auszubildenden macht, eine dazu, wie stark sich Auszubildende voneinander unterscheiden.

[[akkurt-counselor-trainees-chatgpt-simulated-client-2025|Akkurt, Maurya und Brown]] nutzten GPT-4o als simulierten Klienten für Auszubildende in der Beratung. Neun Transkripte und eine Fokusgruppe mit vier Personen sind dünne Evidenz, aber das Muster ist spezifisch: Der [[simulation|Simulator]] senkte die Leistungsangst und baute Selbstvertrauen auf, während der Klient zu bereitwillig zustimmte, keine emotionale Nuance trug und kulturell neutral blieb — und damit genau den Widerstand und die Identitätsdynamiken entfernte, die die Beratungsausbildung üben soll.

[[armagan-bogatekin-ai-attitudes-psychology-trainees-2026|Armagan-Bogatekin]] modellierte 286 Psychologiestudierende und Psychotherapie-Auszubildende über sechs Domänen hinweg und fand in jeder drei bis vier latente Klassen. Es gibt keine durchschnittlichen Auszubildenden: Skepsis, Lernangst, Arbeitsplatzangst und Risikobedenken bilden eigene Profile, und die Profile unterscheiden sich danach, ob das Werkzeug eine Feedbackhilfe oder ein Behandlungsempfehler ist.

Eine zweite Studie mit simulierten Klienten wechselt von der Angst zur Einschätzung. [[bernal-suarez-virtual-patient-suicide-risk-assessment-2026|Bernal-Suárez und González-Martín (2026)]] ließen 21 Studierende im Abschlussjahr ein Gespräch mit einem [[llm|LLM]]-Patienten führen und das Columbia-Screening bewerten: Das Selbstvertrauen stieg, doch 38,1 % ordneten die Patientin unterhalb der Hochrisikokategorie ein, und die Transkriptkodierung verteilte die Fehler auf nie gestellte Fragen und später zurückgezogene Angaben.

**Supervisionsfeedback lässt sich mit einem feinabgestimmten offenen Modell skalieren.** Li, Xie und Lan (2026) trainierten einen widerstandssensiblen Feedback-Supervisor auf expertenannotierten Beratungsantworten und testeten ihn in einer randomisierten Dreigruppenstudie mit praktizierenden Beratenden; vollständiges strukturiertes Feedback verbesserte alle vier von der Supervision bewerteten Praxisdimensionen, eine Punktzahl allein dagegen nicht ([[li-resistance-feedback-counselor-training-2026|Li et al. (2026)]]). Die Studie prüft die berufliche Weiterbildung und nicht die Ausbildung vor dem Berufseinstieg, und ihre Ergebnisse sind Supervisionsbewertungen schriftlicher Antworten und keine Klientenergebnisse.

## Was Psychologiestudierende wissen, glauben und tun

Die Evidenz auf Studierendenseite ist der größte Teil der Literatur und der am wenigsten disziplinspezifische.

Wissen und Urteil: [[mental-health-literacy-students-llms-2026|Richter und Kollegen]] ließen 150 Psychologiestudierende 30 Aussagen zur psychischen Gesundheit klassifizieren und verglichen sie mit vier LLMs über jeweils 80 Durchläufe; [[reed-ai-literacy-ethical-judgment-scenarios-2026|Reed und Kollegen]] prüften, ob [[ai-literacy|KI-Kompetenz]] angewandtes [[ethics|ethisches]] Urteilen bei 531 Studierenden anhand von sechs Vignetten vorhersagt.

Dispositionen: [[critical-genai-use-predictors|Hefter, Paaßen und Berthold]] fanden, dass kritische GenAI-Nutzung durch Wissen vorhergesagt wird, das sowohl per [[self-report-measures|Selbstauskunft]] als auch per objektivem Test gemessen wurde. Epistemische Orientierung und intellektuelle Werte trugen den Rest; [[hu-psychological-predictors-continued-chatgpt-use-2026|Hu]] fand, dass die weitere Nutzung durch [[trust|Vertrauen]] und akademische [[self-efficacy|Selbstwirksamkeit]] mediiert wird, wobei [[anxiety-and-stress|KI-Angst]] das erste Glied schwächt; [[hawkins-feedback-literacy-ai-essay-writing|Hawkins und Kollegen]] fanden Feedback-Literacy als einzigen signifikanten Prädiktor der Aufsatznote (β = 0,46) in einer simulierten KI-gestützten Schreibaufgabe.

Nutzung: [[burke-ai-proliferation-college-students-replication-2026|Burke und Kollegen]] befragten 991 Studierende an fünf Universitäten und fanden eine Nutzung an Colleges von 81 %, wobei Lernen das Schreiben als häufigste Aufgabe verdrängte, während 30,2 % der Studierenden, die KI-Nutzung als Betrug bezeichnen, sie trotzdem nutzen.

Jede dieser Studien handelt von Studierenden, die zufällig Psychologiestudierende sind. Das ist der Vorteil der Disziplin als Forschungsort und ihre Schwäche als Literatur.

## Die Psychologie, die sich die Forschung ausleiht

Die Forschung zu KI in der Bildung stützt sich auf einen kleinen Satz psychologischer Theorien, die lange vor ihr entstanden sind. Sie zu benennen ist wichtig, denn jede sagt etwas anderes darüber voraus, ob ein Werkzeug hilft.

[[cognitive-offloading|Cognitive Offloading]] besagt, dass ein Werkzeug, das Anstrengung abnimmt, damit auch das Lernen entfernt. [[productive-failure|Productive Failure]] besagt, dass das Ringen vor der Antwort der Ort ist, an dem Unterricht geschieht. [[scaffolding|Scaffolding]] besagt, dass Hilfe geplant und wieder entzogen werden muss, nicht einfach bereitgestellt. Eine Studie kann alle drei zitieren und dennoch ein Werkzeug entwerfen, das keine von ihnen erfüllt — weshalb die Theorie in den Methodenteil gehört und nicht in die Einleitung.

Drei weitere bringen die Person und die Gruppe ins Bild. [[mindset|Denkweise]] fragt, ob Fähigkeit als fest betrachtet wird, [[belonging|Zugehörigkeit]] fragt, ob die studierende Person als Mitglied zählt, und [[theory-of-planned-behavior|die Theorie des geplanten Verhaltens]] fragt, ob aus einer geäußerten Absicht Handlung wird. Jede erklärt ein anderes Scheitern — eine Person, die aufgibt, eine, die sich zurückzieht, eine, die das Richtige sagt und anders handelt —, und keine ist eine Eigenschaft des Werkzeugs.

Die hier am häufigsten wiederkehrenden Rahmen sind individualkognitive: [[self-regulated-learning|selbstreguliertes Lernen]] und [[metacognition|Metakognition]], Selbstwirksamkeit, [[self-determination-theory|Selbstbestimmungstheorie]] für Motivation und [[feedback|Rückmeldung]] über seine [[feedback-literacy|Literacy]]-Variante. Die Studien im Abschnitt oben sind typisch für das Muster: Jede nimmt ein Konstrukt aus dieser Familie, misst es als Mechanismus und berichtet, in welche Richtung der Pfad verläuft. Akkurt ist die Ausnahme und die interessantere: ein [[situated-learning|situiertes]] Design, in dem Auszubildende eine Praxis einüben, statt eine Proposition zu erwerben.

Zwei Grenzen sind es wert, benannt zu werden. Theorie wird meist als Rahmen importiert und selten gegen eine rivalisierende Theorie geprüft — die Schwäche, die [[theory-development-aied|Theorieentwicklung in der KI-Bildung]] dokumentiert. Und die individuelle Analyseeinheit ist umstritten: [[sociocultural-learning|soziokulturelle]] und [[activity-theory-aied|aktivitätstheoretische]] Ansätze verorten das Lernen mit [[distributed-cognition|verteilter Kognition]] im Raum statt im Kopf, was verändert, was ein Chatbot tut. [[learning-theories|Lerntheorien]] enthält die Landkarte und [[cognitive-psychology|Kognitionspsychologie]] die Maschinerie, die die meisten dieser Studien voraussetzen.

Wenn ein Beitrag „Scaffolding“ oder „kritisches Denken“ sagt, fragen Sie, welche Theorieversion gemeint ist: Das Wort leistet in jeder etwas anderes.

## Implikationen für die Praxis

- **Entscheiden Sie, wozu der Studiengang da ist, bevor Sie entscheiden, was KI darf.** Absolventinnen und Absolventen der Psychologie müssen Evidenz bewerten, eine Studie entwerfen und eine Statistik interpretieren können. Wenn das die Lernergebnisse sind, lautet die Prüfungsfrage, welche Aufgaben noch Evidenz dafür liefern können.
- **Nutzen Sie den Statistikkurs als Testfall.** Er hat die stärkste Interventionsevidenz der Disziplin (R-Tutor) und die deutlichste Versuchung, KI als Rechner statt als Tutor zu nutzen.
- **Prüfen Sie generierte Itembanks auf der Bloom-Ebene, nicht auf der Reliabilitätsebene.** Baudins Bank war reliabel und überwiegend Erinnern.
- **Lehren Sie in der klinischen Ausbildung das Werkzeug und die Grenze gemeinsam.** Die Profile der Auszubildenden unterscheiden sich, und das Werkzeug zur Behandlungsempfehlung wirft eine Frage der professionellen Identität auf, die kein Fähigkeitstraining beantwortet.
- **Generalisieren Sie nicht von Probandenpool-Stichproben auf Ihre eigene Lehrveranstaltung.** Die generischen Befunde beschreiben Studierende; Ihre Lehrveranstaltung ist eine Designentscheidung.

## Verbreitete Fehlvorstellungen

- **„Psychologiestudierende sind repräsentativ für Studierende im Allgemeinen.“** Sie sind bequem, nicht repräsentativ, und die Studien, die sie nutzen, sagen das meist selbst.
- **„KI in der Psychologieausbildung betrifft vor allem klinische Werkzeuge.“** Der größte Anteil der Studien betrifft [[writing-education|Schreiben]], Feedback und Lerngewohnheiten; klinische Werkzeuge sind ein kleiner, junger und eigenständiger Strang.
- **„Reliable generierte Items sind brauchbare Items.“** Reliabilität ohne Abdeckung höherstufiger Lernergebnisse ergibt einen gut gemessenen Test des Falschen.
- **„Auszubildende sind entweder für oder gegen KI.“** Die Latente-Klassen-Evidenz zeigt vier oder mehr Profile pro Domäne, die sich nach Werkzeug unterscheiden.
