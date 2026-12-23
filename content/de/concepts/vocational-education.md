---
title: "Berufliche Aus- und Weiterbildung"
created: "2026-09-17T14:04:23-04:00"
updated: "2026-12-17T15:49:21-05:00"
source_updated: "2026-12-15T17:05:00-05:00"
translation_of: concepts/vocational-education
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
type: concept
technology: [human-in-the-loop-ai, intelligent-tutoring, simulation]
assessment: [authentic-assessment]
pedagogy: [career-development-and-readiness, professional-training]
discipline: [vocational education]
audience: [instructors, curriculum designers, institutions]
level: [adult learning, higher ed]
confidence: high
connected_resources: [unesco-2026-integrating-ai-in-tvet-guide]
connected_concepts: [professional-training, adult-learning, higher-ed, career-development-and-readiness, simulation, authentic-assessment, intelligent-tutoring, human-in-the-loop-ai, cognitive-offloading, self-efficacy]
connected_articles: [wang-legacy-curriculum-ai-cte-renewal-2026, ai-vocational-education-training-review, ai-ive-pbl-vocational-design-creativity-2026, ai-supported-oral-assessment-tvet-2026, ai-pedagogical-accompaniment-amico, ai-autonomous-learning-accomplishment-2026, astra-atco-training-simulator, crewscaler-ai-upskilling-framework, genai-xr-architectural-design-education-2026, huang-ai-literacy-vocational-problem-solving-2026, cao-ai-curriculum-reform-vocational-2026, setiyawan-understanding-pre-service-vocational-teachers-2026, ying-mediated-feedback-gamified-programming-education-2026, yang-use-artificial-intelligence-higher-vocational-2026, weil-vocational-education-ai-literacy-challenges-2026]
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
contributors: [editor]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Berufliche Aus- und Weiterbildung** (VET) – das Segment der Bildung, das Menschen auf benannte Berufe, Handwerke und technische Rollen vorbereitet, organisiert rund um praxisnahe Kompetenz statt um disziplinäres Wissen. Wo arbeitsplatznahes Lernen das [[lifelong-learning|Upskilling]] bereits Beschäftigter beschreibt, umfasst VET auch die Erstvorbereitung auf einen Beruf; wo [[higher-ed|Hochschulbildung]] das Studium mit Abschluss benennt, ist VET oft ohne Abschluss und durch nationale Qualifikationsrahmen gerahmt. Seine definierenden Merkmale sind, dass Lernende danach bewertet werden, was sie mit Geräten tun können, dass Instruktion nahe der Werkstatt, dem [[simulation|Simulator]] oder der Baustelle stattfindet, und dass die menschlichen Trainer, die praktische Instruktion tragen, häufig die bindende Einschränkung sind. In der KI-Forschung tritt VET sowohl als eigenständige [[learners|Lernendenpopulation]] auf – eine, deren akademisches Vertrauen an demonstrierter Fähigkeit und beruflicher Identität hängt – als auch als eigenständige Evidenzbasis, dünner und fragmentierter als die Literatur zu Schule oder Universität.

## Fragen zum Nachdenken

- Wenn eine Qualifikation bescheinigt, was ein Lernender kann: Wie viel KI-assistiertes Lernen zählt als authentische Praxis, und wie viel ersetzt die Wiederholung, die Kompetenz aufbaut?
- Was geht verloren, wenn ein [[agentic-ai|KI-Agent]] das Gegenüber – Patient, Pilot, Auftraggeber – rollenspielt, das ein menschlicher Trainer früher spielte? Welche Urteile kann ein synthetisches Gegenüber nicht modellieren?
- [[oral-assessment|Mündliches Assessment]] skaliert schlecht mit der Klassengröße. Wenn KI Evidenz zutage fördert, aber nicht urteilt: Welche Teile der [[assessment|Assessmentkapazität]] werden entlastet, und welche werden bloß zur [[teacher-role|Lehrkraft]] verlagert?
- Keine Studie in der Evidenzbasis zu KI in der VET spielt an einem Arbeitsplatz, obwohl VET durch arbeitsbasiertes Lernen definiert ist. Was würde glaubwürdige Forschung dort, wo das Lernen geschieht, erfordern?
- Der EU AI Act behandelt KI, die Lernergebnisse in der beruflichen Bildung bewertet, als hochriskant, während manche Rechtsordnungen gar keinen Rahmen haben. Sollte die Beschaffung dem strengsten verfügbaren Standard folgen?

## Einführung

Berufliche Aus- und Weiterbildung bereitet Menschen auf bestimmte Berufe vor – Kfz-Mechanikerinnen und -Mechaniker, Fluglotsinnen und Fluglotsen, Innenarchitektinnen und -architekten, Pflegekräfte –, und ihre Währung ist demonstrierte Kompetenz statt angesammelte Leistungspunkte. Assessment tendiert zu Leistungsbewertung, Instruktion ist an Geräte gebunden, und die qualifizierten Trainer, die Praxis betreuen, sind knapp.

Seine Nachbarn in dieser Wissensbasis unterscheiden sich vor allem im Umfang. [[professional-training|Berufliche Weiterbildung]] deckt arbeitsplatz- und unternehmensbezogenes Upskilling ab, überwiegend für bereits Beschäftigte; VET deckt auch erstmalige berufliche Vorbereitung ab. [[adult-learning|Erwachsenenbildung]] benennt Lernendenmerkmale statt Berufsspezifität. [[higher-ed|Hochschulbildung]] benennt Studium mit Abschlussvergabe, wohingegen viel VET durch Qualifikationsrahmen wie die Unit-Standards der NZQA oder den EQR organisiert ist. [[stem-education|STEM-Bildung]] und VET überlappen in technischen Domänen, doch STEM-Bildung zielt auf konzeptuelles Verständnis, während VET auf nutzbare Verfahren zielt. [[career-development-and-readiness|Berufsvorbereitung und Berufsfähigkeit]] benennen die Beschäftigungsfähigkeitsdispositionen, nach denen VET-Programme beurteilt werden; VET benennt das Instruktionssystem, das für deren Hervorbringung zur Verantwortung gezogen wird.

Was an KI in der VET charakteristisch ist, ist eine Lücke zwischen dem, was der Sektor vorgibt zu wollen, und dem, was er baut: [[constructivist|Konstruktivistische Theorie]] wird weithin vertreten, während behavioristische Drill-and-Practice-Systeme dominieren und Designs für [[agency|Lernendenhandlungsfähigkeit]] selten bleiben. Die wiederkehrende Designfrage ist nicht, ob KI Instruktion liefern kann, sondern ob sie die Teile beruflichen Lernens absorbieren kann, die teuer zu besetzen sind – realistische Szenarien, zeitnahes [[feedback|Feedback]], rollenspielende Gegenüber, mündliche Evidenz –, ohne die Praxis zu verdrängen, die Kompetenz erzeugt.

Ein Curriculum, das jeweils dem folgt, was das Werkzeug gerade leistet, riskiert, das Handwerk zu [[deskilling|dequalifizieren]], das es modernisieren will.

## Wie KI in der beruflichen Aus- und Weiterbildung auftritt

- **Eine junge, fragmentierte und geografisch konzentrierte Evidenzbasis.** Der erste [[meta-analysis-systematic-review|systematische Review]] zu KI in der VET ([[ai-vocational-education-training-review|Deutscher et al., 2026]]) identifizierte 26 empirische Studien, veröffentlicht 2015–2026 über ERIC, Web of Science und Elicit unter PRISMA-Richtlinien: neun technisch-domänenbezogen, neun domänenübergreifend, fünf in Betriebswirtschaft und drei in Gesundheit. Die Settings waren sechs im Klassenzimmer, acht online, vier gemischt und acht simulationsbasiert — und keine an einem Arbeitsplatz, trotz des arbeitsbasierten Charakters der VET. Siebzehn der 26 stammten aus Asien; nur neun Studien teilten mindestens eine Referenz, und keine zitierte die andere. Fünf waren randomisierte Experimente und 21 nutzten präexperimentelle oder quasi-experimentelle Designs, die überwiegend Ergebnisse unmittelbar nach der Intervention maßen, und nur drei gaben Lernenden eine aktive Rolle in einem KI-ermächtigten Design. Die Autoren warnen vor einer pädagogischen „Turing-Falle“ — KI zu nutzen, um menschliche Instruktion zu replizieren statt [[human-in-the-loop-ai|menschliches Urteil]] zu verstärken — und fordern Fehlerfälle und Randbedingungen anstelle der vorherrschenden Erfolgserzählung.
- **Simulation absorbiert die knappe Rollenspielerin.** [[astra-atco-training-simulator|Chew et al. (2026)]] adressiert eine Kapazitätseinschränkung im Training der Flugverkehrskontrolle: *simpilots*, spezialisierte menschliche Trainer, die in einem simulierten Luftraum sowohl Piloten als auch Lotsen spielen. ASTRA ersetzt autonome [[llm|LLM]]-getriebene Sim-Piloten, bewahrt die Szenarienkomplexität und beseitigt den Personalengpass, was [[adaptive-learning|adaptive]] Praxis im großen Maßstab ermöglicht. Es ist eine Systembeschreibung statt eines Wirksamkeitsversuchs, benennt aber einen Mechanismus, der sich über KI in der VET wiederholt: Wo der knappe Input ein qualifizierter Mensch ist, der ein Gegenüber spielt, kann ein Agent die Rolle halten und die Praxis sich ausdehnen lassen.
- **Immersive, agentenunterstützte Projektarbeit kann Designfähigkeit heben — selektiv.** [[ai-ive-pbl-vocational-design-creativity-2026|Jin et al., 2027]] spezifiziert AI-IVE-PBL, ein vierdimensionales, fünfphasiges Modell (Entdeckung, Visionierung, Modellierung, Kommunikation, Verfeinerung), durchgeführt in VR mit einem LLM-gestützten digitalen menschlichen Assistenten in einem Kurs für Innengestaltung im ersten Jahr an einem chinesischen Berufscollege. In einem zwölfwöchigen Zweigruppen-Quasiexperiment (63 gültige Antworten; 31 gegenüber 32) erzielte die immersive Agentenbedingung unter ANCOVA höhere Werte bei Designfähigkeit (η²p = 0,138) und [[creativity|kreativer]] Fähigkeit (η²p = 0,111). Kognitives Engagement lag bei d = 0,90, [[student-engagement|verhaltensbezogenes Engagement]] bei d = 0,75, [[motivation|Motivation]] bei d = 0,74, Zufriedenheit bei d = 0,69, und die [[cognitive-load-theory|kognitive Last]] war niedriger (d = −0,52). Innovatives Denken und affektives Engagement erreichten keine Signifikanz, was die Autoren kurzfristigen Obergrenzen bei eingefahrenen kognitiven Mustern zuschreiben. Jedes Ergebnis ist [[self-report-measures|Selbstauskunft]], ohne Designartefakte oder Expertenbewertungen. Gegen [[genai-xr-architectural-design-education-2026|Xiao et al. (2026)]] gelesen, wo eine [[generative-ai|GenAI]]-plus-XR-Pipeline sinkende Design[[self-efficacy|selbstwirksamkeit]] und keinen Vorteil in einem blinden Expertengremium erzeugte, sieht der Unterschied weniger nach Hardware aus als danach, wer die Phasenstruktur und die [[rubrics|Rubrik]] hält.
- **Ein gestuftes Protokoll lässt den ersten Versuch ohne Hilfe.** Tukeyev, Rysbek und Mansurova (2026) pilotierten in einem Berufskolleg mit 22 gematchten Studierenden eine kasachischsprachige Programmiersequenz, die einen unassistierten Versuch, die kritische Prüfung des Codes eines LLM und den unabhängigen [[transfer-of-learning|Transfer]] auf eine neue Aufgabe anordnete ([[kazakh-programming-education-genai-2026|Tukeyev, Rysbek & Mansurova, 2026]]). Die offiziell erfassten Werte stiegen um 2,50 Punkte, doch die Zeiträume umfassten verschiedene Module und es gab keine parallele Kontrolle, sodass die Autoren das Ergebnis als Machbarkeitsbeleg und nicht als Effekt darstellen.

- **Assessment ist, wo das Authentizitätsproblem am schärfsten ist.** [[ai-supported-oral-assessment-tvet-2026|Adams, 2026]] dokumentiert AkoVoice, erprobt in vier Level-3-Kursen für Kfz-Technik und einem Level-3-Kurs für Ingenieurwesen, entworfen, damit KI Rubrikevidenz zutage fördert, während die menschliche beurteilende Person urteilt. Von 33 befragten Lernenden stimmten 21 (64%) zu, die Sprachaufgabe sei realistisch, und derselbe Anteil sagte, sie gebe einen klaren Weg, mitzuteilen, was sie wissen; niemand widersprach, dass Sprechen in Echtzeit besser zu diesem [[authentic-assessment|authentischen Assessment]] passe als ein schriftliches Portfolio. Wortanzahlen für identische Fragen variierten zwischen Lernenden um das Fünf- bis Achtfache, ohne die Genauigkeit bei faktenbasierten Fragen zu verbessern, und neun Lernende, die in 2 bis 13 Wörtern antworteten, wurden alle korrekt benotet, wobei die kürzeste zwei Wörter waren, „3500 kgs“, abgeglichen auf den Wert. Ein voller Zyklus aus Erfassung, Speicherung, KI-Urteilsentwurf und Lehrendenbericht lief offline auf einem Windows-Laptop mit 8 GB Grafikspeicher (Mistral 7B über Ollama, faster-whisper, Chatterbox) und bewertete bis zu 12 Lernende gleichzeitig in einer Werkstatt, in der Stahlrahmen WLAN besiegen, mit verschlüsselten und nach 90 Tagen gelöschten Aufzeichnungen. Das Papier hält fest, der EU AI Act behandle KI, die Lernergebnisse in der beruflichen Bildung bewertet, als hochriskant, während Neuseeland keinen sektorspezifischen TVET-Rahmen habe.
- **Begrenzte Begleitung statt Substitution.** [[ai-pedagogical-accompaniment-amico|Paolo (2026)]] argumentiert, der Wert von KI in technischen und beruflichen Settings hänge von verantwortlicher [[pedagogy|pädagogischer]] Vermittlung ab statt von Menschähnlichkeit. Sein Amico-Prototyp paart AmicoMio, ausgerichtet auf technische Klarheit und schrittweise Aufgabenanleitung, mit AmicoTuo, ausgerichtet auf reflexiven Dialog und mäeutisches Fragen. Das Designprinzip ist eine *relationale Brücke*: Interaktion bewusst temporär, gerichtet auf menschlichen Kontakt und begrenzt durch Schutzmechanismen, wobei Erwachsene die Mensch-im-Kommando-Verantwortung behalten. Exploratorische Pilotstudien (N = 30, Italien und China, 20 begrenzte Sitzungen) fanden, dass Teilnehmende das System als begrenztes Unterstützungswerkzeug behandelten, ohne berichtete Erwartung von Substitution oder Abhängigkeit.
- **KI-assistiertes Lernen trägt psychologische Kosten, wenn es Anstrengung ersetzt.** [[ai-autonomous-learning-accomplishment-2026|Wang et al. (2026)]] befragte 1.264 Berufscollege-Studierende in China unter Nutzung von Strukturgleichungsmodellierung und fand KI-assistiertes autonomes Lernen negativ assoziiert mit Härte (Engagement, Kontrolle, Herausforderung) und positiv assoziiert mit reduzierter akademischer Leistungserfüllung, einer Burnout-Dimension negativer [[self-assessment|Selbstbewertung]]. Härte vermittelte die Beziehung teilweise. Das Design ist querschnittlich, auf Selbstauskunft beruhend und auf eine einzige Einrichtung beschränkt, daher ist Kausalität nicht etabliert, doch die Rahmung zählt für die VET: Wo Vertrauen durch wiederholte Praxis aufgebaut wird, kann KI als Substitut sowohl die Disposition zum Durchhalten als auch das gefühlte Erleben von Meisterschaft reduzieren.
- **[[curriculum-design|Curriculum]]produktion beschleunigen, ohne Verifikation aufzugeben.** [[crewscaler-ai-upskilling-framework|Nguyen et al., 2026]] wendet KI über alle fünf Stufen beruflicher Weiterbildung an — Wissenserwerb, Inhaltsentwicklung, Review und Verifikation, [[intelligent-tutoring|Tutor-Coaching]] und Assessmententwicklung —, während Blaupausendesign, Fachreview und das Verfassen von [[misconceptions|Fehlvorstellungen]] bei Menschen bleiben. Seine externe Validierung umfasst NASBA-CPE-Akkreditierung, drei von drei Lernenden, die eine NVIDIA-Zertifizierungsprüfung nur unter Nutzung der eigenen Materialien des Rahmenwerks bestanden, und eine Aufgabenbank von 530 Fragen, verknüpft mit einem Blueprint von 53 Fähigkeiten. Es gehört hierher, weil es Verifikation als erstklassige Stufe behandelt: [[hallucination-risk|Halluzinations]]detektion ist in Bildungspipelines weitgehend abwesend, und das Papier berichtet, dass Standard-LLM-Tutoring nur 52–70% korrekte pädagogische Aktionen erreicht.
- **Wahrgenommene Unterstützung ist ein institutioneller Hebel, kein Defizit der Studierenden.** Unter 784 Studierenden an sechs chinesischen höheren Berufscolleges fanden [[huang-ai-literacy-vocational-problem-solving-2026|Huang et al. (2026)]], dass der Zusammenhang von [[ai-literacy|KI-Kompetenz]] mit selbstberichtetem [[problem-solving|komplexem Problemlösen]] (gesamt 0,480) mit wahrgenommener schulischer IKT-Unterstützung stärker wurde: Die bedingten indirekten Effekte stiegen von 0,117 auf 0,176 und von 0,038 auf 0,127.
- **Curriculum-Erneuerung als fortlaufende Pflicht, nicht als periodische Überprüfung.** [[wang-legacy-curriculum-ai-cte-renewal-2026|Wang (2026)]] identifiziert fünf interagierende Erneuerungsdimensionen — berufliche Transformation, Aktualität des Curriculums, Passung der Lehrkräftefähigkeiten, Programmarchitektur und externe Ausrichtung — und sechs Führungstests, um zu entscheiden, ob ein Kurs beibehalten, überarbeitet, integriert, ersetzt oder ausgemustert werden sollte.
- **Urteil statt Output als die berufliche Kompetenz.** KI-generierte Arbeit anhand beruflicher Kriterien zu bewerten — Genauigkeit, Standards, Compliance, Sicherheit — ist der Ort, an dem berufliche Kompetenz beobachtbar wird, und nicht das Artefakt selbst ([[zheng-ai-evaluative-judgement-vocational-2026|Zheng and Tang (2026)]]).

## Implikationen für die Praxis

**Für Lehrende**

- Behandeln Sie arbeitsplatzbasierte Studien als die fehlende Evidenz und legen Sie Ihre Pilotstudien so an, dass sie solche Studien einschließen; Zuwächse im Klassenzimmer sind notwendig, aber nicht hinreichend für eine berufliche Qualifikation.
- Rahmen Sie KI-Werkzeuge als begrenzte Ausstattung statt als Autorität. Die Pilotevidenz legt nahe, dass Lernende ihnen bereits so begegnen, und es lohnt sich, diese Rahmung explizit zu machen.
- Halten Sie Authentizitätsprüfungen von Validitätsprüfungen getrennt: Fragen Sie, welche berufliche Leistung die Aufgabe erfasst, nicht nur, ob die Lernenden sie realistisch fanden.

**Für Entwicklerinnen und Entwickler**

- Bauen Sie auf begrenzte, aufgabenbezogene Unterstützung mit einem klaren Ende, was dem entspricht, wie berufliche Lernende die Systeme in diesen Pilotstudien tatsächlich genutzt haben.
- Entwerfen Sie gegen die Variation am Arbeitsplatz — Ausstattung, Sicherheitsregeln, Interaktion mit Klientinnen und Klienten — statt gegen eine Laborkonfiguration, denn dort wird der Einsatz stattfinden.

**Für Forschende**

- Führen Sie mindestens einige Studien an Arbeitsplätzen durch. Ein Sektor, der durch arbeitsplatzbasiertes Lernen definiert ist und dessen Evidenzbasis keine Arbeitsplatzstudien enthält, hat seine zentrale Behauptung noch nicht geprüft.

## Verbreitete Fehlvorstellungen

**„Die AI-in-VET-Evidenzbasis sagt uns etwas über berufliche Bildung.“** Sie sagt uns etwas über Klassenzimmer-Proxys dafür, und das ist eine schwerwiegende Lücke und kein Detail: **Keine Studie in der AI-in-VET-Evidenzbasis ist an einem Arbeitsplatz angesiedelt**, obwohl VET durch arbeitsplatznahes Lernen *definiert* ist. Ein Befund zu einem KI-Werkzeug in einer simulierten handwerklichen Aufgabe ist noch nicht auf die Bedingungen getroffen, die den Sektor auszeichnen — reale Klientinnen und Klienten, reale Sicherheitskonsequenzen, reale Variation in der Arbeitsplatzausstattung.

**„Ein signifikanter Effekt auf Design- oder Kreativitätsfähigkeit überträgt sich auf berufliche Kompetenz.“** Das stärkste [[quantitative-research|quantitative]] Ergebnis stammt hier aus einem **12-wöchigen Zwei-Gruppen-Quasi-Experiment mit 63 gültigen Antworten (31 vs. 32)**. Dort erzielte die Immersive-Agent-Bedingung unter ANCOVA höhere Werte bei der Designfähigkeit (η²p = 0,138) und der Kreativitätsfähigkeit (η²p = 0,111), bei einem kognitiven Engagement von d = 0,90. Einunddreißig Studierende pro Gruppe in einer Klassenzimmeraufgabe sind Evidenz über diese Aufgabe, und berufliche Kompetenz gehört nicht zu den gemessenen Ergebnissen.

**„Lernende werden sich in der praktischen Ausbildung zu stark auf KI verlassen.“** Die Pilotevidenz weist in die andere Richtung. Explorative Pilotstudien (**N = 30**, Italien und China, **20 begrenzte Sitzungen**) fanden, dass die Teilnehmenden das System als begrenztes Unterstützungswerkzeug behandelten, **ohne berichtete Erwartung von Substitution oder Abhängigkeit**. Das ist explorativ und klein, und es legt durchaus nahe, dass die Rahmung eines Werkzeugs als Ausstattung statt als Autorität durch berufliche Lernende eine Ressource ist, um die herum zu designen sich lohnt.

**„Die Zustimmung der Lernenden zu einer simulierten Aufgabe bedeutet, dass sie das Richtige erfasst hat.“** Von **33 befragten Lernenden stimmten 21 (64%)** zu, dass die Sprachaufgabe realistisch war, und derselbe Anteil sagte, sie habe eine klare Möglichkeit geboten, das mitzuteilen, was sie wussten — und niemand widersprach, dass Sprechen in Echtzeit zu dieser [[authentic-assessment|authentischen Leistungsbeurteilung]] passte. Realismus und kommunikative Klarheit zu kennen ist wertvoll, aber sie sind keine Validität: Eine Aufgabe kann sich authentisch anfühlen und dennoch die berufliche Leistung, für die sie stehen soll, nicht erfassen.
