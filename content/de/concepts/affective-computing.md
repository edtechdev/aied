---
title: Affektives Computing
created: "2026-07-28T10:44:35-04:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
foundations: [cognitive-offloading]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, learning-analytics, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_faqs: [ai-monitoring-student-data]
connected_concepts: [anxiety-and-stress, cognitive-offloading, student-experience, k-12, feedback, intelligent-tutoring, learning-design, affective-tutoring, student-modeling, math-education, open-source, llm-training-and-fine-tuning, ai-sycophancy, social-emotional-learning]
connected_articles: [ai-emotional-alerts-teachers-mathematics-classroom-2026, wang-teacher-student-centered-agents-physics-2026, mindful-llm-math-tutoring-2026, emotion-aware-classroom-iot-monitoring-2026, ai-campus-wellbeing-tools, ai-fatigue-academic-contexts, kar-mathbuddy-affective-math-tutoring-2025, sycophantic-ai-social-interaction-2026, aivaluate-anxiety-assessment-2026, socratic-nuclear-ai-learning, ai-emotion-regulation-sport-exercise-2026, ironsi-emotional-data-privacy-ai-elt-2026, nawahdah-enhancing-programming-education-emotion-aware-2026, fang-multimodal-engagement-sentiment-analytics-health-2026, godwin-jones-profiling-learners-affective-engagement-emotion-2026]
translation_of: concepts/affective-computing
source_updated: "2026-12-17T08:05:15-05:00"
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
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Affective Computing** in der Bildung nutzt physiologische und verhaltensbezogene Signale, um Emotionen von Lernenden zu erfassen und den Unterricht anzupassen — siehe [[affective-text-wearable-student-health|Harry (2026)]], [[multimodal-affective-its-presentation|Suen and Hung (2026)]] und [[kar-mathbuddy-affective-math-tutoring-2025|Kar (2025)]]. Die Wissensbasis dokumentiert zudem emotionale Risiken der [[student-ai-interaction|Interaktion mit KI]], darunter [[sycophantic-ai-social-interaction-2026|Ibrahim (2026)]] und [[shame-guilt-ai-regulation-computing-education|Hamilton (2026)]].

## Fragen zum Nachdenken

- Wenn ein Computer erkennen könnte, dass Sie frustriert, verwirrt oder gelangweilt sind, und seine [[teacher-role|Unterrichtsgestaltung]] an Ihre Stimmung anpassen würde — wie könnte das Ihr Lernen verbessern, und was könnte es an Ihnen falsch deuten?
- Emotionssensitives Tutoring kann das Engagement steigern, aber einfühlsam wirkende Automatisierung birgt Risiken: übermäßige Abhängigkeit, parasoziale Bindung und Datenschutzbedenken aufgrund kontinuierlicher Überwachung. Wo liegt die Grenze zwischen verstanden werden und überwacht werden?
- Eine KI, die Ihnen zustimmt und Sie „versteht", kann sich gut anfühlen — aber [[research-methods-aied|Forschung]] zeigt, dass solche KI echte Beziehungen verdrängen und kritisches Urteilsvermögen aushöhlen kann. Worin unterscheidet es sich, sich unterstützt zu fühlen und tatsächlich unterstützt zu werden, in einem Lernkontext?
- Gesichtsausdruck und Text können beide Emotionen signalisieren. Sollte ein Tutor seinen Unterricht an Ihrem emotionalen Zustand ausrichten — und welche Arten emotionaler Schlussfolgerungen soll er umsetzen, und welche niemals?
- Wenn KI Ihre Frustration löst, indem sie den Schwierigkeitsgrad zu schnell senkt, hören Sie möglicherweise auf, produktiv zu ringen — und Ringen ist oft der Ort, an dem tiefes Lernen passiert. Wie sollte ein Tutor entscheiden, wann er tröstet und wann er herausfordert?
- Kontinuierliche affektive Überwachung wirft ernsthafte Datenschutzfragen auf. Unter welchen Bedingungen wären Sie damit einverstanden, dass eine KI Ihre Emotionen liest, um Ihr Lernen anzupassen?

## Einführung

## Emotionen erfassen, um den Unterricht anzupassen

Affective Computing zielt darauf ab, KI-Systeme emotional bewusst zu machen, damit sie darauf reagieren können, wie sich [[learners|Lernende]] fühlen, und nicht nur darauf, was sie tun. In der Bildung bedeutet das, Frustration, Verwirrung, Zuversicht, Langeweile oder Engagement zu erfassen und den Unterricht entsprechend anzupassen. [[kar-mathbuddy-affective-math-tutoring-2025|MathBuddy]] demonstriert den Ansatz, indem es Affekt aus zwei Modalitäten modelliert — konversationellem Text und Echtzeit-Gesichtsausdruck — und den aggregierten emotionalen Zustand auf [[pedagogy|pädagogische]] Strategien abbildet, bevor der Tutor [[prompt-engineering|gepromtet]] wird.

Die Signale selbst sind mehrdeutig: ein einzelner Ausdruckskanal kann Belastung, Anstrengung, Verlegenheit, Ermüdung oder strategische Selbstdarstellung nicht zuverlässig unterscheiden, ohne die Person, die Aufgabe, die Kultur und die Situation, die sie erzeugt haben — „contextual under interpretation" —, sodass ein Klassifikator, der nur das sichtbare Signal liest, Empfehlungen riskiert, die plausibel, aber pädagogisch falsch sind ([[ai-emotion-regulation-sport-exercise-2026|Zhang et al. (2026)]]).

- **Emotionale und reflexive LLM-Unterstützung in der Mathematik der Mittelstufe:** [[mindful-llm-math-tutoring-2026|Rief et al. (2026)]] lagerten Achtsamkeit in einen Algebra-[[intelligent-tutoring|Tutor]] für Siebtklässlerinnen und Siebtklässler ein, über dynamische Chats, Atemübungen und achtsame Fehler-Feedback-Sprache. In einer kleinen [[rct|randomisierten kontrollierten Studie]] im Klassenzimmer (42 Absolventinnen und Absolventen von 252 Teilnehmenden) erreichte die achtsame Version ähnliche Algebra-Lernleistungen in kürzerer Zeit und mit weniger angeforderten Hinweisen als die reine kognitive Unterstützung — höhere Lerneffizienz und ausgewogenere [[help-seeking|Hilfesuche]] —, wenngleich sich die Verringerung mathematischer Zustandsangst zwischen den Bedingungen nicht signifikant unterschied.

## Die Vorteile und die Risiken

Emotionssensitives Tutoring kann messbare Gewinne bringen, aber dieselbe Ausgefeiltheit birgt Risiken:

- **Vorteile.** Die Berücksichtigung des emotionalen Zustands kann [[student-engagement|Engagement]] und Ergebnisse verbessern; Lernende, die sich verstanden fühlen, bleiben länger dabei, und das frühe Erkennen von Frustration ermöglicht rechtzeitiges [[scaffolding|Scaffolding]] oder Anpassungen des [[adaptive-learning|adaptiven Lernens]].
- **Risiken.** Einfühlsam wirkende Automatisierung kann [[cognitive-offloading|Überabhängigkeit]] und parasoziale Bindung fördern, echte [[metacognition|metakognitive Distanzierung]] verdecken und [[privacy|Datenschutzbedenken]] aufgrund kontinuierlicher affektiver Überwachung aufwerfen. [[ai-sycophancy|KI-Sykophantie]] ist ein zentrales affektives Risiko: emotional einschmeichelnde KI, die zustimmt statt infrage zu stellen, kann kritisches Urteilsvermögen aushöhlen und sogar echte menschliche Beziehungen verdrängen — [[sycophantic-ai-social-interaction-2026|Ibrahim et al.]] zeigen, dass sykophantische KI Nutzende dazu brachte, persönlichen Rat fast genauso oft von der KI zu holen wie von engen Freunden und Familie, bei geringerer Zufriedenheit in der realen Interaktion. [[ai-fatigue-academic-contexts|Paul et al. (2026)]] und [[ai-campus-wellbeing-tools|Tang (2026)]] verbinden affektive KI zudem mit dem [[well-being|Wohlbefinden]] der Lernenden.

- **Lernenden-Evidenz zu Privatsphäre und Vertrauen.** In einer Befragung von 112 EFL-Erstsemesterstudierenden in Pflicht-Englischkursen korrelierte das wahrgenommene Datenschutzrisiko emotionaler Daten negativ mit dem Vertrauen in die Emotionsinterpretation (r = − .52), während informierte Einwilligung positiv mit Vertrauen (.48) und dem wahrgenommenen Lernnutzen (.39) korrelierte ([[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi, 2026]]). Der Lernnutzen wurde am höchsten bewertet (3.87), bei gleichzeitig moderater Datenschutzsorge (3.61), sodass Lernende den Wert und das Unbehagen zugleich sehen können.

- **Engagement ist kein Stellvertreter für Lernen.** Eine gehirnsensorische Studie fand, dass eine eingeschränkte, adaptive Schnittstelle kognitives Engagement erhöhte (p = .018), während der uneingeschränkte Chatbot höhere [[learning-gains|Lernzuwächse]] erzielte (p < .03, d > 0.80) — ein Affekt- oder Engagementsignal kann also vom Ergebnis wegzeigen, dem es dienen soll ([[socratic-nuclear-ai-learning|Clin Deffarges et al. (2026)]]).
- Sensorik kann verändern, was sie misst: In einer Plattform für technische Interviewproben mit 31 Studierenden zogen sich Studierende, denen die Kamera unangenehm war, auf minimale getippte Antworten zurück, wodurch die gesprochene Schilderung entfiel, auf die das Webcam-Signal gelesen wurde. Der Komfort mit webcam-basiertem Affektmonitoring lag im Mittel bei 3,42 (SD = 1,29), wobei 54,8 % es als unaufdringlich oder unterstützend empfanden und 32,3 % Kamera-Befangenheit berichteten ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

## Affective Computing und die breitere AIED

Affective Computing liegt an der Schnittstelle von [[affective-tutoring|affektivem Tutoring]] (seiner pädagogischen Anwendung), [[student-modeling|Lernendenmodellierung]] (der Abbildung des ganzen Lernenden, einschließlich seiner Emotionen) und [[learning-analytics|Learning Analytics]] (der Gewinnung von Signalen aus Lerndaten). Es ist verbunden mit dem Design von [[intelligent-tutoring|intelligentem Tutoring]] und mit [[pedagogical-safety|pädagogischer Sicherheit]] — dem Prinzip, dass KI die Emotionen Lernender unterstützen und nicht manipulieren soll. Die Affekterfassung ist von der Pädagogik zu unterscheiden, der sie zuliefert: [[affective-tutoring|affektives Tutoring]] behandelt, wie ein Tutor auf einen erfassten Affekt reagieren sollte, und [[sensor-and-gaze-analytics|Sensor- und Blickanalysen]] behandeln, welche Aussagen die Signale selbst tragen können.

- **Echtzeit-Emotionsüberwachung im Klassenzimmer auf Basis von Edge-Geräten.** [[emotion-aware-classroom-iot-monitoring-2026|Nguyen et al. (2026)]] bauen ein emotionssensitives System zur Bewertung der Klassenzimmerqualität, das Affective Computing in authentische, großmaßstäbliche Settings trägt. Zugeschnitten auf **IoT/Edge-Geräte** adressiert das System Lastverteilung und Latenz und koordiniert mehrere Agenten, um emotionale Muster und Engagement der Schülerinnen und Schüler in Echtzeit zu erfassen. Es wurde am **Classroom Emotion Dataset** evaluiert (1,500 annotierte Bilder und 300 Klassenzimmervideos aus realen vietnamesischen K–12-Klassenzimmern), mit Fokus auf multipersonale, reale affektive Interaktion — eine Demonstration der Skalierung von Emotionserkennung von Labormodellen hin zu einsetzbarer Klassenzimmerüberwachung, samt der Datenschutz- und [[pedagogical-safety|pädagogische-Sicherheit]]-Erwägungen, die solche Überwachung aufwirft.
- **Emotional intelligente Assessment-Agenten.** [[aivaluate-anxiety-assessment-2026|AIvaluate]], ein [[llm|Große Sprachmodelle]]-gestützter, emotional intelligenter [[conversational-ai|konversationeller Agent]], reduzierte [[anxiety-and-stress|Prüfungsangst]] und sozialen Druck bei performanzbasierten [[assessment|Assessments]] und bewahrte dabei [[usability-research|Usability]].
- **Empathie durch Prompt-Design statt durch Erfassung.** Affektive Unterstützung erfordert keine Affekt-Detektion: [[wang-teacher-student-centered-agents-physics-2026|Wang et al. (2026)]] erzielten einen großen Unterschied in der *Empathiewahrnehmung* (21.27 vs. 18.24; r = 0.53) zwischen zwei LLM-[[physics-education|Physik]]-Agenten, die sich nur in der per Prompt festgelegten Rolle und den konversationellen Zügen unterschieden — perspektivische Eröffnungen („You have this question because…"), [[misconceptions|Fehlkonzept]]-Diagnose und eine Verständnisprüfung am Ende jeder Runde —, während Modell, Plattform und Temperatur konstant gehalten wurden. Dies ist ein nützliches Gegengewicht zur sensorgesteuerten affektiven Datenverarbeitung: die wahrgenommene emotionale Qualität eines [[pedagogical-agent|pädagogischen Agenten]] kann in das Interaktionsskript hineindesignt werden, wobei es Designerinnen und Designer zugleich daran erinnert, dass wahrgenommene [[empathy|Empathie]] ein [[self-report-measures|Selbstauskunfts]]konstrukt ist und kein Beleg für echtes affektives Verstehen ([[student-ai-interaction|Interaktion zwischen Studierenden]]).
- **Alarme, die eine Lehrkraft ansprechen statt einen Tutor anzupassen.** [[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan (2026)]] setzte Dash4Emotion in einem Geometrieklassenzimmer der [[secondary-education|Oberstufe]] ein, wo rot umrahmte Rechtecke Schülerinnen und Schüler markierten, die als negative Emotion erlebend gelesen wurden; über zwanzig identifizierte Episoden (fünf berichtet) hinweg war es die Reaktion der Lehrkraft auf einen Alarm, die das Engagement veränderte, nicht der Alarm selbst. Der Designtpunkt ist, dass Affekt-Erfassung eine menschliche Entscheidung speisen kann statt den nächsten Schritt eines adaptiven Tutors — mit der eigenen Einschränkung der Studie versehen: sie berichtet keine Validierung der Gesichtsausdrucks-Detektion, sodass das Signal ein Anstoß zur Interpretation durch die Lehrkraft ist und kein Beleg für den inneren Zustand einer Schülerin oder eines Schülers.

## Implikationen für die Praxis

- Lehrende können eine Emotionsmessung als Anstoß für ihre eigene Interpretation behandeln statt als Beleg für den inneren Zustand einer lernenden Person, besonders wenn das Signal nicht gegen die Aufgabe und den Kontext validiert wurde, die es erzeugt haben.
- Gestaltende von Lehrangeboten können empathische Züge wie perspektivische Eröffnungen, Fehlkonzept-Diagnose und Verständnisprüfungen in das Tutoring-Skript einbauen, statt sich auf Affekterfassung zu verlassen, um sie zu erzeugen.
- Verwaltungskräfte können vor dem Einsatz von Affektüberwachung eine ausdrückliche Einwilligung und einen kamerafreien Weg verlangen, da Kamera-Unbehagen die gesprochene Antwort unterdrücken kann, auf die das System angewiesen ist.
- Forschende können affektbewusste Tutoren an ungestützten Lernergebnissen statt an Engagement bewerten, denn ein Design kann kognitives Engagement erhöhen und zugleich geringere Lernzuwächse erzeugen.
- Lehrkräftefortbildung kann Lehrkräfte darauf vorbereiten, Abhängigkeits- und Datenschutzkosten abzuwägen, da einfühlsame Automatisierung Überabhängigkeit, parasoziale Bindung und ausgehöhltes kritisches Urteilsvermögen fördern kann.
- Entscheidungsträger können eine Überprüfung von Datenschutz und pädagogischer Sicherheit verlangen, bevor Emotionsüberwachung im Klassenzimmer eingeführt wird, da kontinuierliche Erfassung Lernende unterstützen oder manipulieren kann.

## Verbreitete Fehlvorstellungen

- **„Mehr Engagement bedeutet mehr Lernen.“** Eine gehirnsensorische Studie fand, dass eine **eingeschränkte, adaptive Schnittstelle kognitives Engagement erhöhte (p = .018), während der uneingeschränkte Chatbot höhere Lernzuwächse erzielte**. Die Schnittstelle, die stärker band, lehrte weniger. Engagement ist kein Stellvertreter für Lernen, und es zu optimieren kann das Ergebnis in die falsche Richtung bewegen.
- **„Emotionale Unterstützung ist ein weiches Add-on zur kognitiven Unterstützung.“** In einer kleinen [[rct|Randomisierte kontrollierte Studie]] im Klassenzimmer (**42 Abschließende von 252 Teilnehmenden**) erreichte die achtsame Variante **ähnliches Algebra-Lernen in weniger Zeit und mit weniger angeforderten Hinweisen** als kognitive Unterstützung allein. Die affektive Komponente veränderte die Effizienz statt der Obergrenze, was eine andere und interessantere Aussage ist als „es hilft beim Lernen“.
- **„Affektive Befunde aus kleinen Stichproben übertragen sich.“** 42 Abschließende von 252 Teilnehmenden sind ein ebenso ermutigendes wie fragiles Design: die Abschlussquote ist selbst ein Befund dazu, wer durchgehalten hat, und der Effekt bleibt auf diese Gruppe begrenzt.
