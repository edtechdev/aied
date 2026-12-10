---
connected_resources: [lesson-md, liascript, onmicro-ai, teacher-dev]
title: Edtech-Plattform
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-09T20:35:00-05:00"
connected_faqs: [designing-educational-ai-software]
type: concept
foundations: [ai-education]
pedagogy: [online-teaching-and-learning]
technology: [adaptive-learning, generative-ai, llm, personalized-learning, edtech-platform]
ethics: [equity-in-ai-education]
level: [k 12, higher ed]
confidence: high
translation_of: concepts/edtech-platform
source_updated: "2026-12-04T14:25:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
connected_concepts: [personalized-learning, adaptive-learning, intelligent-tutoring, learning-analytics, student-modeling, knowledge-tracing, automated-assessment, formative-assessment, generative-ai, llm, open-source, ai-literacy, student-experience, teacher-role, k-12, higher-ed, equity-in-ai-education, privacy, governance, culturally-relevant-pedagogy, stem-education, educational-technology-developers]
connected_articles: [typology-generative-ai-tools-education-2026, making-ai-tutoring-productive-mastery-math-2026, one-click-away-khanmigo-two-year-school-experiment-2026, access-not-enough-ai-tutoring-2026, oatutor-open-source-adaptive-tutor-2023, mooc-to-maic, ai-lms-middle-school-longitudinal, moreno-guaicha-ai-lms-systematic-review-2026, taklif-ai-interest-based-personalized-assignments, edusim-llm-robotic-simulation-education-2026, teachy-mini-generative-social-robot-higher-ed-2026, hypergamification-game-engine-lms, edtech-design-time-generative-ui, lata-ferpa-compliant-local-llm-autograder, vismatic-secure-sandbox-cs-education, learnmate2-llm-adaptive-learning, privacy-aware-classroom-incident-recognition-2026, raza-farooq-aied-review-2020-2025, credentials-carry-evidence-ai-agents-2026, breideband-community-builder-cobi-2026, xai-teachers-trust-edtech-recommendations-2026, edtech-privacy-deferral-2026, synthetic-educational-data-structural-fidelity-2026]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Edtech-Plattform** — die digitalen Systeme, Lernmanagementsysteme (LMS), Tutorsysteme und [[online-teaching-and-learning|Online-Lernumgebungen]], über die KI an Lernende und Lehrende geliefert wird. In der [[ai-education|KI-Bildung]] ist die Plattform die *Infrastrukturschicht*, die bestimmt, ob eine KI-Fähigkeit die Studierenden erreicht, wie sie eingesetzt wird (offen vs. proprietär, integriert vs. eigenständig) und wer auf sie zugreifen, sie anpassen und evaluieren kann. Forschung in dieser Wissensdatenbank untersucht Plattformen aus mehreren Blickwinkeln: ihre Gestaltung, ihre Annahme- und Engagement-Restriktionen, ihre institutionelle Steuerung und ihre Gerechtigkeitsimplikationen.([[access-not-enough-ai-tutoring-2026|Robinson, 2026]]) ([[oatutor-open-source-adaptive-tutor-2023|Pardos, 2023]])

## Fragen zum Nachdenken

- Denken Sie an das letzte KI-Tutoring- oder Feedbackwerkzeug, dem Sie begegnet sind. Denken Sie nun daran, wo es tatsächlich „lebte“ — im LMS, auf der Plattform oder in der App, die es verpackte. Fühlt sich dieser Behälter wie ein neutraler Auslieferungskanal an, oder könnten seine Gestaltungsentscheidungen (offen vs. proprietär, integriert vs. eigenständig, Cloud vs. lokal) verändert haben, was Sie damit tun konnten?
- Eine Studie fand, dass nahezu die Hälfte der Studierenden eine gut gestaltete KI-Tutoring-Plattform nie nutzte, und dass Vielnutzende eher zu den leistungsstärkeren Studierenden gehörten. Wenn ein Werkzeug „im Prinzip“ wirksam ist, die Studierenden es aber nicht nutzen, ist dann die Fähigkeit oder die Plattform das eigentliche Problem? Was würde das für Ihre Evaluation von Edtech bedeuten?
- Proprietäre KI-Plattformen können Forschende auf eine Handvoll geschlossener Systeme beschränken, während offene Plattformen wie OATutor jedem erlauben, abzuzweigen (fork), zu experimentieren und zu veröffentlichen. Was könnte verloren gehen — für Forschung, Gerechtigkeit und institutionelle Autonomie —, wenn KI-Bildung über geschlossene, intransparente Plattformen geliefert wird?
- Wie sehr prägt das Geschäftsmodell einer Plattform — wer zahlt, wem die Daten gehören, was optimiert wird — das Lernen, das tatsächlich auf ihr stattfindet? Wo würden Sie nachsehen, um diesen Einfluss zu sehen?
- Einige neue „KI-native“ Plattformen ersetzen das MOOC-Modell „ein Video für viele Studierende“ durch ein [[agentic-ai|Multi-Agenten]]-Klassenzimmer, das um jede lernende Person herum gebaut ist. Was würden Sie, bevor Sie weiterlesen, fürchten zu verlieren, wenn Unterricht eins-zu-eins mit Agenten wird statt eins-zu-viele mit Lehrenden?

## Einleitung

Die Plattform sitzt zwischen einem KI-Modell oder einer KI-Fähigkeit und der lernenden Person. Sie ist der Behälter, der Tutoring, Prüfung, Feedback und Verwaltung zu etwas Nutzbarem verpackt — und, entscheidend, sie formt Lernergebnisse durch ihre Gestaltungsentscheidungen, ihre Zugänglichkeit und ihr zugrundeliegendes Geschäftsmodell. Das Konzept umspannt Lernmanagementsysteme wie Moodle, großskalige Online-Plattformen wie MOOCs, dedizierte [[intelligent-tutoring|intelligente Tutoring]]systeme und aufkommende agentische oder KI-native Kursplattformen. Den Behälter zu benennen ist nicht dasselbe, seine Autoren zu benennen: Die Plattform ist das eingesetzte System, während die Interessengruppe, die entscheidet, was es tut, [[educational-technology-developers|Entwicklerinnen]] ist —, was hier relevant ist, weil die unten stehenden Befunde zu Annahme, Gerechtigkeitsverzerrung und Beschaffung meist Folgen von Gestaltungsentscheidungen sind, die getroffen wurden, bevor eine Plattform je ein Klassenzimmer erreichte.

## Was eine Plattform in der KI-Bildung leistet

Plattformen in der KI-Bildung erfüllen mehrere unterschiedliche Funktionen:

- **Unterricht und Tutoring liefern** — der Behälter für [[intelligent-tutoring|KI-Tutoring]] und [[intelligent-tutoring|Intelligentes Tutoring]]-Systeme, von in LMS eingebetteten Tutoren bis zu eigenständigen adaptiven Tutoring-Plattformen.
- **Die Lernumgebung verwalten** — Kursorganisation, Einschreibung, Fortschrittsverfolgung und Verwaltung, die traditionelle LMS-Plattformen bieten.
- **Prüfung und Feedback beherbergen** — wo [[automated-assessment|Automatisiertes Assessment]], [[formative-assessment|Formatives Assessment]] und [[feedback|Feedbackschleifen]] laufen.
- **Lerndaten sammeln und analysieren** — das Substrat für [[learning-analytics|Lernanalyse]] und [[student-modeling|Modellierung der Lernenden]].
- **Zugang und Einsatz steuern** — Entscheidungen über [[open-source|Quelloffene Software]] vs. proprietär, lokal vs. Cloud, und welche Institutionen und Lernenden sie nutzen können.

## Zentrale Befunde aus den Artikeln der Wissensdatenbank

### Annahme, nicht Fähigkeit, ist oft die bindende Restriktion

Eine Plattform kann im Prinzip wirksam sein und in der Praxis doch scheitern, wenn Lernende sie nicht nutzen. Zwei [[rct|RCTs]] einer [[ai-literacy|KI-Kompetenz]]-(Lese-)Tutoring-Plattform fanden, dass **nahezu die Hälfte der Kontrollstudierenden die Plattform nie nutzte** und Nutzende im Schnitt nur 2–5 Minuten pro Woche verbrachten — weit unter der für Lesefortschritt nötigen Dosierung. Ein persönlicher Engagement-Tutor erhöhte Nutzung und Engagement erheblich, erzeugte aber dennoch keine Leistungsgewinne, und Plattformnutzende neigten zu leistungsstärkeren Studierenden, was Gerechtigkeitsbedenken aufwirft.([[access-not-enough-ai-tutoring-2026|Robinson, 2026]])

Abfolge zählt ebenso viel wie Fähigkeit: Ein Review von über 100 Studien zu KI in der Bildung (2020–2025) platziert End-to-End-Plattformen an der Spitze eines Adoptionsstapels und argumentiert, Institutionen sollten formative Prüfung, Führungskapazität und geteilte Normen etablieren, bevor sie die Plattformen kaufen, die sie skalieren ([[raza-farooq-aied-review-2020-2025|Raza & Farooq (2025)]]).

Die Lücke liegt auf Nachrichtenebene, nicht bei Anmeldungen: In einem zweijährigen Cluster-RCT probierten 96% der Studierenden Khanmigo aus, doch die mediane Person schrieb ihm nur in 17% der Sitzungen, in denen sie einen Fehler machte, und ~14.5% der Nachrichten trugen eine echte mathematische Frage oder einen Argumentationsschritt — bei \$15 pro Studierendem pro Jahr ([[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos and Low, 2026]]).

Die bindende Restriktion ist, wo die KI innerhalb der Plattform sitzt: In einem Versuch an 6.000 Schülerinnen und Schülern der Mittelstufe ging der gemessene Effekt von strukturierten Berührungspunkten innerhalb der Übungsumgebung aus — 2.0 „help me get started“-Nutzungen, 2.3 Nach-Fehler-Erklärungen und 3.2 Schritterklärungen pro Mastery-Studierendem —, während KI-Zugang allein wenig beitrug ([[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos et al. (2026)]]).

### Welche Werkzeuge Lehrende nutzen und was den Zugang beschränkt

Eine seltene Erhebung der von Lehrenden berichteten Plattformwahl stammt aus einer Typologie von 2026, aufgebaut aus 211 Lehrenden über neun Länder: Die Werkzeuge, die Klassenzimmer erreichen, sind überproportional diejenigen mit einer kostenlosen Stufe, weil eine öffentlich verfügbare kostenlose Version ein Einschlusskriterium war, und die am häufigsten genannten Einträge sind allgemeine Assistenten und Mediengeneratoren statt zweckgebauter Plattformen. Etwa die Hälfte der fünfzig gelisteten Werkzeuge erzeugt Bilder, Audio, Video oder Präsentationsdecks, während dokumentengestützte Assistenten (NotebookLM, Elicit, SciSpace, Humata, Research Rabbit) den kohärentesten Cluster in der Forschungskategorie bilden. Dedizierte [[intelligent-tutoring|Tutoring]]systeme erscheinen als kleine, [[discipline-specific-aied|fachspezifische]] Gruppe statt als Zentrum der berichteten Nutzung —, was das obige Annahmeproblem in einem weiteren Rahmen verortet, in dem eine Plattform mit allgemeinen Werkzeugen um Aufmerksamkeit konkurriert, die Studierende und Lehrende bereits offen haben.([[typology-generative-ai-tools-education-2026|Bower, 2026]])

### Das Plattformmodell ist entscheidend: offen vs. proprietär

- **Proprietäre Plattformen** erzeugen Barrieren für Forschung: Forschende, die [[adaptive-learning|adaptive Lern]]-Experimente replizieren oder erweitern wollen, sind oft auf eine kleine Zahl geschlossener Plattformen beschränkt.
- **Offene Plattformen** senken diese Barriere. **OATutor** ist das erste Open-Source-adaptive Tutorsystem, das auf ITS-Prinzipien aufbaut — eine MIT-lizenzierte Codebasis mit einer Creative-Commons-Algebra-Inhaltsbibliothek, [[knowledge-tracing|Knowledge-Tracing]]-Meisterschaftsschätzung und eingebautem A/B-Testen —, die Forschenden erlaubt, das vollständige End-to-End-System abzuzweigen, zu experimentieren und zu veröffentlichen.([[oatutor-open-source-adaptive-tutor-2023|Pardos, 2023]])
- **Transparenz ist vor die Klammer gezogen.** In derselben Prüfung von 48 Plattformrichtlinien waren Datenerhebung und Weitergabe an Dritte vergleichsweise gut offengelegt, während KI-spezifische Offenlegung und Rechenschaftspflicht nachhinkten, und 16 von 48 Plattformen (33%) machten keine sinnvolle KI-Offenlegung trotz sichtbarer KI-Funktionen ([[edtech-privacy-deferral-2026|Nair & Greenstadt, 2026]]).

- **Offenheit zeigt sich als Annahme, nicht nur als Forschungserleichterung.** Über 43 Studien zu KI in Lernmanagementsystemen hinweg beherbergte Moodle 44,4% der Implementierungen, was die Autoren seinen REST-APIs und der LTI-Unterstützung zuschreiben; Canvas und Blackboard kamen meist über Enterprise-Analytics-APIs hinein ([[moreno-guaicha-ai-lms-systematic-review-2026|Moreno-Guaicha et al., 2026]]).

- **Die LMS-API begrenzt, was eine spielintegrierte Plattform prüfen kann.** Ein Hypergamification-Pilot, der eine spielbare Welt aus Blackboard-Inhalten erzeugte, konnte keine Multiple-Choice- oder offenen Fragen darstellen, weil studentengebundene Tokens keine Frageinhalte zurückgaben und kein Endpunkt für das Einstellen von Laufzeitantworten existierte ([[hypergamification-game-engine-lms|Yusubov et al., 2026]]).

Eine Plattform kann regeln, wann und wo bewertete Arbeit stattfindet, nicht nur, was sie benotet: saval.app ist von der Gestaltung her auf das Klassenzimmer beschränkt, und die Lehrperson startet während eines festen Tutoriums einen sitzungsspezifischen Quiz-Code. Mit Kopier- und Einfüge-Sperre und nach jeder Sitzung abfragbaren Audit-Trails wird die Integritätsfrage durch den Auslieferungsrahmen beseitigt statt durch einen Detektor beantwortet ([[durrani-gamified-pbl-unesco-assessment-2026|Durrani, 2026]]).

- **Isolation und Kosten sind Gestaltungsvariablen der Plattform.** VISMATIC paart rootless Container — die, anders als JupyterHub, laterale Bewegung und Host-Kompromittierung verhindern — mit prozessbezogener Telemetrie auf API-Ebene und betreibt 19 Studierende und 1.880 protokollierte Ereignisse auf einem einzigen Raspberry-Pi-5-Knoten, der für 10 bis 20 ausgelegt ist ([[vismatic-secure-sandbox-cs-education|Arroyo et al. (2026)]]).

### KI-native Plattformen gestalten Online-Bildung neu

Das Plattformparadigma selbst entwickelt sich. **MAIC** (Massive AI-empowered Course) ersetzt das MOOC-Modell „ein Video für N Studierende“ durch ein [[llm|LLM]]-getriebenes Multi-Agenten-Klassenzimmer — „N Agenten für 1 Studierende Person“ — unter Nutzung spezialisierter [[teacher-role|Teacher]]-, Assistant-, Classmate- und Analyzer-Agenten, um personalisiertes, adaptives Lernen in großem Maßstab zu liefern, und senkt die Kursproduktion von ~\$25K/60 Stunden auf unter \$2/30 Minuten.([[mooc-to-maic|Yu, 2024]]) Ebenso schlagen KI-integrierte LMS-Gestaltungen vor, über reine Workflow-Plattformen hinauszugehen hin zu Echtzeit-Unterrichtsunterstützung mit richtlinienbegrenzter (bounded) KI, formativem Andeuten, verteilter Wiederholung und Lehrkraft-[[visualization|Dashboards]].([[ai-lms-middle-school-longitudinal|Etchie and Olutosin, 2026]]) Am anderen Ende des Einsatzspektrums muss klassenraumeingebettete KI ihre Machbarkeit in lebendigen physischen Umgebungen beweisen. Der Community Builder ([[breideband-community-builder-cobi-2026|CoBi]]) — eine klassenraumweite Plattform, die [[speech-and-voice-technologies|Spracherkennung]] und Sprachverständnis nutzt, um kollaborativen Diskurs in Kleingruppen zu visualisieren — wurde erfolgreich über laute Mittelstufenklassenzimmer hinweg eingesetzt, mit handelsüblichen Mikrofonen und einer skalierbaren Cloud-Pipeline, was zeigt, dass Echtzeit-Sprach-KI-Infrastruktur in authentischen [[k-12|K-12]]-Umgebungen funktionieren kann, auch wenn Schnittstellen-Fehlanpassungen (Lehrkraft- vs. Studierendensicht darauf, ob Feedback Gruppen- oder Klassenebene betraf) Einsatzreibung erzeugten.

### Interessenbasierte und kontextbewusste Plattformfunktionen

Plattformen können über Leistungsdaten hinaus personalisieren. **Taklif.AI** ist eine LLM-gestützte Plattform, die Hochschulaufgaben auf Basis der **außerunterrichtlichen Interessen und kulturellen Kontexte** der Studierenden erzeugt, ausgerichtet an [[culturally-relevant-pedagogy|Kulturell relevante Pädagogik]], und weg von Einheitsaufgaben hin zu interessengetriebenem Engagement.([[taklif-ai-interest-based-personalized-assignments|Kurdya, 2026]])

### Zweckgebaute Schichten über allgemeinen Modellen

Der Beitrag der Plattform ist oft die Struktur, die einem allgemeinen Modell fehlt. [[learnmate2-llm-adaptive-learning|LearnMate^2]] bettet ein LLM in Studienplanung, kontextuelle Hilfe und leistungsreaktive Aktivitäten ein und schlug in einem Vergleich mit 16 Teilnehmenden Khan Academy in Kombination mit Gemini 2.5 Pro bei beiden Quizzen (M = 13,375 gegenüber 10,875, p = .0126; 7,875 gegenüber 5,875, p = .0012). [[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]] übersetzt natürlichsprachliche Anweisungen in CoppeliaSim-Roboterverhalten für Anfängerinnen und Anfänger und gelang bei 100 % der einfachen, aber 88,9 % der komplexen Aufgaben über 108 Fälle.

## Implikationen für Gestaltung und Forschung

1. **Gestalten Sie für Annahme, nicht nur für Fähigkeit.** Die Wirksamkeit einer Plattform hängt davon ab, ob Lernende tatsächlich mit ihr interagieren; Unterstützungsstrukturen, Onboarding und Zeitplanung zählen ebenso viel wie die KI selbst.([[access-not-enough-ai-tutoring-2026|Robinson, 2026]])
2. **Behandeln Sie Plattformstruktur als Gerechtigkeitshebel.** Wer von einer Plattform profitiert, hängt von Zugang, Infrastruktur und Engagement-Restriktionen ab — Plattformgestaltung muss durch eine [[equity-in-ai-education|Gerechtigkeit]]-Linse untersucht werden.([[access-not-enough-ai-tutoring-2026|Robinson, 2026]])
3. **Bevorzugen Sie offene, replizierbare Plattformen für die Forschung.** Open-Source-Plattformen wie OATutor ermöglichen reproduzierbare Forschung zu adaptivem Lernen und eine geteilte Evidenzbasis.([[oatutor-open-source-adaptive-tutor-2023|Pardos, 2023]])
4. **Gestalten Sie KI-native Plattformen mit Steuerung und Grenzen.** Datenschutz-zuerst-Architektur, Datenminimierung, prüfbare Protokolle und rollenbasierter Zugang sind entscheidend, wenn Plattformen KI-integriert werden —, was an die Anliegen [[privacy|Datenschutz]] und [[governance|KI-Governance]] anschließt.([[ai-lms-middle-school-longitudinal|Etchie and Olutosin, 2026]])
Datenschutz kann in die Pipeline statt in die Richtlinie eingebaut werden: Ein Klassenzimmer-Vorfall-Detektor, der auf anonymisierten Posen-Trajektorien trainiert ist, hält Gesichts- und Erscheinungsmerkmale Minderjähriger aus dem System heraus, obwohl jede Methode im Zero-Shot-Transfer in echte Klassenzimmer an Genauigkeit verlor, wo die beste Genauigkeit des vorgeschlagenen Modells 63.41% betrug ([[privacy-aware-classroom-incident-recognition-2026|Parmar et al. (2026)]]).
5. **Erklären Sie Empfehlungen in der Fachsprache der Lehrkraft.** Die KI-Funktionen einer Plattform verdienen Vertrauen und Annahme, wenn ihre Erklärungen verständlich und pädagogisch sinnhaltig sind: In einem Within-Subject-Experiment mit einem KI-Gruppierungsempfehlungswerkzeug (GrouPer) fanden [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor et al. (2025)]], dass domänengetriebene, in curriculare Sprache gefasste Erklärungen Verständlichkeit, Vertrauen und Akzeptanz bei Lehrkräften signifikant stärker erhöhten als rohe Merkmalsbedeutungs-Erklärungen —, und dass echte Klassenzimmernutzung für volle Akzeptanz weiterhin zählte.([[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor, 2025]])
6. **Trennen Sie das System, das Evidenz erzeugt, von dem, das sie bewertet.** Wenn Agenten einen Kurs anstelle einer lernenden Person absolvieren können, argumentiert [[credentials-carry-evidence-ai-agents-2026|Srivastava (2026)]], muss eine Plattform zeitnahe, einsehbare Evidenz der Argumentation der lernenden Person ausgeben und darf nicht ihr alleiniger Bewerter sein — Umgebung, Aussteller und Prüfer sollten unabhängig sein.([[credentials-carry-evidence-ai-agents-2026|Srivastava, 2026]])
7. **Erzeugen Sie Repräsentationen zur Entwurfszeit, nicht zur Laufzeit.** [[edtech-design-time-generative-ui|Neshaei et al. (2026)]] argumentieren, Laufzeitanpassung könne nicht in großem Maßstab verifiziert werden, und schlagen vor, Inhalte als modalitätsagnostische semantische Karten zu kodieren, aus denen interaktive, Audio-, vereinfachte Text- und niedrigbandbreitige Varianten vor der Veröffentlichung erzeugt und von Lehrenden freigegeben werden —, was Inferenzkosten pro lernende Person eliminiert, obwohl kein Prototyp berichtet wird.

## Verbreitete Fehlvorstellungen

**„Wenn eine Plattform prinzipiell wirksam ist, werden Studierende sie nutzen."** Fähigkeit und Annahme sind getrennte Probleme, und die Annahme ist oft das bindende. In einem zweijährigen Cluster-RCT **probierte 96% der Studierenden Khanmigo** — nahezu universelle Annahme —, doch die mediane Studierende bzw. der mediane Studierende schrieb ihm nur in **17% der Sitzungen, in denen ein Fehler gemacht wurde**, genau im Moment, für den das Werkzeug gebaut wurde. Eine Plattform, die die Klasse protokolliert, hat sie nicht verändert.

**„Annahme wird an Logins gemessen."** Die informative Lücke liegt auf Nachrichtenebene, nicht auf Kontoebene. In demselben Versuch trugen nur **~14,5% der Nachrichten eine echte mathematische Frage**. Sechsundneunzig Prozent der Studierenden erzeugten das Zugriffsereignis; etwa eine von sieben ihrer Interaktionen leistete die intellektuelle Arbeit. Eine Login-Zahl zu berichten hätte hier einen Erfolg beschrieben, den es nicht gab.

**„Offen versus proprietär ist ein Lizenzdetail ohne Folgen für die Ergebnisse."** Das Plattformmodell prägt, was Institutionen mit dem System tun können: [[open-source|offene]] Plattformen wie OATutor — ein MIT-lizenzierter adaptiver Tutor mit einer Creative-Commons-Algebra-Inhaltsbibliothek, [[knowledge-tracing|Knowledge-Tracing]]-Meisterschaftsschätzung und eingebautem A/B-Testing — lassen ein Fach seine eigene [[pedagogy|Pädagogik]] instrumentieren und verändern, was eine geschlossene Plattform nicht kann. Die Lizenz bestimmt, wer das Experiment durchführen darf.

**„Eine Plattform, die an einer Institution funktioniert, funktioniert auch wie übernommen."** Plattformeffekte laufen durch lokale Governance: Datenschutz-zuerst-Architektur, Datenminimierung, prüfbare Protokolle und rollenbasierter Zugang sind das, was eine KI-integrierte Plattform überhaupt einsetzbar macht, und sie sind institutionelle Entscheidungen statt Merkmale, die sich aus einer Anbieterdemonstration ableiten lassen.
