---
title: "Lesen"
created: "2026-11-05T02:16:00-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
foundations: [ai-education]
pedagogy: [scaffolding, motivation, cognitive-psychology]
technology: [educational-nlp, generative-ai, llm]
assessment: [assessment, assessment-validity]
ethics: [neurodiversity, accessibility]
audience: [instructors, curriculum designers, researchers]
level: [primary education, k 12, higher ed]
connected_faqs: [ai-support-reading-comprehension]
confidence: medium
connected_concepts: [ai-education, language-learning, writing-education, english-education, educational-nlp, assessment, motivation, scaffolding, neurodiversity, accessibility, generative-ai]
connected_articles: [air-scale-motivations-ai-reading-2026, almirabi-ai-reading-assessment-motivation-2026, genai-differentiated-eap-reading-materials-2026, llm-children-reading-story-generation, text-simplification-its, clara-developmental-appropriateness-children-stories-2026, bird-multimodal-educational-literature-2026, clark-ai-generated-language-readability-2026, sidorkin-ai-generated-course-readings-2026, airri-machine-resistant-reading-interface-2026, chatgpt-feedback-orientation-chinese-reading-2026, dabaghi-ai-dyslexia-education-review-2026, kreijkes-llm-note-taking-reading-comprehension-2026, afonso-reading-with-ai-northern-ireland-2026, robledo-ai-tutoring-foundational-literacy-2026, beerwinkle-prism-tutor-science-reading-2026, aldamen-ai-assisted-reading-strategies-efl-2026, akinwumi-mko-2-adaptive-scaffolding-2026, cubilla-bonnetier-development-validation-sara-assisted-reading-2026, hutchison-taxonomy-literacy-practices-engaging-artificial-2026, kzltas-primary-school-classrooms-chatgpts-text-2026, aldamen-adapt-reading-input-mixed-proficiency-2026, ironsi-enhancing-reading-comprehension-autonomy-foreign-2026, al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026, sanz-tejeda-impact-generative-academic-reading-writing-2026, liu-asr-reading-tool-listening-at-scale-2026]
translation_of: "concepts/reading-education"
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Lesen** — das Lehren und Bewerten des Lesens: Verständnis, Flüssigkeit, Wortschatz und die Motivation zu lesen, zusammen mit dem Design von Texten in der richtigen Schwierigkeit für eine lesende Person. In der [[ai-education|KI-Bildung]] verläuft die Literatur entlang von vier Linien: Werkzeuge, die Lesende beim Lesen unterstützen, Werkzeuge, die Lesen bewerten, Werkzeuge, die Text an das Niveau einer lesenden Person anpassen oder für sie erzeugen, und die [[educational-measurement|Messfrage]] unter allen dreien — was einen Text schwer macht und ob **Lesbarkeit** das erfasst. Diese Seite behandelt Lesen als eigene Domäne, getrennt von [[language-learning|Sprachenlernen]] (Aneignung einer weiteren Sprache), [[english-education|Englischunterricht]] (EAP/EFL/ESL, der seinen eigenen Strang zu Lesen und Lesbarkeit trägt) und [[writing-education|Schreiben]] (Verfassen von Text): Es geht um die Begegnung der lesenden Person mit Text. Die Evidenz ist vielversprechend, aber ungleich — mehrere Pilotstudien, eine Handvoll validierter Instrumente und wenige kontrollierte Vergleiche. Wo die Wissensbasis nur eine kleine Studie enthält, sagt diese Seite das.

## Fragen zum Nachdenken

- Wenn ein KI-Werkzeug einer studierenden Person hilft, eine Passage zu verstehen, was hat die studierende Person dann gelernt — den Inhalt, eine Lesestrategie oder wie man das Werkzeug nach der Antwort fragt? Welches davon wollen Sie bewerten?
- Lesbarkeitsformeln zählen Wörter und Satzlängen. Was übersehen sie an der Erfahrung einer lesenden Person mit einem Text, und was würden Sie stattdessen messen?
- Wenn KI jeden Text auf das Leseniveau einer studierenden Person umschreiben kann, verliert das Niveau dann seine Bedeutung — oder muss die studierende Person irgendwann trotzdem schwierigen Text bewältigen?
- Wer profitiert davon, wenn Leseassessment automatisch erzeugt wird: die Arbeitslast der [[teacher-role|Lehrkraft]], die Motivation der studierenden Person oder die Validität des Punktewerts? Können alle drei zugleich besser werden?
- Leseschwierigkeit ist auch eine Frage der Barrierefreiheit. Wie sollten sich Werkzeuge für leseschwache Lernende, [[multilingual-learning|mehrsprachige]] Lernende und neurodivergente Studierende von einem allgemeinen Leseassistenten unterscheiden?

## Einführung

Lesen ist in der Wissensbasis ein junger Strang. Die meisten Studien sind klein und neueren Datums, und sie gruppieren sich um den Text statt um die Lesenden: eine Passage erzeugen, sie vereinfachen, sie bewerten oder ihre Schwierigkeit beurteilen. Die Frage, die sie verbindet, ist, ob eine Maschine sagen kann, wie schwer ein Text für eine bestimmte lesende Person sein wird, und ob sie auf dieses Urteil hin handeln kann, ohne die Arbeit zu entfernen, die das Lesen leisten soll.

Vier Arbeitslinien treten auf:

- **Die lesende Person unterstützen** während des Lesens, einschließlich motivationaler und begleitender Werkzeuge.
- **Lesen bewerten**, über generierte Passagen, Quizze und [[ai-feedback-quality|KI-Feedback]] zu Leseleistungen.
- **Text anpassen und erzeugen** auf einem Zielniveau, von der Vereinfachung bis zu differenzierten Materialien.
- **Lesbarkeit und Textschwierigkeit messen**, die Schicht, auf der die anderen drei beruhen.

## Lernende beim Lesen unterstützen

Das Lesen mit [[generative-ai|generativer KI]] erzeugt uneinheitliche Verständnisergebnisse — Zuwächse in einer Studie, kein [[transfer-of-learning|Wissenstransfer]] in einer anderen —, und das AIR-Instrument wurde auf der Hypothese gebaut, dass die Varianz darin liegt, warum Lesende zum Werkzeug greifen. Brann, Etgar und Sidi entwickelten und validierten eine Skala mit 21 Items und vier Motiven: Aufgabenorientiert (Task-oriented), Wohlbefinden (Feel-good), Übersetzung (Translation) und Aufwandsvermeidung (Low-effort) ([[air-scale-motivations-ai-reading-2026|Brann et al., 2026]]). Ihre Evidenz stammt von 425 britischen [[higher-ed|Studierenden]] in der explorativen und von 414 in der konfirmatorischen Stichprobe, mit Fit-Indizes von CFI 0,95 und RMSEA 0,056. Die Unterscheidung ist für die Praxis wichtig: Eine lesende Person, die das Werkzeug nutzt, um eine Aufgabe zu erledigen, befindet sich in einer anderen Haltung als eine, die es nutzt, um Aufwand zu vermeiden, und Aufwandsvermeidung ist das Motiv, das die Autorinnen und Autoren als wichtigstes Warnsignal für oberflächliche Verarbeitung markieren.

Das ist ein Messergebnis, keine Wirkungsstudie, und die Seite hält die Unterscheidung ein. Was die Wissensbasis noch nicht enthält, ist eine [[rct|kontrollierte Studie]] zu einem Lesecompanion, die dauerhafte Verständniszuwächse zeigt.

## Lesen bewerten

Die Bewertung des Lesens ist der Bereich, in dem KI am häufigsten als arbeitssparendes Werkzeug erscheint. Almirabis Praxis-Fallstudie baute das AI-Mediated Motivational Reading Assessment auf sechs Multiple-Choice-Quizzen mit 53 arabischsprachigen EFL-[[undergraduate-education|Studierenden im Grundstudium]] auf und bewegte sich von einer Lehrbuchpassage zu KI-generierten Passagen, von nicht beaufsichtigter Online-Darbietung zu beaufsichtigter Papierform ([[almirabi-ai-reading-assessment-motivation-2026|Almirabi, 2026]]). Die Punktewerte stiegen von 69,4 % im Lehrbuchquiz auf einen Zyklusmittelwert von 76,5 %, wobei der KI-Gesamtwert 4,2 Punkte über dem Lehrbuchquiz lag, sobald unüberwachte Quizze ausgeschlossen wurden. Der Autor stellt ausdrücklich fest, dass Textquelle, Darbietung, Aufsicht und Reihenfolge nicht isoliert wurden und [[motivation|Motivation]] nie gemessen wurde, sodass die Daten mit einem motivationalen Nutzen vereinbar sind, aber keinen belegen.

Eine zweite Studie bewegt sich in die andere Richtung und behandelt KI-Feedback als studierendenzentrierten Prozess statt als Bewertungserleichterung. In einem zweimonatigen Quasi-Experiment mit 200 Siebtklässlerinnen und Siebtklässlern in Shenzhen erzeugte ChatGPT-gestütztes [[feedback|Feedback]] zum chinesischen Lesen einen Zuwachs von 30,40 Punkten auf einem Feedbackmaß und von 17,95 auf der Feedback-Orientierung, gegenüber Rückgängen in der Klasse mit konventionellem Feedback ([[chatgpt-feedback-orientation-chinese-reading-2026|Chen et al., 2026]]). Der behauptete Mechanismus ist [[feedback-literacy|Feedback-Kompetenz]], nicht Verständnis, und die [[assessment|Assessment]]-Frage — ob Punktewerte über Bedingungen hinweg dasselbe bedeuten — bleibt offen.

## Lesbarkeit: Was einen Text schwer macht

Lesbarkeit ist das älteste Maß in diesem Bereich und dasjenige, das KI am stärksten verunsichert. Ein Flesch-Kincaid- oder Lexile-Wert schätzt die Schwierigkeit aus Oberflächenmerkmalen, vor allem aus Wort- und Satzlänge. CLARA wurde auf den Einwand gebaut, dass zwei Geschichten mit demselben Wert unterschiedlich viel kognitive, sprachliche und sozial-emotionale Arbeit verlangen können: Seine entwicklungsbezogene Taxonomie mit 122 Labels erreichte 0,904 Überlappungsgenauigkeit gegenüber Altersreferenzen von Verlagen und 0,81 Übereinstimmung mit verblindeten Lehrkräfterankings, gegenüber 0,603 für die FKGL-Formel ([[clara-developmental-appropriateness-children-stories-2026|Yin et al., 2026]]). Das [[assessment-validity|Validitätsproblem]] ist der Punkt — eine Formel kann reliabel sein und trotzdem das Falsche messen.

Zwei weitere Studien vergrößern die Lücke. Bird verbindet Transformer-Klassifikation mit Merkmalen der Computerlinguistik, um englische Literatur einer britischen Key Stage zuzuordnen, erreicht F1 0,996 und verpackt das Ergebnis als Werkzeug für Lehrkräfte ([[bird-multimodal-educational-literature-2026|Bird, 2026]]). Clark et al. gehen ganz unter die Oberfläche und messen Konstruktionen mit bekannten Verarbeitungskosten — n-Gramme mit geringer Frequenz, lange Dependenzen, gestapelte Nomina, denominale Verben, unbelebte Subjekte, reduzierte Objektrelativsätze — und finden, dass neuere Modelle sie im Verhältnis zu ihren eigenen bedeutungserhaltenden Paraphrasen und zu menschlichen Baselines übermäßig nutzen ([[clark-ai-generated-language-readability-2026|Clark et al., 2026]]). Lesbarkeit ist nach dieser Evidenz eine Eigenschaft der Verarbeitungsanforderungen eines Textes und dessen, wer ihn produziert hat, nicht nur seiner Längenstatistik.

Die praktische Konsequenz ist, dass ein Jahrgangsstufenwert eine schwache Garantie für irgendeinen Text ist und eine besonders schwache Garantie für KI-geschriebenen Text.

Die Wahrnehmung der Zielgruppe ist inzwischen direkt messbar. [[thome-perceived-text-complexity-student-profiles-2025|Thome et al., 2025]] sammelten einen Datensatz mit 3.954 Annotationen von 193 deutschen [[secondary-education|Gymnasiastinnen und Gymnasiasten]], die Sätze aus Lernhilfen zur Berufsorientierung und aus Wikipedia bewerteten, und fanden, dass die Lesenden der Formel widersprachen: 72,8 % der Annotationen waren sehr leicht oder leicht, trotz der niedrigen Flesch-Reading-Ease-Werte des Korpus. Eine SHAP-Analyse eines profilbasierten Modells zeigte Lesemerkmale, die diese Wahrnehmung trieben — die zu Hause gesprochene Sprache war das einflussreichste Personenmerkmal (0,09), vor Geschlecht (0,08) und selbsteingeschätzter Deutschkompetenz (0,07) —, sodass ein Jahrgangsstufenwert nicht nur die Verarbeitungsanforderungen des Textes verfehlt, sondern auch, wessen Leseerfahrung er misst.

## Texte anpassen und erzeugen

Die größte Gruppe von Studien erzeugt oder schreibt Text für eine lesende Person um. Drei Ansätze unterscheiden sich darin, was sie steuern:

- **Niveaukontrollierte Generierung.** Die [[llm-training-and-fine-tuning|Feinabstimmung]] dreier 8B-Modelle auf einem von Expertinnen und Experten gestalteten [[curriculum-design|Lesecurriculum]] für Kinder und auf Geschichten von GPT-4o und Llama 3.3 70B übertraf beide größeren Zero-Shot-Modelle bei schwierigkeitsbezogenen Metriken, mit vernachlässigbaren Sicherheitsproblemen ([[llm-children-reading-story-generation|Li et al., 2026]]).
- **Differenzierte Materialien.** Ein rollenpromptbasierter GenAI-Arbeitsablauf für [[english-education|EAP]]-Lesematerialien verbesserte Ergebnisse vor allem durch zusätzliche, niveauspezifische Unterstützungsschichten — Glossen, Satzentschlüsselung, rhetorische Hinweise, kritische Prompts — statt durch Veränderung der Komplexität auf Passagenebene, mit dem größten Effekt bei [[learners|Lernenden]] mit hoher Sprachkompetenz (d = 1,40) ([[genai-differentiated-eap-reading-materials-2026|Gao, 2026]]).
- **Zugeschnittene Kurslektüren.** Ein Graduiertenkurs ersetzte sein Lehrbuch durch bedarfsgerechte Lektüren, die auf Interesse und Verständnisniveau zugeschnitten waren; 24 Studierende bewerteten sie als nützlich, und 75 % stimmten zu, mehr gelernt zu haben, während die Artefaktanalyse fehlende Nachverfolgbarkeit und inkonsistente Zitation fand ([[sidorkin-ai-generated-course-readings-2026|Sidorkin, 2026]]).

Die Vereinfachung ist die vierte Variante, und ihr Engpass ist die Evaluation statt die Generierung. MuTSE paart eine Generierungspipeline aus Prompt und Modell mit einer abgestuften Engine für semantische Ausrichtung, sodass Vereinfachungen an pädagogisch bedeutsamen Kriterien verglichen und bewertet werden können statt an einer einzigen Lesbarkeitszahl ([[text-simplification-its|Roscan et al., 2026]]).

## Lesende, Schnittstellen und Zugang

Lesen ist auch eine Zugangsfrage. AIRRI gibt Aufgabenmaterial als verfremdete Bilder aus, um Pipelines vom Screenshot zum [[llm|LLM]] zu unterlaufen, und seine Autoren berichten die Lesbarkeitskosten ehrlich: Streifenüberlagerungen wurden von allen vier interviewten Fachleuten für Design und Typografie als lesbar beurteilt, während die Extraktionsfehlerrate 100 % erreichte ([[airri-machine-resistant-reading-interface-2026|Airri et al., 2026]]). Der Kompromiss zwischen Maschinenlesbarkeit und menschlicher Lesbarkeit ist eine Designentscheidung mit einem Preis für die Barrierefreiheit.

Für Lernende mit Legasthenie findet ein [[meta-analysis-systematic-review|PRISMA]]-geleiteter Review von 72 Studien aus den Jahren 2018 bis 2024 KI im Einsatz für Erkennung, [[assistive-technology|unterstützende Technologie]] und [[personalized-learning|personalisiertes Lernen]], aber mit einer fragmentierten Evidenzbasis und wenig experimenteller Validierung; generative KI ist kaum vertreten ([[dabaghi-ai-dyslexia-education-review-2026|Dabaghi et al., 2026]]). Leseschwierigkeit ist der Ort, an dem [[neurodiversity|Neurodiversität]] und [[accessibility|Barrierefreiheit]] auf die allgemeine Leseagenda treffen, und die Seite behandelt sie nicht als separates Thema.

## Implikationen für die Praxis

Lehrkräfte können eine lesende Person fragen, warum sie zum Assistenten griff, bevor sie dessen Ausgabe beurteilen, denn die validierte Skala trennt aufgabenorientierte Nutzung von einem Aufwandsvermeidungsmotiv, das die Autoren als Warnsignal für oberflächliche Verarbeitung markieren.

Lehrkräfte können den Assistenten mit Notizenmachen paaren, statt Notizen durch Dialog zu ersetzen, denn Notizenmachen allein übertraf den Chatbot bei Behalten und Verständnis, und einige Studierende kopierten dessen Formulierungen in ihre Notizen.

Curriculum-Designende können Unterstützungsschichten wie Glossen und Satzentschlüsselung um eine Passage legen, statt ihr Niveau zu senken, da die Differenzierungsstudie ihre Gewinne in diesen Unterstützungen verortete.

Assessment-Designende können verlangen, dass Textquelle, Darbietungsmodus und Aufsicht konstant bleiben, bevor eine Punkteveränderung als Lernen gelesen wird, weil diese Bedingungen in der Leseassessment-Fallstudie gemeinsam variiert wurden.

Lehrendenbildende können Kandidatinnen und Kandidaten bitten, die Schwierigkeit mit Lesenden aus der Zielpopulation zu testen statt mit einer Lesbarkeitsformel, weil Studierende Texte als leicht bewerteten, wo die Formel Schwierigkeit vorhersagte.

Fakultätsentwickelnde können prüfen, dass ein Werkzeug für frühe Grundbildung die Laut-Zeichen-Zuordnung in einer validierten Reihenfolge lehrt und dekodierbaren Text nutzt, da allgemeine Lesewerkzeuge und Benchmarks das selten testen.

## Was die Evidenz zeigt und nicht zeigt

Der Strang ist messreich und wirkungsarm. Es gibt validierte Instrumente (AIR), validierte Schwierigkeitsmodelle (CLARA, Bird) und einen wachsenden Satz von Werkzeugen zur Generierung und Vereinfachung. Es gibt sehr wenige kontrollierte Studien, die eine Leseintervention mit Verständniszuwächsen verbinden, und mehrere der Assessment-Studien vermischen die Textquelle mit Darbietung oder Aufsicht. Die Stichproben sind klein: 53 Studierende in der Leseassessment-Fallstudie, 24 in der Studie zu zugeschnittenen Lektüren, 200 Siebtklässlerinnen und Siebtklässler im größten Quasi-Experiment außerhalb der Nordirland-Evaluation von 2026. Die Evidenz dokumentiert einen Designraum, keinen etablierten Effekt.

Die [[primary-education|Leseflüssigkeit in den ersten Grundschuljahren]] ist bislang die Ausnahme: An einer [[k-12|Schule]] erzielten Erst- und Zweitklässlerinnen und Zweitklässler, die mindestens 10 Minuten pro Woche über 6 Wochen protokollierten, größere Zuwächse als Gleichaltrige mit niedriger Dosierung (g = 0,56) — ein Dosierungsvergleich, kein Trial ([[burns-ai-tutor-reading-growth-2026|Burns und Morton (2026)]]).

Der bislang größte Test eines [[intelligent-tutoring|KI-Lesetutors]] ist eine Dosis-Wirkungs-Studie, kein Trial. In Nordirland nutzten 5.004 Schülerinnen und Schüler in P3, P5, P7 und Year 8 Amira Learning an 114 Schulen. Die Verbesserung auf dem eigenen Lesemaß der Plattform stieg von einer Effektstärke von 0,06 unter 10 Minuten pro Woche auf 0,45 bei 30 Minuten oder mehr. Ein gematchter Vergleich von 778 Paaren setzte den Unterschied der obersten Stufe auf 0,25. Nur 7,03% der Schülerinnen und Schüler erreichten die vorgesehene Dosis, und jedes Maß stammte aus der Plattform selbst, sodass die Kurve ebenso sehr die Übung auf Amiras Aufgaben beschreibt wie das Lesewachstum ([[afonso-reading-with-ai-northern-ireland-2026|Afonso und Alexander, 2026]]).

[[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes und Kollegen (2026)]] prüften in einem präregistrierten Experiment mit 344 Schülerinnen und Schülern der Jahrgangsstufe 10 an sieben englischen weiterführenden Schulen, ob ein [[conversational-ai|Chatbot]] Lesenden hilft. Jede Schülerin und jeder Schüler las zwei Geschichtstexte mit einem LLM, mit Notizenmachen oder mit beidem; drei Tage später schnitt das Notizenmachen allein beim wörtlichen Behalten (d = 0,44), beim Verständnis (d = 0,38) und beim freien Abruf (d = 0,21) besser ab als das LLM. LLM + Notes holte bei den ersten beiden etwas auf, nicht aber beim freien Abruf (beta = -0,08, p = 0,854). Die Schülerinnen und Schüler bewerteten das LLM als einfacher, hilfreicher und angenehmer, während sie schlechter abschnitten, und 25,63 % derjenigen in der kombinierten Bedingung übernahmen mehr als 70 % seiner Formulierungen in ihre Notizen.

**Frühe Grundbildung ist ein anderes Designproblem.** Ein Fab-AI-Leitfaden von 2026 argumentiert, dass ein KI-Lesetutor die Laut-Zeichen-Zuordnung der Zielsprache kennen, Laute in einer validierten Reihenfolge einführen und dekodierbaren Text liefern muss — Fähigkeiten, die allgemeine Lesewerkzeuge und bestehende [[benchmark|Benchmarks]] für KI-Tutoring weitgehend nicht prüfen ([[robledo-ai-tutoring-foundational-literacy-2026|Robledo und Davidson, 2026]]).

## Verbreitete Fehlvorstellungen

- **„Ein Lesbarkeitswert sagt Ihnen, ob ein Text geeignet ist."** Ein Wert misst Oberflächenmerkmale; CLARAs Vergleich mit FKGL und die Verarbeitungsmerkmale von Clark et al. zeigen beide, wie viel von der Schwierigkeit er auslässt.
- **„KI-generierter Text ist leichter, weil er für ein Niveau erzeugt wird."** Die Evidenz läuft für Modellausgaben in die andere Richtung: Frontier-Modelle nutzen Konstruktionen übermäßig, die mit Verständniskosten verbunden sind.
- **„Lesen mit KI ist ein einziges Verhalten."** Die AIR-Skala findet vier unterschiedliche Motive, und sie sagen unterschiedliche Arten der Nutzung voraus.
- **„Wenn KI den Text umschreiben kann, spielt das Leseniveau keine Rolle mehr."** Differenzierung verändert die Unterstützung rund um eine Passage stärker als die strukturelle Komplexität der Passage, was eine andere Intervention ist als das Absenken ihres Niveaus.
