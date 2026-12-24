---
title: Projektbasiertes Lernen
created: "2026-08-13T18:49:42-04:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
pedagogy: [active-learning, collaborative-learning, project-based-learning]
technology: [educational-robotics]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/project-based-learning
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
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
connected_concepts: [problem-based-learning, active-learning, experiential-learning, collaborative-learning, educational-robotics, game-based-learning, computational-thinking, higher-ed, pedagogy, arts-and-media-education]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, genai-counter-learner-groupthink-2025, bots-blocks-project-based-robotics-education-2026, game-based-gamified-robotics-education-review-2026, genai-literacy-training-teacher-education-dbr-2026, roboblockly-conversational-block-robotics-ct-2026, white-wu-robotics-ai-education-2026, educational-robotics-pathways-2026, tsingidou-ct-robotics-kindergarten-2026, creative-project-approach-ai-early-childhood-2025, spec-driven-development-ai-agents-sdpbl-2026, ai-ive-pbl-vocational-design-creativity-2026, alvarado-mendoza-project-learning-pathway-writing-autonomy-2026, li-genai-project-based-learning-ai-literacy-scoping-review-2027]
connected_faqs: [ai-help-hurt-collaborative-learning]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Projektbasiertes Lernen (PBL)** — eine aktive, lernendenzentrierte [[pedagogy|Pädagogik]], in der Lernende durch längere, reale Projekte lernen, die Erkundung, Problemlösen und die Anwendung von Wissen erfordern, um greifbare Ergebnisse hervorzubringen. PBL betont die [[agency|Autonomie]] der Lernenden, Zusammenarbeit und [[authentic-assessment|authentische Aufgaben]] und wird häufig mit Technologie genutzt — einschließlich [[educational-robotics|Bildungsrobotik]] und KI —, um [[learners|Lernenden]] praktische, sinnstiftende Projekte zu geben. Es steht im Kontrast zu rein theoretischem oder vorlesungsbasiertem Unterricht.

## Fragen zum Nachdenken

- Denken Sie an das letzte Mal, als Sie wirklich „durch Tun gelernt" haben — etwas Reales gebaut, entworfen oder erschaffen haben. Was hat diese Erfahrung im Vergleich zu einer Vorlesung haften lassen, die Sie in derselben Woche besucht haben? Wie könnte dieser Unterschied darauf übertragen, wie Lernende KI oder Robotik lernen?
- PBL und problembasiertes Lernen werden häufig vermischt, unterscheiden sich aber: Das eine zentriert sich auf die Hervorbringung eines greifbaren Projekts, das andere auf die Lösung eines schlecht strukturierten Problems. Wie würden Sie die beiden unterscheiden, bevor Sie weiterlesen — und spielt Ihre Antwort dafür eine Rolle, wie ein Kurs gestaltet sein sollte?
- Eine Robotikstudie griff eine „Theorie-Praxis-Lücke" mit einem agilen, semesterübergreifenden Projekt an. Wenn Sie an Ihr eigenes Fach denken: Wo öffnet sich dort typischerweise die Lücke zwischen dem, was Lernende gelehrt bekommen, und dem, was sie tatsächlich können — und was bräuchte ein projektbasierter Ansatz, um sie zu schließen?
- PBL betont die Autonomie der Lernenden, Zusammenarbeit und authentische Aufgaben. Aber Lernende unterscheiden sich in ihrer Bereitschaft, sich selbst zu steuern. Was könnte schiefgehen, wenn Sie längere Projekte in einen Kursraum brächten, ohne Unterstützung für Selbststeuerung — und wem würde das am meisten schaden?
- PBL wird in der Forschung häufig mit Gamification und Bildungsrobotik gekoppelt. Ist Spaß beziehungsweise [[student-engagement|Engagement]] aus Ihrer Erfahrung immer ein verlässlicher Indikator für tiefes Lernen, oder kann ein gut bewertetes „Spiel" flaches Verständnis verdecken?
- Bevor Sie weiterlesen, fragen Sie sich: Welche konkreten Belege würden Sie davon überzeugen, dass projektbasiertes Lernen für ein bestimmtes Lernziel tatsächlich vorlesungsbasierten Unterricht übertrifft — und wie schwer sind diese Belege in einem echten Kurs zu erheben?

## Einführung

PBL ist eng mit [[active-learning|aktivem Lernen]], [[experiential-learning|erfahrungsbasiertem Lernen]], [[collaborative-learning|kollaborativem Lernen]] und [[constructivist|konstruktivistischer]] Pädagogik verwandt. Es ist besonders wertvoll für KI- und Robotikbildung, weil diese Felder inhärent angewandt sind: Lernende verstehen Roboter, Algorithmen und Systeme am besten, indem sie sie in Projektkontexten bauen und testen. PBL fördert auch [[computational-thinking|computational thinking]], Problemlösen und [[self-regulated-learning|Selbststeuerung]].

Projektbasiertes Lernen ist eng mit [[problem-based-learning|problembasiertem Lernen]] verwandt — aber von ihm verschieden: Beide sind lernendenzentriert und kontextgetrieben, aber problembasiertes Lernen zentriert sich auf ein schlecht strukturiertes *Problem*, dessen Lösung Erkundung und Wissenskonstruktion erfordert, während projektbasiertes Lernen sich auf die Hervorbringung eines greifbaren *Projekts* oder Artefakts zentriert. Die beiden werden häufig vermischt, und viele Rahmenwerke zu KI in der Bildung greifen auf beide zurück (siehe die Seite [[problem-based-learning|problembasiertes Lernen]] zur Behandlung im KI-Zeitalter).

### Wie PBL in der Forschung der Wissensbasis erscheint

- **Robotikprojekte:** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]] stellt einen agilen, semesterübergreifenden projektbasierten Ansatz vor, um Robotik in einem angewandten Programm in [[cs-education|Informatik]] zu unterrichten, und adressiert damit die Theorie-Praxis-Lücke.
- **Der Project Approach in der frühen Kindheit mit KI-Agenten:** [[creative-project-approach-ai-early-childhood-2025|Yang, Li und Lee (2025)]] erweitern PBLs grundlegende Form — den Project Approach (Katz & Chard), eine ausgedehnte kollaborative Untersuchung eines realen Themas — auf [[early-childhood-elementary-ai-education|frühe Kindheit]] und schlagen einen fünfschrittigen **Creative Project Approach** vor, der [[agentic-ai|KI-Agenten]] und [[educational-robotics|Roboter]] (Programmierroboter und generative soziale Roboter) in Projekte integriert, um das [[creativity|kreative Lernen]] junger Kinder zu fördern. Die fünf Schritte — Lernbedarfe ermitteln, von der [[teacher-role|Lehrkraft]] gelenkte Kind-Roboter-Interaktion ermöglichen, KI in Kontexte einbetten, das Verhältnis von Automatisierung und Kreativität kalibrieren und Ergebnisse bewerten — erhalten die Lehrkraft als Facilitator, die Erkundung lenkt, und positionieren PBL als das natürliche Vehikel für entwicklungsangemessene KI-Nutzung mit den jüngsten Lernenden.
- **Kopplung mit Gamification:** [[game-based-gamified-robotics-education-review-2026|Ein systematischer Review]] fand, dass [[game-based-learning|Gamification]] in der Robotikbildung projektbasiertes Lernen stark begünstigt (p = .009).

Die einzige Drei-Ebenen-[[meta-analysis-systematic-review|Metaanalyse]] zu dieser Paarung bündelt 22 kontrollierte Studien (66 Effektstärken, Januar 2023 bis April 2026) und schätzt einen großen Effekt für GenAI-unterstütztes PBL/PjBL, g = 0.819, 95% CI [0.655, 0.983], wenngleich die PET-PEESE-Sensitivitätsanalyse der Autoren die Schätzung auf g = 0.378 reduziert, sodass die Überschriftenzahl als potenziell aufgeblasen zu lesen ist ([[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]). Der Werkzeugtyp moderierte den Effekt signifikant (QM = 14.301, p < .001): Ein direkt genutzter allgemeiner Chatbot bündelte höher (g = 0.970) als Systeme, die in Kursplattformen, virtuelle Patientinnen und Patienten oder Agenten angepasst wurden (g = 0.455), was nahelegt, dass es mehr darauf ankommt, wie ein Werkzeug eingebettet wird, als welches Modell gewählt wird.

- **KI-Kompetenz und Co-Design:** PBL liegt vielen Interventionen zu [[ai-literacy|KI-Kompetenz]] und [[teacher-education|Lehrkräftebildung]] zugrunde, in denen Lernende KI-Werkzeuge oder -Ressourcen miterschaffen.
- **Studierende als Agentendesignende im Maßstab:** [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] ließen 345 [[undergraduate-education|Studierende]] in einem Software-Design-Kurs mit 700 Studierenden je einen [[conversational-ai|konversationellen Agenten]] bauen, der drei Designmuster einer Peer-Person erklärt — Teil A ein gerüstetes Dialogflow-CX-Tutorial, Teil B eine offene Designaufgabe. Die Offenheit war das stärkste positive Thema (22,3%), während unklare Instruktionen die negativen anführten (23,7%), und wahrgenommenes Lernen korrelierte nur bescheiden mit Quizwerten (r = 0,161–0,315). Die Designlektion für PBL: Von Studierenden geschaffene Artefakte können die Eigentumsvorteile selbst-gekippter Klassenzimmer in KI-Werkzeug-Kontexte tragen, aber die explorative Evidenz ohne Kontrollgruppe stützt Engagementbehauptungen, nicht kausale Überlegenheit.
- **Von KI-Agenten unterstütztes Software-PBL:** [[spec-driven-development-ai-agents-sdpbl-2026|Tanaka et al. (2026)]] betteten Spec-Driven Development mit [[agentic-ai|KI-Agenten]] in einen teambasierten Software-PBL-Kurs im Bachelorstudium ein und strukturierten Projekte in die Phasen Untersuchung, Planung, Umsetzung und Review, gepaart mit von der Lehrkraft durchgeführten Verständniskontrollen.
- **Immersive VR-Studios mit eingebettetem Teaching Agent:** [[ai-ive-pbl-vocational-design-creativity-2026|Jin et al. (2026)]] spezifizieren das Modell **AI-IVE-PBL** für die [[vocational-education|beruflichen]] [[design-education|Designausbildung]] und koppeln PBL mit einer KI-gestützten immersiven virtuellen Umgebung ([[virtual-and-augmented-reality|VR]]-Headsets plus ein [[llm|LLM]]-gestütztes Teaching Assistant). PBLs übliche Einschränkungen für Lernende im Berufsbereich — begrenzte Ausstattung, schwer reproduzierbare Szenarien, verzögertes [[scaffolding|Scaffolding]] durch die Lehrkraft — werden von Immersion plus einem Agenten in der Sitzung aufgefangen, und das Modell ist als fünfphasige Schleife (Entdecken, Vorstellen, Modellieren, Kommunizieren, Verfeinern) angelegt, mit je einem benannten Akteur und Artefakt pro Phase, getragen von anhaltendem ideenentwickelndem Diskurs. In einem zwölfwöchigen Quasi-Experiment (n = 63) erhöhte die Bedingung die Designfähigkeit und die kreative Fähigkeit und hob kognitives und verhaltensbezogenes [[student-engagement|Engagement]], während sie die ideelle Neuheit (innovatives Denken) und affektives Engagement unverändert ließ — eine Erinnerung daran, dass sich der designspezifische und der ideelle Teil des Werts eines Projekts nicht gemeinsam bewegen.
- **Stören Sie den Plan, um Verständnis zu prüfen.** In einem 96-stündigen Kurs zu Softwareentwicklungsmanagement führen Lehrende bei jeder Sprint-Demo eine unangekündigte Anforderung ein, mit der Begründung, dass ein Team, das einen Kurswechsel in den verbleibenden Sprints nicht aufnehmen kann, die Architektur seines [[agentic-ai|Agenten]] nicht verstanden hat. Die Autoren nennen die Änderungsanfrage eines ihrer wirksamsten Instrumente: Ein lauffähiges System zu erzeugen ist einfach, es um eine plötzliche Umfangsänderung herum zu refaktorieren nicht. Die Prüfung wird vom Sprintrhythmus selbst getragen statt nach Fertigstellung des Artefakts einmal ergänzt, sodass ein Team ihr siebenmal vor der Abschlussverteidigung begegnet ([[fontela-schenone-ai-tools-software-development-management-2026|Fontela und Schenone, 2026]]).

PBL verbindet sich mit [[active-learning|aktivem Lernen]], [[experiential-learning|erfahrungsbasiertem Lernen]], [[collaborative-learning|kollaborativem Lernen]], [[educational-robotics|Bildungsrobotik]], [[game-based-learning|spielbasiertem Lernen]], [[computational-thinking|computational thinking]] und der Pädagogik für [[higher-ed|Hochschulbildung]]/[[k-12|K-12]].

- **PBL unterstützt KI-gestütztes Robotiklernen.** [[educational-robotics-pathways-2026|Pathways-Forschung]] zeigt, dass projektbasierte Robotik-+KI-Curricula [[secondary-education|Schülerinnen und Schüler der Oberstufe]] durch Teilhabe an realer Praxis, Gestaltung und verspieltem kreativem Ausdruck lernen lassen.

## PBL in Kursen zur KI-Kompetenz

- **PBL in Kursen zur KI-Kompetenz messen.** Zhu und Kong (2026) entwickelten und validierten eine Skala für projektbasiertes KI-Lernen (AI-PBLS), die in den Erfahrungen von Sekundarstufen- und Universitätsstudierenden in Hongkong gründet, und nutzten sie, um zu zeigen, dass wahrgenommenes PBL die Zufriedenheit mit Kursen zur KI-Kompetenz durch die vermittelnden Mechanismen von Empowerment im KI-[[problem-solving|Problemlösen]] und im KI-[[ethics|ethischen]] Bewusstsein fördert. Die Skala bietet [[research-methods-aied|Forschenden]] ein validiertes Instrument, und der Vermittlungsbefund stärkt das Argument für PBL als Vehikel, das Zuversicht und ethisches Schlussfolgern aufbaut — nicht nur Inhalt — in der [[ai-education|KI-Bildung]].

### PBL mit digitalem Storytelling im KI-Zeitalter

- Projektbasiertes Lernen, kombiniert mit [[storytelling-in-education|digitalem Storytelling]], bietet eine pädagogische Antwort auf [[generative-ai|generative KI]] in der Kunst- und Designbildung. Eine 15-wöchige eingebettete Fallstudie mit 426 Studierenden im Bachelorstudium implementierte ein PBL-DS-Rahmenwerk, in dem digitales Storytelling als primäre Methodik diente, damit Studierende lokales kulturelles Erbe in emotional resonante, [[multimodal|multimodale]] Narrative übersetzen und so die kreativen Fähigkeiten kultivieren, die KI fehlen.

## Implikationen für die Praxis

**Für Lehrende**

- Schreiben Sie die Aufgabenrahmung, bevor Sie das Werkzeug wählen. Offenheit war das stärkste positive Thema (22,3%) und unklare Instruktionen das stärkste negative (23,7%) — die Mehrdeutigkeit ist also die Stelle, an der PBL mit KI tatsächlich scheitert.
- Bewerten Sie Lernen getrennt von Zufriedenheit. Wahrgenommenes Lernen korrelierte nur mit r = 0,161–0,315 mit den Quizwerten, eine zufriedene Lerngruppe ist also kein gemessenes Lernergebnis.
- Prüfen Sie den allgemeinen Chatbot, bevor Sie zur angepassten Plattform greifen. Ein direkt genutzter allgemeiner Chatbot bündelte höher (g = 0,970) als Systeme, die in Kursplattformen, virtuelle Patientinnen und Patienten oder Agenten angepasst wurden (g = 0,455).
- Behandeln Sie g = 0,819 als Obergrenze. Eine PET-PEESE-Korrektur reduziert ihn, und 22 Studien mit 66 Effektstärken sind eine schmale Basis für eine Aussage über das Design.

**Für Entwicklerinnen und Entwickler**

- Der Moderationsbefund ist eine Produktwarnung: Einen Chatbot in eine maßgeschneiderte Umgebung zu integrieren ging mit einem *kleineren* gebündelten Effekt einher. Weisen Sie nach, dass die Anpassung Lernwert hinzufügt und nicht nur vermutete Bequemlichkeit.
- Wenn Sie ein PBL-Modul ausliefern, ist die Instruktionsebene das Merkmal, das den Erfolg trägt, nicht das Modell.

## Verbreitete Fehlvorstellungen

- **„Der Effekt von PBL ist groß, also ist PBL mit KI zuverlässig groß."** Die einzige dreistufige Metaanalyse dieser Paarung bündelt **22 kontrollierte Studien (66 Effektstärken)** und schätzt einen großen Effekt, **g = 0,819, 95% CI [0,655, 0,983]** — aber eine PET-PEESE-Korrektur reduziert ihn, und die Schätzung beschreibt die gebündelten Studien und nicht das Design im Allgemeinen.
- **„Das Werkzeug anzupassen verbessert das Ergebnis."** Der Werkzeugtyp moderierte den Effekt signifikant (**QM = 14,301, p < 0,001**), und die Richtung ist kontraintuitiv: Ein **direkt genutzter allgemeiner Chatbot bündelte höher (g = 0,970)** als Systeme, die **in Kursplattformen, virtuelle Patientinnen und Patienten oder Agenten angepasst wurden (g = 0,455)**. Das bloße Werkzeug übertraf das eigens entwickelte, was dagegen spricht, anzunehmen, dass maßgeschneiderte Produkte der bessere Kauf sind.
- **„Für Studierende ist die Offenheit das Schwierige."** In den Daten zur Studierendenwahrnehmung war **Offenheit das stärkste positive Thema (22,3%)**, während **unklare Instruktionen die Negativthemen anführten (23,7%)**. Die Studierenden begrüßten die Freiheit und beanstandeten die Mehrdeutigkeit — eine Unterscheidung, die zählt, weil die Abhilfe eine andere ist: klarere Aufgabenrahmung, nicht weniger offene Arbeit.
- **„Studierende, denen es Freude machte, lernten mehr."** Wahrgenommenes Lernen korrelierte nur **moderat mit Quizwerten (r = 0,161–0,315)**. Zufriedenheit und gemessenes Lernen hängen hier nur schwach zusammen, eine positive PBL-Evaluation ist also für sich genommen kein Beleg dafür, dass die Lernziele erreicht wurden.
