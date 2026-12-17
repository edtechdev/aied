---
title: Virtuelle und entfernte Labore
created: "2026-12-09T19:20:00-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
pedagogy: [experiential-learning, active-learning]
technology: [simulation, virtual-and-augmented-reality, llm]
foundations: [learning-design]
audience: [instructors, curriculum designers]
level: [k 12, higher ed]
confidence: medium
connected_concepts: [simulation, virtual-and-augmented-reality, experiential-learning, stem-education, science-education, chemistry-education, biology-education, physics-education, engineering-education, medical-education, nursing-education, assessment-validity, transfer-of-learning, student-modeling, simulating-students, accessibility, learning-design, generative-ai, llm]
connected_articles: [lizano-sanchez-remote-laboratories-scoping-review-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, benzion-ai-physics-simulations-virtual-lab, chatgpt-virtual-lab-teaching-assistant-biology-2026, ai-multifactorial-virology-lab-teaching-2026, caee-digital-twins-stem-education-systematic-review-2026, xu-simulation-adaptive-tutoring-digital-twins-2026]
connected_resources: [edrys-lite, liascript]
translation_of: concepts/virtual-labs
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
source_updated: "2026-12-15T07:57:47-05:00"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Virtuelle und entfernte Labore** — Laborarbeit ohne einen Arbeitsplatz im Raum: Ein **entferntes Labor** lässt eine studierende Person echte Geräte über einen Browser bedienen, während ein **virtuelles Labor** die Geräte durch ein Modell ersetzt. In [[ai-education|KI in der Bildung]] werden beide meist als eine einzige Behandlung gezählt, „das Online-Labor“, und genau so geht eine curriculare Entscheidung schief. Das eine bewahrt echte Messung, Kontamination und Fehlschlag; das andere bewahrt Reichweite, Wiederholbarkeit und nahezu kostenlose Plätze. [[generative-ai|Generative KI]] steht inzwischen auf beiden Seiten dieser Linie — als [[intelligent-tutoring|Tutor]], als Autorenebene und als der Gegenstand, der untersucht wird.

## Fragen zum Nachdenken

- Wenn eine studierende Person kein physisches Labor erreichen kann, was muss erhalten bleiben, damit die Erfahrung noch ein Experiment ist — die Geräte, die Messung, die Unsicherheit, das Scheitern?
- Ein entferntes Labor betreibt echte Geräte, die eine studierende Person nie berührt; ein virtuelles Labor betreibt ein Modell. Welches der beiden vermittelt eine wissenschaftliche Fähigkeit, und welches ein Verfahren?
- Was geschieht mit einem Laborkurs, wenn die Geräte so gut simuliert sind, dass nichts unerwartet kaputtgehen kann?
- Wenn eine [[k-12|Schule]] sich entweder ein gemeinsam genutztes entferntes Gerät oder dreißig virtuelle Plätze leisten könnte, was sollte sie kaufen, und für welche Klassenstufe?

## Einführung

Laborarbeit ist der Ort, an dem die [[science-education|naturwissenschaftliche Bildung]] ihren Anspruch behält, von der Welt und nicht von Symbolen zu handeln. Sie ist zugleich der teuerste Teil des Curriculums, der am schwersten zu terminierende und der erste, der Distanz, Knappheit und Sicherheitsvorschriften zum Opfer fällt. Drei Arrangements konkurrieren heute um diesen Platz: der physische Arbeitsplatz, das **entfernte Labor**, in dem eine studierende Person echte Geräte über einen Browser bedient, und das **virtuelle Labor**, in dem die Geräte ein Modell sind. KI ist in alle drei eingetreten, manchmal als der untersuchte Gegenstand und manchmal als Tutor daneben.

Die Unterscheidung ist nicht pedantisch. In einem entfernten Labor ist die Messung echt, die Probe wird verbraucht, und die Geräte können klemmen; was der studierenden Person fehlt, ist die physische Anwesenheit. In einem virtuellen Labor kann nichts klemmen, was sowohl die Frustration als auch die Lektion entfernt. Die Evidenz zu lesen, als wäre „Online-Labor“ eine einzige Behandlung, ist der Weg, auf dem eine curriculare Entscheidung schiefgeht.

## Drei Arrangements, zwei Varianten und wo digitale Zwillinge hineinpassen

Das physische Labor ermöglicht unmittelbaren Kontakt mit Material, und sein didaktischer Wert ist an diesen Kontakt gebunden: Kalibrierung, Kontamination, ein Messwert, der sich nicht einstellt. Das entfernte Labor behält die Geräte und entfernt den Raum, weshalb dasselbe Gerät einer ländlichen Schule, einem zweiten Campus und einer studierenden Person dienen kann, die nicht reisen kann. Das virtuelle Labor behält keines von beiden und wird dafür unendlich wiederholbar, inspizierbar und billig.

Zwei weitere Varianten verwischen die Grenze. **Virtualisierung** betreibt die Laborsoftware selbst auf einer gemeinsam genutzten oder Cloud-Maschine — ein Desktop-as-a-Service-Labor, das rund um die Uhr verfügbar ist —, was die Hosting-Kosten statt der [[pedagogy|Pädagogik]] ändert. **Erweiterte und augmentierte Realität** überlagert beide Arrangements mit einer räumlichen Schnittstelle, sodass eine studierende Person um die Geräte herumgehen oder einen Phantom-Arbeitsplatz manipulieren kann.

**Digitale Zwillinge** sind der interessanteste Fall und der am stärksten verwechselte Begriff der Literatur. Im Laborkontext ist ein digitaler Zwilling ein lebendes rechnerisches Gegenstück zu einem physischen Gerät, gespeist von Sensoren, das das reale Objekt spiegelt und neben ihm befragt werden kann. Eine [[meta-analysis-systematic-review|systematische Übersichtsarbeit]] zu digitalen Zwillingen in der MINT-[[higher-ed|Hochschulbildung]] fand in fünf Jahren nur elf Studien, dominiert von Drei- und Fünf-Schichten-Architekturen und konvergierend auf günstige offene Hardware ([[caee-digital-twins-stem-education-systematic-review-2026|CAEE, 2026]]). Eine separate Übersicht über 145 Einheiten fragt, ob die Evidenz des Zwillings über die Geräte oder die [[learners|lernende Person]] jemals verändert, was ein KI-Tutor als Nächstes tut, und findet die meisten Systeme am unteren Ende dieser Kopplung ([[xu-simulation-adaptive-tutoring-digital-twins-2026|Xu et al., 2026]]). Das ist ein Instrument, um die Beziehung zwischen einem System und seinem Modell zu lehren — vorausschauende Wartung, Anomalieerkennung, die Lücke zwischen dem Erwarteten und dem, was geschah. Derselbe Ausdruck wird auch für ein Gegenstück zu einer **lernenden Person** verwendet: ein datenabgeleitetes Modell ihres Wissens, ihres Verhaltens und ihres Verlaufs. Das sind verschiedene Objekte mit verschiedenen Zwecken, und das zweite gehört zu [[student-modeling|Modellierung der Lernenden]] und [[simulating-students|simulierten Lernenden]], nicht zu Geräten. Sie zu vermischen erzeugt Unsinn, in dem der Zwilling eines Labors auf Treue zu einer Person geprüft wird.

## Was die Evidenz tatsächlich zeigt

Das breiteste Bild liefert eine Scoping-Übersicht über 470 Artikel, die zwischen 2021 und 2026 erschienen sind ([[lizano-sanchez-remote-laboratories-scoping-review-2026|Lizano-Sánchez et al., 2026]]). Ihr Befund ist strukturell und kein Lerneffekt: Die Forschung konzentriert sich auf ingenieurwissenschaftliche Studiengänge an Universitäten, Physik erscheint in mittlerem Umfang, Chemie in einer anhaltenden Minderheit und Biologie fast gar nicht, und die Ungleichverteilung wiederholt sich darin, wer die Technologie baut und wer sie danach untersucht. Ein großer Teil der ingenieurwissenschaftlichen Arbeit, so beobachten die Autorinnen und Autoren, behandelt das Lernen der Studierenden als sekundäre Validierung dafür, dass eine Plattform funktioniert. Nur eine Minderheit misst wissenschaftliches Denken, experimentelle Kompetenz oder [[critical-thinking|kritisches Denken]], und noch weniger bettet das Labor in eine gestaltete Unterrichtssequenz ein.

Wo eine Studie Modalitäten direkt vergleicht, lohnt es sich, das Ergebnis präzise zu benennen. In einer umgedrehten Physikeinheit der 9. Klasse zum Ohmschen Gesetz nutzten 90 Schülerinnen und Schüler in drei intakten Klassen ein KI-gestütztes virtuelles Labor, dasselbe virtuelle Labor ohne KI oder ein physisches Labor ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li und Ahmad, 2026]]). Die Leistung lag bei 23,45, 20,51 bzw. 16,57 von 30, und die intrinsische [[cognitive-load-theory|kognitive Belastung]] sank in derselben Reihenfolge, während die lernbezogene Belastung stieg. Das physische Labor war die schwächste Bedingung — ein Ergebnis, das einen Curriculumausschuss innehalten lassen sollte, und eines, das auf drei Klassen in einer Schule beruht.

Der Vergleich, der über die Einführung am häufigsten entscheidet, ist nicht virtuell gegen physisch, sondern KI gegen keine KI. Ein [[conversational-ai|konversationeller Agent]] in einem virtuellen Labor hob Leistung und [[motivation|intrinsische Motivation]] gegenüber demselben Labor ohne ihn ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li und Ahmad, 2026]]); ein [[knowledge-graph|Wissensgraph]], ein graphgestützter Abrufassistent, adaptives Routing zwischen Übungsstufen und virtuelle Simulation erzeugten zusammen bessere Werte für Theorie und Laborhandeln als ein unverändertes Virologiemodul ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]). Die Simulation selbst zu bauen ist heute billig: Ein LLM kann eine interaktive Physiksimulation für einen bestimmten Lehrbedarf in der Zeit erzeugen, die früher ein maßgeschneidertes Applet brauchte ([[benzion-ai-physics-simulations-virtual-lab|Ben-Zion et al., 2025]]).

Ein Ergebnis kehrt die Begeisterung um. Als **virtueller Lehrassistent** in einem [[undergraduate-education|grundständigen]] biologischen Labor getestet, wurde ChatGPT bei von Studierenden formulierten Fragen zu einer Übung zur Enzymaktivität als weniger genau und weniger pädagogisch wirksam beurteilt als menschliche Tutorinnen und Tutoren im Graduiertenstatus ([[chatgpt-virtual-lab-teaching-assistant-biology-2026|Doğru und Faulconer, 2026]]). Ein Tutor neben dem Arbeitsplatz ist nicht automatisch eine Verbesserung gegenüber einem Menschen neben dem Arbeitsplatz.

Eine offene Implementierung macht dieses Arrangement konkret. [[edrys-lite|edrys-Lite]] ist ein browserbasiertes entferntes Labor: Die [[teacher-role|Lehrkraft]] schreibt eine Klasse als `lab.yml`, die Räume und Stationen benennt, Studierende treten per Link bei, und wer eine Station hält, teilt echte Geräte über eine Peer-to-Peer-Verbindung mit dem Raum. Die Geräte bleiben echt, und das unterscheidet es von der Simulationsliteratur oben.

Seine KI-Ebene, Ende 2026 hinzugefügt, trennt zwei Aufgaben, die die Diskussion meist vermengt. Ein Lehrkraft-[[agentic-ai|Agent]] läuft im lokalen Entwicklungsserver, bearbeitet die Klassendatei und die Module und liest die laufende Klasse, sodass ein Regler, der an nichts angeschlossen ist, als eine Nachricht erscheint, die nie ankam, statt als Vermutung. Ein [[pedagogical-agent|Tutor-Agent]] sitzt in der Sitzung, gibt Hinweise statt Antworten, folgt einem Aufgabenblatt, das Studierende nie sehen, und beantwortet jede Frage in einem isolierten Prozess ohne Werkzeuge. Beides ist keine Studie: Dies ist ein Projektprofil, und die Trennung ist der Teil, der es wert ist, kopiert zu werden.

Was fehlt, ist eine Evidenzbasis zum **Transfer**. Fast nichts misst, ob eine an einem entfernten oder simulierten Gerät erworbene Fähigkeit den späteren Kontakt mit der physischen Apparatur übersteht, und das ist eine Frage für [[transfer-of-learning|Lerntransfer]] und für [[assessment-validity|Assessment-Validität]] und nicht für den Plattformvergleich.

## Die Disziplinen, denen die Frage gehört

Laborarbeit konzentriert sich auf die Fächer, die sie erfordern, und die Konzeptlandkarte sollte den Geräten folgen und nicht der Technologie. [[stem-education|MINT-Bildung]] ist der Überbegriff; [[chemistry-education|Chemie]], [[biology-education|Biologie]] und [[physics-education|Physik]] sind die Orte, an denen die Titration, die Mikropipette und der Stromkreis leben. [[engineering-education|Ingenieurwissenschaftliche Bildung]] liefert den größten Teil der Infrastrukturforschung — Elektronik, Robotik, Regelungstechnik, Fertigung und Energiesysteme — und ist der Ort, an dem die Literatur zu digitalen Zwillingen am dichtesten ist. In den Professionen führen [[medical-education|medizinische Bildung]] und [[nursing-education|Pflegebildung]] ihre eigene Version der Frage über simulierte Patientinnen und Patienten und klinische Fertigkeiten, wo ein Fehler teuer und eine Wiederholung normal ist.

Die fachliche Asymmetrie ist für alle relevant, die Bildungsangebote planen: Ein Programm, das annimmt, ein entferntes Labor existiere für Chemie oder Biologie oder für Schülerinnen und Schüler vor der Hochschule, nimmt etwas an, das die Literatur nicht stützt.

## Zugang, Kosten und Sicherheit

Das stärkste Argument für entfernte Labore ist nicht Leistung, sondern Reichweite. Die [[equity-in-ai-education|Gerechtigkeits]]-Unterkategorie der Übersicht dokumentiert Projekte ländlicher Schulen, panafrikanische Infrastrukturteilung und Zugang für Menschen mit Behinderungen, und der Fall ist einfach: Ein über Institutionen geteiltes Gerät kostet pro studierender Person weniger als Apparate in jedem Klassenzimmer. Ein virtuelles Labor geht weiter, da der marginale Platz nahezu nichts kostet. Sicherheit argumentiert in dieselbe Richtung — ein entferntes Gerät kann eine studierende Person nicht verletzen, und ein simuliertes darf man absichtlich gefährlich scheitern lassen.

Das Gegenargument betrifft das, was verschwindet. Der Umgang mit Geräten lehrt Kalibrierung, Sorgfalt und die Erkenntnis, dass Messung ein physischer Akt mit Kosten ist, und keine Browsersitzung reproduziert das. Die ehrliche Position ist, dass diese Arrangements unterschiedliche Teile der Laborarbeit ersetzen: entfernt für den Zugang zu echter Messung, virtuell für Probe, Variation und Wiederholbarkeit, physisch für das Handwerk des Experiments.

## Verbindungen

Virtuelle und entfernte Labore liegen innerhalb von [[simulation|Simulation]] als Sonderfall mit echten Geräten auf einer Seite und innerhalb von [[virtual-and-augmented-reality|virtueller und augmentierter Realität]], wenn die Schnittstelle räumlich wird. Sie sind ein Vermittlungsweg für [[experiential-learning|erfahrungsbasiertes Lernen]] und hängen für die Unterrichtssequenz, die sie umgibt, von [[learning-design|Lerndesign]] ab. Digitale Zwillinge von Lernenden verbinden sich mit [[student-modeling|Modellierung der Lernenden]] und [[simulating-students|simulierten Lernenden]]; Zwillinge von Geräten gehören hierher. [[accessibility|Barrierefreiheit]] und Kosten treiben den Einführungsfall, und [[generative-ai|generative KI]] und [[llm|LLMs]] sind die neueste Ebene: Tutor, Generator und gelegentlich der Untersuchungsgegenstand.

## Implikationen für die Praxis

**Für Lehrende**

- Wählen Sie das Arrangement nach dem, was erhalten bleiben muss, und nicht nach dem, was die Institution betreiben kann. Entfernt passt zu einem Kurs, dessen Punkt echte Messung ist — Kalibrierung, ein unruhiger Messwert, eine Probe, die sich schlecht verhält; virtuell passt zu Probe, Variation und Wiederholung, wo derselbe Lauf hundertmal kostenlos wiederholt werden kann.
- Pilotieren Sie ein virtuelles Labor, statt anzunehmen, es sei die schlechtere Option. Der einzige direkte Vergleich in dieser Literatur hatte ein virtuelles Labor der 9. Klasse, das das physische bei der Leistung übertraf (23,45 gegen 16,57 von 30) und die intrinsische kognitive Belastung senkte — in drei intakten Klassen an einer Schule, was ein Grund zum Testen und kein Grund zum Ersetzen ist.
- Behandeln Sie die KI als separaten Kauf von der Simulation. Ein konversationeller Agent im selben virtuellen Labor hob Leistung und intrinsische Motivation; ein ChatGPT-Assistent in einem biologischen Labor ergab einen Tutor, den Studierende als weniger genau und weniger pädagogisch wirksam beurteilten als die menschlichen Tutorinnen und Tutoren, die danebenstanden.
- Gestalten Sie den Kurs um das Labor und nicht umgekehrt. Die Klage der Scoping-Übersicht ist, dass die Plattformfunktion gemessen wird, während die umgebende Sequenz ungeprüft bleibt, und die Sequenz ist das, was eine Simulation in einen Laborkurs verwandelt.

**Für Lehrplan- und Programmgestaltende**

- Bepreisen Sie die Substitution ehrlich, bevor Sie Abdeckung versprechen. Entfernte Geräte sind in den Ingenieurwissenschaften dicht, in der Physik mittel, in der Chemie eine anhaltende Minderheit und in der Biologie nahezu abwesend, und das Angebot vor der Hochschule ist dünner als der universitäre Fall, der die Forschung dominiert.
- Benennen Sie, was Sie mit dem Arbeitsplatz aufgeben. Ein simuliertes Gerät übt das Verfahren, aber nicht das Handwerk: Kontamination, ein Messwert, der sich nicht einstellt, und die Kosten, etwas kaputtzumachen, lernt man am echten Gegenstand, und genau das lässt die Substitution weg.
- Kalkulieren Sie das geteilte Gerät gegen den marginalen Platz. Ein über Institutionen geteiltes Gerät kostet pro studierender Person weniger als Apparate in jedem Klassenzimmer, und ein virtueller Platz kostet fast nichts — weshalb Reichweite und nicht Leistung das starke Argument für die Einführung beider ist.

**Für Entwickler**

- Berichten Sie, worauf Ihre Plattform validiert wurde: Plattformfunktion, ein Wert für Laborhandeln oder wissenschaftliches Denken. Die Klage der Übersicht ist, dass das erste routinemäßig als das dritte berichtet wird.
- Koppeln Sie die Evidenz des Zwillings an die nächste Lehrhandlung. Die Übersicht über 145 Einheiten digitaler Zwillinge fand die meisten Systeme am unteren Ende dieser Kopplung, was den Zwilling zu einer Anzeige statt zu einer Eingabe für Tutoring macht.
- Behalten Sie das Wort „Zwilling“ für Geräte. Ein Modell des Wissens einer lernenden Person gehört zu [[student-modeling|Modellierung der Lernenden]]; es einen digitalen Zwilling zu nennen, lädt zu einer Treueprüfung gegen eine Person ein.

## Verbreitete Fehlvorstellungen

- **„Entfernte und virtuelle Labore sind dieselbe Behandlung, nur eine mit echter Hardware.“** Sie sind es nicht: Das eine bewahrt Messung, Kontamination und Scheitern, das andere Wiederholbarkeit und Zugang.
- **„Entfernte Labore sind schlechter als praktische Arbeit, also sind sie ein Kompromiss.“** Der einzige direkte Vergleich fand das virtuelle Labor beim Erreichen und bei der kognitiven Belastung besser als das physische. Das ist eine einzelne Studie, aber kein Beleg für Unterlegenheit.
- **„Ein digitaler Zwilling ist ein Lernendenmodell mit einem schöneren Namen.“** Ein Zwilling eines Geräts spiegelt Gerätezustände; ein Zwilling einer lernenden Person modelliert Wissen und Verhalten. Sie teilen eine Metapher, nicht eine Methode.
- **„Wenn die Simulation treu ist, folgt das Lernen.“** Treue ist eine Eigenschaft des Artefakts. Lernen hängt davon ab, was von der studierenden Person damit verlangt wird, weshalb die zentrale Lücke der Übersicht pädagogisch und nicht technisch ist.
- **„KI im Labor ist immer ein Assistent.“** Sie ist manchmal der Wächter — Gesichtserkennung bestätigt, welche studierende Person ein entferntes Experiment durchgeführt hat — und manchmal der Gegenstand des Experiments selbst.
