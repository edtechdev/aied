---
title: Usability-Forschung
created: "2026-08-24T02:15:00-04:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
connected_faqs: [designing-educational-ai-software]
research_method: [system development, user study, interviews]
page_kind: [evaluation]
confidence: high
methods: [usability-research]
translation_of: concepts/usability-research
source_updated: "2026-12-15T07:57:47-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [research-methods-aied, qualitative-research, human-ai-collaboration, student-experience, ai-ed-evaluation, learning-design, design-thinking, intelligent-tutoring]
connected_articles: [icub-humanoid-storytelling-llm-hri-2025, rhaimi-productivemath-2025, supplynet-visual-exploratory-learning, anvil-ai-educational-animations, code-anchor-multi-view-visualization, learn-framework-responsible-genai-pbl-2026, feedback-futures-genai, llm-chatbots-cs-multiple-choice, conversational-ai-agents-umbrella-review-2026, aref-designed-to-fail-agent-usability-typology-2026, woollaston-tammy-usability-effectiveness-translation-practice-2026]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Usability-Forschung** — die empirische Untersuchung dessen, wie Nutzende mit einem Softwaresystem interagieren, sowie seiner Usability, Nützlichkeit und User Experience (UX). Der Mensch-Computer-Interaktion (HCI) entnommen, bewertet Usability-Forschung, ob ein pädagogisches KI-Werkzeug bedienbar, erlernbar, effizient und zufriedenstellend ist — die Eigenschaften, die darüber entscheiden, ob [[learners|Lernende]] es tatsächlich annehmen und davon profitieren. Sie ist von [[qualitative-research|qualitativer Untersuchung]] von Lernphänomenen und [[quantitative-research|quantitativer Wirksamkeit]] verschieden, aber komplementär zu ihr: Usability-Forschung konzentriert sich auf die *Interaktion zwischen Person und System*, nicht auf Lernleistungen an sich.

## Fragen zum Nachdenken

- Erinnern Sie sich an ein Softwarewerkzeug — pädagogisch oder nicht — das didaktisch sauber oder tatsächlich leistungsfähig war, das Sie aber nicht mehr benutzt haben, weil es verwirrend oder frustrierend war? Genau dieses Scheitern versucht Usability-Forschung zu erklären, bevor es Lernen kostet.
- Eine verbreitete Annahme ist, dass die pädagogische Wirksamkeit eines Werkzeugs danach beurteilt werden kann, ob sich Lernzuwächse verbessern. Die Seite argumentiert jedoch, dass ein Werkzeug unbedienbar sein und in einer Studie dennoch „funktionieren“ kann, oder bedienbar und dennoch nicht in der Lage, etwas beizubringen. Warum könnte eine Studie mit Lernzuwächsen übersehen, dass das Werkzeug in der Praxis mühsam zu nutzen ist?
- Wie würden Sie vor der Lektüre der Methoden herausfinden, ob ein [[intelligent-tutoring|KI-Tutor]] für Lernende verwirrend, frustrierend oder fehleranfällig ist? Was würden Sie tatsächlich tun oder beobachten — und was würde die eigene Zufriedenheitsaussage einer nutzenden Person übersehen, die sorgfältige Beobachtung einfängt?
- Lautes Denken ist eine Kernmethode: Nutzende sprechen ihre Gedanken während der Arbeit aus und legen dabei Verwirrung und mentale Modelle in Echtzeit offen. Wenn Sie als lernende Person ein KI-Werkzeug benutzen würden: Was könnten Sie über Ihre Verwirrung artikulieren, das eine einfache „Hat es Ihnen gefallen?“-Umfrage nie erfassen würde?
- Die Seite vermerkt, dass [[self-report-measures|berichtete Zufriedenheit]] von objektiver Leistung abweichen kann — Menschen können sagen, sie liebten ein Werkzeug, das sie heimlich bremst, oder eines unterschätzen, das tatsächlich hilft. Wo haben Sie diese Lücke zwischen dem, was Menschen sagen, und dem, was ihr Verhalten zeigt, gesehen?
- Usability-Forschung sagt Ihnen, ob ein Werkzeug bedienbar ist, nicht ob es lehrt. Wenn Sie ein KI-Lernwerkzeug bewerten: Wie würden Sie Usability-Belege mit Belegen für Lernen verbinden — und was könnte ein Werkzeug, das beides besteht, dennoch nicht erreichen?

## Einführung

Usability- und UX-Forschung beantworten Fragen wie: Finden Studierende heraus, wie dieser KI-Tutor zu benutzen ist? Ist das KI-Werkzeug verwirrend, frustrierend oder fehleranfällig? Passt es in den Arbeitsablauf von [[teacher-role|Lehrenden]] oder Lernenden? Diese Fragen sind eine Voraussetzung für — und manchmal die verborgene Ursache von — den [[learning-gains|Lernzuwächsen]] (oder ihrem Ausbleiben), die in Wirksamkeitsstudien gemessen werden. Ein pädagogisch sauberes, aber unbedienbares KI-Werkzeug wird in der Praxis scheitern; Usability-Belege erklären, warum.

## Kernmethoden

- **Protokolle lauten Denkens.** Nutzende verbalisieren ihre Gedanken während der Aufgabenerledigung und legen dabei Verständnis, Verwirrung und mentale Modelle in Echtzeit offen. [[code-anchor-multi-view-visualization|Eine Studie zu Multi-View-Code-Visualisierungen]] und [[learn-framework-responsible-genai-pbl-2026|das LEARN-Rahmenwerk]] nutzen lautes Denken, um zu verstehen, wie Lernende KI-gestützten Werkzeugen Sinn abgewinnen; [[feedback-futures-genai|Feedback Futures]] untersucht, wie Lernende KI-erzeugtes [[feedback|Feedback]] verarbeiten.
- **Nutzungsstudien.** Strukturierte, aufgabenbasierte Evaluationen messen Effizienz, Fehlerraten, Zufriedenheit und Vervollständigung. [[rhaimi-productivemath-2025|ProductiveMath]] bewertet die Usability einer [[generative-ai|generativen KI]]-App zur Unterstützung von Unterricht nach [[productive-failure|produktivem Scheitern]]; [[supplynet-visual-exploratory-learning|SupplyNet]] führt eine Nutzungsstudie zu einem visuellen explorativen Lernwerkzeug durch; [[llm-chatbots-cs-multiple-choice|LLM-Chatbots für Multiple-Choice-Fragen in der Informatik]] bewerten Interaktionsqualität.
- **Interviews und Beobachtung.** Qualitative Usability-Interviews und Beobachtung erfassen Nutzungserlebnis, Präferenzen und Schmerzpunkte. [[icub-humanoid-storytelling-llm-hri-2025|Eine Usability-Studie zu einem erzählenden humanoiden Roboter]] nutzt strukturierte Evaluation, um zu fragen, ob [[parents-and-families|Eltern]] den [[educational-robotics|Roboter]] mit einem Kind interagieren ließen; [[genai-architectural-design-studios|KI in Designstudios]] beobachtet und interviewt Studierende, die KI in authentischer Entwurfsarbeit einsetzen.
- **Systematische Usability-Evaluation.** Heuristische Evaluation, Cognitive Walkthrough und fragebogenbasierte UX-Maße (z. B. SUS) bewerten Usability systematisch an etablierten Kriterien.

## Wie Usability-Forschung in der Wissensbasis auftritt

- **Evaluation pädagogischer KI-Lernwerkzeuge.** [[rhaimi-productivemath-2025|ProductiveMath]], [[supplynet-visual-exploratory-learning|SupplyNet]] und [[anvil-ai-educational-animations|pädagogische Animationen]] werden auf Usability und UX hin bewertet.
- **Mensch-Roboter- und [[conversational-ai|konversationelle KI]]-Interaktion.** [[icub-humanoid-storytelling-llm-hri-2025|Die Studie zum humanoiden Erzähler]] ist eine ausdrückliche Usability-Studie zu [[llm|Große Sprachmodelle]]-gestützter Interaktion; [[conversational-ai-agents-umbrella-review-2026|ein Überblicksreview zu konversationellen KI-Agenten]] benennt Usability und Interaktionsqualität als wiederkehrendes Thema.
- **Design und Verfeinerung.** Usability-Befunde speisen iteratives Design (siehe [[design-thinking|Design-Thinking]] und [[learning-design|Lerndesign]]) und verbessern Werkzeuge vor oder neben Wirksamkeitstests.
- **Usability-Merkmale als Diagnose von Designversagen.** [[aref-designed-to-fail-agent-usability-typology-2026|Aref (2026)]] richtet Nielsens fünf Merkmale — Erlernbarkeit, Effizienz, Erinnerbarkeit, Fehler und Zufriedenheit — auf pädagogische KI-Agenten. Ihr Argument ist, dass eine Lücke bei einem von ihnen ein Lernversagen ist, das in das Artefakt eingebaut wurde, und nicht ein Fehlgebrauch durch eine studierende Person. Die Typologie ist konzeptuell und bietet keine Messinstrumente.
- **Ein Instrument über Kontexte hinweg, und die Decke, die es begrenzt.** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça et al. (2026)]] hielten Domäne, Aufgabe und Instrument konstant, während die Bildungsstufe variierte, sodass die Bewertungen von 144 Studierenden zu 893 Feedbackantworten und 237 Berichten Kontexte statt Disziplinen vergleichen — und allein die wahrgenommene Genauigkeit unterschied sich zwischen den Stufen. Die Studie benennt auch die Grenze dieser Art von Nutzungsevaluation: 72.2 bis 86.4 Prozent der Studierenden lagen im Mittel bei mindestens 4 von 5, und die Autoren stellen fest, dass ihre nicht-signifikanten Unterschiede keine Äquivalenz belegen, weil keine Marge vorab festgelegt wurde.
- **Bewertendendesign als Teil des Befunds berichtet.** [[bespoke-industry-personalized-lecture-videos-2026|Puech et al. (2026)]] ließen 25 domänenpassende Expertinnen und Experten 92 neu erzeugte Vorlesungen an einer [[rubrics|Rubrik]] beurteilen, die bei „der Qualität einer [[online-teaching-and-learning|Standard-MOOC-Vorlesung]]“ verankert war, und wiesen jedes Video einer einzelnen begutachtenden Person zu (k = 1), um das Panel über einen größeren Teil des Korpus zu verteilen, statt wiederholte Bewertungen zu erheben. Der Kompromiss wird modelliert statt verborgen: Ein Random-Intercept-Modell schreibt etwa 35 Prozent der Restvarianz der begutachtenden Person zu (ICC = 0.35), und die Intervalle sind nach begutachtenden Personen geclustert — so kann ein Expertinnen- und Expertenpanel „87 Prozent auf oder über der Schwelle“ mit einem ehrlichen Bereich berichten.

## Verhältnis zu anderen Forschungsfamilien

Usability-Forschung teilt Methoden der Datenerhebung mit [[qualitative-research|qualitativer Forschung]] (Interviews, Beobachtung, lautes Denken), unterscheidet sich aber im *Ziel*: Qualitative Forschung interpretiert Bedeutung und Erlebnis, um Verständnis und Theorie aufzubauen, während Usability-Forschung ein Artefakt an Usability-/UX-Kriterien bewertet. Sie überlappt außerdem mit [[ai-ed-evaluation|Evaluation von KI in der Bildung]] (zu beurteilen, ob ein System funktioniert) und mit [[educational-measurement|Messung]] (Quantifizierung von Usability-Konstrukten). Die Wissensbasis behandelt Usability als eigenständigen, aber verbundenen methodischen Strang — relevant für [[human-ai-collaboration|Mensch-KI-Zusammenarbeit]], [[student-experience|Erleben der Studierenden]] und das Design wirksamer KI-Lernwerkzeuge. Siehe [[research-methods-aied|Forschungsmethoden in der AIED]] für ihre Einordnung in die breitere Methodenlandschaft.

## Stärken und Grenzen

- **Stärken:** benennt unmittelbar Usability-Barrieren, die Annahme und Lernen blockieren; liefert umsetzbare Designanleitung; ergänzt Wirksamkeits- und qualitative Forschung, indem sie erklärt, *warum* ein Werkzeug im Einsatz funktioniert oder scheitert; vergleichsweise schnell und kostengünstig gegenüber großen Experimenten.
- **Grenzen:** Usability-Befunde belegen keine Lernwirkungen (ein bedienbares Werkzeug kann dennoch scheitern, etwas beizubringen); kleine Stichproben und aufgabenspezifische Settings begrenzen die Generalisierbarkeit; berichtete Zufriedenheit kann von objektiver Leistung abweichen; Abhängigkeit von Forschenden und Aufgabendesign.

## Implikationen für die Praxis

Instruktionsdesignerinnen und -designer können eine kurze Sitzung mit lautem Denken mit echten Nutzenden durchführen, solange das Konzept noch offen ist. Ein Befund, der erst eintrifft, nachdem die Entscheidungen festgezurrt sind, endet meist in einem hastigen Patch oder im Regal.

Lehrende können ein Werkzeug anhand von Lernbelegen beurteilen statt anhand von Zustimmungsraten. Ein hoher Wert in einer Usability-Umfrage und freundliche Kommentare der Studierenden beschreiben die Interaktion, und keines von beiden zeigt, dass sich das Verständnis verändert hat.

Hochschuldidaktische Entwicklerinnen und Entwickler können das Aufgeben als Rückmeldung zur Oberfläche lesen statt als Motivationsproblem, denn ein Werkzeug, das niemand öffnet, kann keine gemessene Wirkung entfalten. Eine studierende Person, die nach einem vermeidbaren Aufwand abbricht, sagt dem Design etwas, das die Umfrage übersehen hat.

Forschende können die Äquivalenzmarge festlegen, bevor sie einen Vergleich durchführen, denn nicht-signifikante Unterschiede zwischen Kontexten belegen nicht, dass die Kontexte äquivalent waren. Die Varianz auf Ebene der Begutachtenden neben der gepoolten Übereinstimmung zu berichten, hält die Zahl eines Expertinnen- und Expertenpanels ehrlich.

Verantwortliche für Evaluation können Usability- und Lernmaße in derselben Studie halten und beide berichten, weil Usability-Belege erklären, warum ein Effekt auftrat oder nicht.

## Verbreitete Fehlvorstellungen

**„Ein benutzbares System ist ein gutes Bildungssystem."** Usability-Forschung behandelt die Interaktion zwischen Person und System, nicht Lernendenergebnisse, und beides fällt in beide Richtungen auseinander: Ein pädagogisch mächtiges Werkzeug kann aufgegeben werden, weil es frustrierend ist, und ein reibungsloses Werkzeug kann gar nichts lehren. Leichtigkeit ist eine Vorbedingung der Nutzung, kein Beleg dafür, dass die Nutzung wertvoll war.

**„Usability ist eine Politur-Aktivität am Ende der Entwicklung."** Sie ist eine Methodenfamilie mit Kerntechniken — Beobachtung, Aufgabenanalyse, lautes Denken, heuristische Prüfung —, die das Design formen statt es abzuschließen. Die Reibung erst zu entdecken, nachdem die [[pedagogy|Pädagogik]] festgelegt ist, führt tendenziell entweder zur Neugestaltung der Oberfläche um das Problem herum oder zur Aufgabe des Werkzeugs.

**„Studierende, die ein Werkzeug aufgeben, hatten keine Motivation."** Aufgabe ist oft die korrekte Lesart der Nutzenden von Interaktionskosten, die das Design nie gemessen hat. Da ein Werkzeug, das niemand nutzt, keine Wirkung haben kann, ist die Abbruchrate selbst ein Bildungsoutcome.

**„Usability-Testing ist dasselbe wie Lernen zu messen."** Sie beantworten unterschiedliche Fragen, und keines ersetzt das andere; der Fehlermodus besteht darin, eines von beiden als ausreichend für die Übernahme zu behandeln.
