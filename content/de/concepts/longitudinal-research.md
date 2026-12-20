---
title: "Längsschnittforschung"
created: "2026-11-18T18:45:00-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
research_method: [literature review]
confidence: high
methods: [longitudinal-research, research-methods-aied, quantitative-research]
connected_concepts: [research-methods-aied, quantitative-research, qualitative-research, mixed-methods-research, rct, design-based-research, learning-analytics, self-report-measures, limitations-in-aied-research, interpreting-and-applying-aied-research, developmental-psychology, self-regulated-learning, student-engagement]
connected_articles: [ai-feedback-literacy-agentic-engagement-panel-2026, zhang-tang-ai-music-classroom-engagement-longitudinal-2026, longitudinal-ai-usage-ethics-policy-teacher-education-2026, song-genai-learning-partner-srl-over-time-2026, melanou-genai-learning-dynamics-longitudinal-2026, ai-lms-middle-school-longitudinal, ribeiro-da-silva-junior-physioexercise-gpt-2026]
translation_of: concepts/longitudinal-research
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
source_updated: "2026-12-15T07:57:47-05:00"
ai_assist:
  - model: qwen/qwen4-max:free
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Längsschnittforschung** — Designs, die dieselben Einheiten wiederholt über die Zeit messen, sodass Veränderungen *innerhalb* einer Person, Klasse oder Institution von Unterschieden *zwischen* ihnen getrennt werden können. In der [[ai-education|KI in der Bildung]] ist es die Längsschnittarbeit, die Aussagen über Adoption, Kompetenzwachstum und Engagement von Momentaufnahmen in Verläufe verwandelt: vier Semester Befragungen in der Lehrkräftebildung, die eine steigende Nutzung von [[generative-ai|GenAI]] zeigen, ein Semester Daten zur Selbstregulation, die unter [[assessment|Prüfungsdruck]] sinkendes [[metacognition|metakognitives]] Wissen zeigen, fünf Wellen von Engagement-Daten, deren Steigungen sich gemeinsam bewegen. Ihr Wert liegt nicht darin, dass sie mehr misst, sondern dass sie eine Frage stellen kann, die eine einzelne Messung nicht beantworten kann: Was verändert sich, für wen und in welchem Tempo?

## Fragen zum Nachdenken

- Eine Querschnittsbefragung findet, dass Studierende, die KI häufiger nutzen, eine höhere [[self-efficacy|Selbstwirksamkeit]] berichten. Was könnte das noch erklären, und welches Design würde die Erklärungen voneinander trennen?
- „Longitudinal“ wird oft für jede Studie mit zwei Messzeitpunkten verwendet. Was belegt ein Prä/Post-Paar, und was lässt es offen?
- Xus Panelmodell trennt einen stabilen Trait von anlassspezifischer Fluktuation. Warum ist das für die Behauptung relevant, dass Feedback-Literacy Engagement verursacht?
- KI-Werkzeuge verändern sich während einer Studie: Modelle werden aktualisiert, Funktionen kommen hinzu, Lizenzen laufen aus. Was bedeutet das für ein Design, das ein konstantes Treatment annimmt?
- Stichprobenschwund ist nicht zufällig. Wie sollte eine Studie ein Semester berichten, in dem ein Fünftel der Stichprobe ausgeschieden ist?
- Ein Semester ist lang für eine Lehrveranstaltung und kurz für eine Entwicklung. Welche Aussagen über KI brauchen Jahre, und welche sind in Wochen beantwortet?

## Einführung

Längsschnittforschung ist eine Familie von Designs und nicht eine einzelne Methode: wiederholte Befragungen derselben Kohorte, Panelstudien, Wachstumskurvenmodelle, Kohortenvergleiche, Experience Sampling und Analysen von Logdaten, die über ein Semester hinweg anwachsen. Was sie verbindet, ist die Analyseeinheit (dieselbe lernende Person, Klasse oder Institution, die mehr als einmal beobachtet wird) und der inferentielle Gewinn, der daraus folgt.

Dieser Gewinn wird oft überschätzt. Gut hundert Artikel bezeichnen sich selbst als longitudinal, und sie reichen von Trendanalysen über vier Semester bis zu einem einzigen Prä/Post-Vergleich. Das Etikett ist zu einem Qualitätssignal geworden, weshalb es sich lohnt, präzise zu benennen, was jedes Design trägt. Eine wiederholte Befragung kann zeigen, dass sich eine Verteilung verschoben hat. Ein Panelmodell kann zeigen, dass sich eine Person relativ zu ihrer eigenen Baseline verschoben hat. Ein Wachstumsmodell kann zeigen, dass sich die Veränderungsrate zwischen Personen unterscheidet und dass sich zwei Prozesse gemeinsam bewegen. Nur einige Designs mit einer Ergebnismessung an beiden Enden können überhaupt beginnen zu prüfen, ob das Werkzeug die Veränderung verursacht hat.

Die stärkeren Studien belegen weniger, als ihre Etiketten vermuten lassen, und die Designfamilien unterscheiden sich darin, was jede einzelne stützen kann.

## Veränderung innerhalb von Personen versus Unterschiede zwischen Personen

Die Unterscheidung, die am meisten leistet, ist die zwischen einem stabilen Trait und einem anlassspezifischen State. Xu (2026) maß [[feedback-literacy|KI-Feedback-Literacy]] und [[student-engagement|agentisches Engagement]] bei 480 chinesischen [[undergraduate-education|Bachelorstudierenden]] dreimal in Abständen von sechs Wochen und verwendete ein Random-Intercept-Cross-Lagged-Panelmodell, um die beiden Ebenen zu trennen. Die stabile Trait-Korrelation betrug r = 0,315 (p < 0,001); die Cross-Lagged-Pfade auf der Within-Person-Ebene erzählten eine andere Geschichte darüber, welches Konstrukt sich zuerst bewegte. Ohne diese Trennung wäre eine Querschnittskorrelation zwischen beiden als Beleg für einen Zusammenhang berichtet worden, und sie wäre mehrdeutig gewesen: Personen mit generell höherer Feedback-Literacy sind möglicherweise auch generell engagierter, ohne dass eines das andere verändert.

Das ist der Kernbeitrag des Designs. Die meisten Fragen in dieser Literatur (baut KI-Feedback Engagement auf, untergräbt das Verlassen auf KI die Selbstregulation, sagt Nutzung Wohlbefinden voraus) sind Fragen nach Veränderung, und eine einzelne Messung kann eine Frage nach Veränderung nicht beantworten, ganz gleich, wie groß die Stichprobe ist.

## Verläufe und was mit ihnen kovariiert

Wachstumsmodellierung stellt eine andere Frage: nicht ob eine Person von ihrem üblichen Niveau abweicht, sondern welche Form die Veränderung annimmt und ob zwei Veränderungsprozesse miteinander verknüpft sind. Zhang und Tang befragten 850 Bachelorstudierende der Musik an vier chinesischen [[higher-ed|Universitäten]] fünfmal über ein Semester hinweg und maßen Unterrichts-Engagement, Flow und selbsteingeschätzte musikalische emotionale Intelligenz in KI-gestützten Lehrveranstaltungen. Alle drei stiegen über die fünf Wellen, und die Steigungen bewegten sich gemeinsam: Die Steigung des Engagements korrelierte zu 0,39 mit der des Flows und zu 0,22 mit der der emotionalen Intelligenz.

Der Befund ist korrelativ hinsichtlich der Steigungen, nicht kausal hinsichtlich der Werkzeuge, und die Autoren stellen ihn auch so dar. Sein Wert liegt darin, dass er die Veränderung in einer Rate und nicht in einem Niveau verortet — genau die Art von Aussage, mit der man in der [[curriculum-design|Curriculumsentwicklung]] arbeiten kann: Wenn Engagement dort schneller steigt, wo Flow schneller steigt, lautet die Designfrage, was Flow überhaupt erzeugt.

## Adoptions- und Einstellungstrends

Eine dritte Familie folgt einer Population statt einem Wachstumsprozess. Parker, Loper, Carter, Hayes und Karakas analysierten vier Semester Befragungsdaten von mehr als 300 Studierenden eines Programms der [[teacher-education|Lehrkräftebildung]] im Mittleren Westen der USA und verfolgten GenAI-Nutzung und [[ethics|ethische]] Wahrnehmungen nach dem Start von ChatGPT. Die Nutzung nahm deutlich zu: Prüfungsvorbereitung von 57% auf 83%, Lernen von 44% auf 76%, während ethische Positionen unsicherer wurden, statt sich zu festigen, und die Wahrnehmungen sich zwischen Untergruppen unterschieden.

Das ist ein wiederholtes Querschnittsdesign: dasselbe Programm, nicht notwendigerweise dieselben Studierenden. Es belegt einen Trend in einer Population, was genau das ist, was eine bildungspolitische Frage braucht, und es kann individuelle Veränderung nicht belegen. Die Unterscheidung ist wichtig, wenn der Trend als Entwicklung gelesen wird: Ein Anstieg der berichteten Nutzung über Semester hinweg kann ebenso gut darauf zurückgehen, dass neue Kohorten mit anderen Normen eintreten, wie darauf, dass sich dieselben Studierenden verändern.

## State, Trait und die Form eines Semesters

Die semesterlange Studie von Song und Kollegen mit 75 Studierenden im ersten Studienjahr zeigt, warum sich die Within-Person-Frage auch bei Konstrukten lohnt, die üblicherweise als Anlagen behandelt werden. Die individuellen Baselines der Studierenden für [[self-regulated-learning|selbstreguliertes Lernen]] waren stabil, aber ihr metakognitives Wissen und ihr [[well-being|Wohlbefinden]] nahmen über das Semester systematisch ab und folgten dabei Curriculumsanforderungen wie wichtigen Prüfungsterminen. Ein Proof-of-Concept zeigte, dass einem [[llm|LLM]] individueller Kontext pro Studierendem gegeben werden kann, um Regulation genau in dem Moment zu unterstützen, in dem sie benötigt wird.

Die praktische Lesart: Ein einmal gemessener Trait hätte den Rückgang verborgen. Die [[research-methods-aied|methodische]] Lesart: „stabil“ und „unveränderlich“ sind verschiedene Behauptungen, und nur wiederholte Messung unterscheidet sie.

## Die Designfamilien und was jede kostet

- **Wiederholte Befragung einer Kohorte.** Dieselben Studierenden, mehrere Wellen. Belegt individuelle Veränderung; anfällig für Stichprobenschwund und Testeffekte.
- **Wiederholter Querschnitt (Trend).** Dieselbe Population, jede Welle eine neue Stichprobe. Belegt Veränderung in der Population; kann Individuen nicht verfolgen.
- **Panelmodell mit verzögerten Effekten.** Wellen mit Abständen, die die Modellierung von Reihenfolgen erlauben, mit Trennung von Trait und State. Belegt zeitliche Vorordnung; braucht angemessene Abstände und Stichprobengröße.
- **Wachstumskurvenmodell.** Drei oder mehr Wellen, die Intercept und Steigung modellieren. Belegt Form und Rate der Veränderung sowie Kovariation zwischen Prozessen.
- **Longitudinales Quasi-Experiment.** Bedingungen werden über wiederholte Messungen hinweg verglichen, wie in der neunwöchigen Studie von Melanou und Kollegen mit 87 Studierenden in drei KI-Bedingungen, in der das Wissen in allen Gruppen zunahm (F(1, 50) = 29,8) und die vorherige Leistung den Nutzen moderierte. Belegt, ob eine Bedingung einen Verlauf verändert; ist aber weiterhin keine Randomisierung.
- **Experience Sampling und Log-Panels.** Häufige In-situ-Messungen oder Trace-Daten. Belegt feinkörnige Dynamiken; schwach bei Konstrukten, die [[reflection|Reflexion]] erfordern.
- **Wiederholtes Interviewpanel, nach gemessener Veränderung geschichtet.** Drei halbstrukturierte Interviews mit denselben 74 [[k-12|K-12]]-Lehrkräften über zwei Jahre bei 93 % Verbleib, wobei die Integrationsqualität in jeder Runde klassifiziert wurde, führten die 104 Interviews von Lehrkräften, deren Praxisniveau sich veränderte, der Analyse der Bedürfnisbefriedigung zu und die 44 von Lehrkräften, deren Niveau unverändert blieb, der Bedürfnisfrustration. Bedürfnisrede wird an eine Veränderung der gemessenen Praxis gekoppelt statt als stabile Einstellung behandelt, obwohl der Vergleich zwei Interviewgruppen gegenüberstellt und kein Test dafür ist, was was verursachte. Der [[self-report-measures|Selbstbericht]] klassifiziert die Stichprobe, statt als Ergebnis zu dienen, und das macht ein zweijähriges Panel auf Schulebene in dieser Größe machbar ([[chiu-k12-sdt-longitudinal-2026|Chiu, 2026]]).
- Abstände müssen symmetrisch und nicht nur angemessen sein. Eine Drei-Wellen-Studie mit 54 Studierenden im Foundation Year bewertete mündliche Argumentation in Woche 1, Woche 4 und am Ende einer fünfzehnwöchigen Intervention, sodass das erste Fenster drei Wochen und das zweite den größten Teil des Semesters umfasst. Ein Bereich, der sich nur zwischen der mittleren und der letzten Bewertung bewegt — die Qualität von Gegenargumenten tat das, 2,25 auf 2,58 —, lässt sich nicht dem längeren Fenster zuschreiben, das er überspannt; das Design kann eine spät entstehende Fähigkeit nicht von einer spät vorgenommenen Messung trennen. Ein nomineller Mittelpunkt im ersten Quartal eines Semesters baut diese Mehrdeutigkeit ein ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

## Bedrohungen, die in KI-Studien greifen

Vier Probleme treten wiederholt auf, und die letzten beiden sind spezifisch für dieses Feld.

**Stichprobenschwund.** Studierende, die sich abwenden, verlassen die Studie, sodass die späteren Wellen die Engagierten überrepräsentieren. Ein aus den Verbleibenden geschätzter Verlauf kann nach oben zeigen, während die Kohorte insgesamt das nicht tut.

**Test- und Instrumentierungseffekte.** Wiederholte Konfrontation mit demselben Instrument verändert die Antworten, besonders bei Selbstberichtsmaßen zu Einstellungen und Nutzung.

**Tool-Drift.** Ein KI-Werkzeug ist kein fixes Treatment. Modelle werden aktualisiert, Interfaces ändern sich, institutionelle Lizenzen werden mitten im Semester entzogen. Eine Studie, die sich über ein Semester erstreckt, misst ein bewegliches Objekt, und nur wenige Artikel berichten Versionswechsel.

**Unterstützte Leistung, die für Lernen gehalten wird.** Ein Zugewinn, der bei verfügbarem Werkzeug gemessen wird, zeigt möglicherweise, was die lernende Person mit Unterstützung kann, nicht was sie internalisiert hat. Es ist dieselbe Unterscheidung, die [[scaffolding|Scaffolding]] von Entwicklung trennt, und Längsschnittdesigns lösen sie nicht, es sei denn, die späteren Wellen enthalten eine Messung ohne Unterstützung.

## Implikationen für die Praxis

[[teacher-role|Lehrende]] können damit aufhören, eine einzelne Befragung am Semesterende als Beleg dafür zu lesen, dass eine Veränderung gewirkt hat. Eine Verteilung, die sich zwischen zwei Semestern verschoben hat, kann eine neue Kohorte, ein neues Prüfungsregime oder ein Instrument widerspiegeln, das seinen Neuheitsreiz verloren hat. Ein Vergleich derselben Studierenden mit ihren eigenen früheren Werten beantwortet eine engere und nützlichere Frage.

Studiengangsleitungen können Evaluation in Wellen planen. Drei oder mehr Messungen über ein Programm hinweg erlauben es einem Fachbereich, eine Steigung zu schätzen statt zwei Punkte zu vergleichen, und die Berichterstattung über Stichprobenschwund bei jeder Welle verhindert, dass ein steigender Mittelwert die Studierenden verbirgt, die gegangen sind.

Hochschuldidaktikerinnen und Hochschuldidaktiker können [[educational-development|Fortbildungen]] genauso evaluieren: mit wiederholten Messungen und mindestens einer Aufgabe, die ohne das Werkzeug bearbeitet wird. Eine Workshop-Reihe, die Zuversicht und Nutzung steigert, während die Leistung ohne Hilfe flach bleibt, hat etwas über Einstellungen gezeigt — und diese Unterscheidung lohnt es sich, denjenigen zu berichten, die die nächste Reihe finanzieren.

[[administrator|Verwaltungen]] können dokumentieren, was sich während einer Studie oder eines Pilotprojekts geändert hat: Modellversionen, Lizenzänderungen, Interface-Updates. Ein Semester ist lang genug, damit das Werkzeug zu einem anderen Treatment wird, und Dokumentation ist billig im Vergleich dazu, einen unerklärten Sprung zu erklären.

Forschende können in ihren eigenen Texten zwei Behauptungen auseinanderhalten. Zeitliche Ordnung stützt Vorordnung, nicht Kausalität, und ein Prä/Post-Paar ist ein Messwiederholungsdesign und kein Verlauf.

## Was Längsschnittdesigns nicht leisten können

Sie belegen für sich allein keine Kausalität. Zeitliche Ordnung ist notwendig, aber nicht hinreichend: Eine nicht gemessene Variable, die sich im gleichen Zeitplan verändert (ein neues Prüfungsregime, eine Curriculumsreform, ein Kohorteneffekt), kann dasselbe Muster erzeugen. Sie sind teuer in der Zeit der Teilnehmenden, was Stichprobengrößen begrenzt und oft zu Selbstberichten zwingt. Und ein Semester ist kurz: Entwicklungsfragen in dem Sinne, in dem die [[developmental-psychology|Entwicklungspsychologie]] den Begriff verwendet, brauchen Jahre, und fast nichts in dieser Literatur erstreckt sich über solche Zeiträume.

## Wie sie in der Forschung auftritt

Die stärkeren Beispiele häufen sich in der Hochschulbildung, wo ein Semester einen natürlichen Rahmen bietet: Xus Panel mit drei Wellen, Zhang und Tangs Wachstumsmodell mit fünf Wellen, Songs Semester an Selbstregulationsdaten, Melanous neunwöchiges Quasi-Experiment. Die Lehrkräftebildung steuert die Trendstudie bei. Längsschnittarbeit auf Schulebene ist dünner, und der LMS-Artikel zur Mittelstufe, der „longitudinal“ im Slug trägt, ist ein Designvorschlag und keine Längsschnittstudie — eine Erinnerung daran, dass das Etikett im Titel nicht das Design ist.

## Beziehung zu anderen Methoden

Längsschnittdesigns liegen innerhalb der [[quantitative-research|quantitativen Forschung]] und teilen ihre Messprobleme. Sie werden oft mit [[mixed-methods-research|Mixed Methods]] kombiniert, wenn es um die Frage geht, warum ein Verlauf abgebogen ist. Sie unterscheiden sich von [[rct|randomisierten Experimenten]] dadurch, dass sie natürlich auftretende Variation über die Zeit beobachten statt sie zuzuweisen, und von [[design-based-research|designbasierter Forschung]] dadurch, dass sie nicht iterativ an einer Intervention arbeiten. DBR erklärt, wie etwas im Kontext zum Funktionieren gebracht wird, während Längsschnittarbeit erklärt, was sich wann verändert hat. [[learning-analytics|Learning Analytics]] liefert die Trace-Daten, die feinkörnige Längsschnittanalysen ohne wiederholte Befragungen möglich machen.

## Verbreitete Fehlvorstellungen

- **„Zwei Messzeitpunkte machen eine Studie longitudinal.“** Ein Prä/Post-Paar ist ein Messwiederholungsdesign; es kann keinen Verlauf schätzen und meist Veränderung nicht von Testeffekten trennen.
- **„Longitudinal bedeutet kausal.“** Zeitliche Ordnung ist notwendig, aber nicht hinreichend; Kohorteneffekte, gleichzeitige Reformen und Tool-Updates erzeugen alle Veränderung, ohne dass das Treatment sie verursacht.
- **„Eine große Stichprobe gleicht ein kurzes Zeitfenster aus.“** Die Stichprobengröße betrifft die Präzision, nicht die Zeit, die ein Entwicklungsprozess oder ein institutioneller Prozess braucht, um sich zu entfalten.
- **„Dasselbe Programm bedeutet dieselben Personen.“** Wiederholte Querschnitte verfolgen eine Population, keine Individuen; beides stützt unterschiedliche Aussagen.
- **„Trends in Selbstberichten sind Einstellungstrends.“** Berichtete Nutzung und berichtete Haltung verschieben sich mit Normen und mit dem Instrument ebenso wie mit dem Verhalten.
