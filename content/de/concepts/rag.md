---
title: RAG (retrieval-augmented generation / abrufgesteuerte Generierung)
created: "2026-08-09T10:44:35-04:00"
updated: "2026-11-29T13:00:49-05:00"
type: concept
connected_faqs: [making-ai-better-at-supporting-learning]
technology: [generative-ai, intelligent-tutoring, knowledge-graph, llm, llm-training-and-fine-tuning, edtech-platform]
ethics: [hallucination-risk, pedagogical-safety]
confidence: high
connected_resources: [gemini-notebook]
translation_of: concepts/rag
source_updated: "2026-11-28T16:25:00-05:00"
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
connected_concepts: [llm, generative-ai, hallucination-risk, knowledge-graph, edtech-platform, intelligent-tutoring, llm-training-and-fine-tuning, pedagogical-safety, k-12, higher-ed, ai-technologies]
connected_articles: [beznosko-local-ai-rag-physics-oer-2026, hughes-rag-ai-feedback-implementation-2026, roy-aila-lesson-planning-teacher-choices-2026, eduguard-safe-rag-llm-tutor, eduzone-llm-safety-k12, retrieval-augmented-tutoring-algorithm-kite, structrag-diagram-reasoning-ai-tutoring, book-level-synthetic-textbook-organization, veriforge-narrative-drafting-scaffolding-2026, pchl-he-framework-genai-content-creation-2026, algorag-rag-theoretical-cs-education-2026, course-specific-rag-help-seeking-higher-ed-2026, wiki-llm-indexing-ml-classes-2026, on-premises-rag-tutoring-business-education-2026, gupta-ai-virtual-assistant-adoption-engineering-2026, ai-multifactorial-virology-lab-teaching-2026, henriksen-rucai-local-first-teaching-assistant-2026, yan-domain-grounded-heritage-chatbot-2026]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **RAG (Retrieval-Augmented Generation)** — eine KI-Architektur, die Informationsabruf mit Textgenerierung verbindet und es [[llm|LLMs]] erlaubt, Antworten in externen Wissensquellen zu verankern, statt sich allein auf Trainingsdaten zu stützen. In der Bildung adressiert RAG Halluzinationen, ermöglicht [[curriculum-design|curriculum]]-gebundenes Tutoring und speist domänenspezifische [[intelligent-tutoring|KI-Tutoren]].

## Fragen zum Nachdenken

- Sie haben wahrscheinlich schon einmal erlebt, dass ein KI-[[conversational-ai|Chatbot]] selbstsicher etwas Falsches behauptet hat. Was verändert es an dieser Fehlschlagart, die Antwort eines Modells in externen Dokumenten zu „verankern", und welche neuen Fehlschlagarten könnte das mit sich bringen?
- RAG ruft relevante Materialien ab und führt sie dem Generator zu. Welche Annahmen macht das, bevor Sie weiterlesen, über die Qualität der abgerufenen Inhalte — und darüber, ob der abgerufene Text tatsächlich das Richtige zum Unterrichten ist?
- Die Seite stellt RAG dem Fine-Tuning gegenüber: Retrieval verankert Antworten in aktuellen Quellen ohne erneutes Training, während Fine-Tuning Verhaltensweisen einbettet. Wenn Sie einen curriculum-ausgerichteten Tutor bauen würden — welchem Ansatz würden Sie für Genauigkeit vertrauen, und welchem für den Unterrichtsstil?
- RAG wird als die Hauptantwort auf Halluzination in der Bildung dargestellt. Bedenken Sie aber: Wenn die Abrufquelle selbst Fehler enthält oder veraltet ist — kann RAG dann noch halluzinieren? Wo könnte die Garantie „in verifizierten Inhalten verankert" in der Praxis brüchig werden?
- Für eine entwickelnde oder lehrende Person: Was muss ein Tutor jenseits der Lehrbuchinhalte „wissen" — Pädagogik, wann Antworten zurückzuhalten sind, wie Verständnis zu erkunden ist? Wo würde RAG allein das nicht leisten, und womit würden Sie es kombinieren?

## Einführung

Eine lokale Variante des Musters ist für die [[physics-education|Physiklehre]] dokumentiert. [[beznosko-local-ai-rag-physics-oer-2026|Beznosko et al. (2026)]] lassen ein Modell über Ollama auf dem eigenen Rechner der Lehrperson laufen, rufen Inhalte aus Vorlesungsskripten, Lehrbüchern und Aufgabensammlungen ab und erzeugen aus diesem Kontext Quizze, Zusammenfassungen und Lernleitfäden. Das Argument ist an erster Stelle der Datenschutz — nichts verlässt das Gerät — und an zweiter Stelle die fachliche Passung, da das Retrieval-Korpus der Kurs selbst ist. Der eingeräumte Preis ist die Modellgröße: Was in etwa 8 GB Videospeicher passt, ist nicht das leistungsfähigste verfügbare Modell.

## Wie RAG in der Bildung genutzt wird

- **Fundierung wird in den Begriffen der Domäne beurteilt, nicht in [[usability-research|Usability]].** 186 taiwanesische Universitätsstudierende bewerteten einen GPT-4o-Chatbot, der in einer kuratierten Kulturerbe-Datenbank zu Huwei verankert war, anhand von 24 abgestimmten Items gegen die ChatGPT-Mobil-App. Das verankerte System gewann bei kultureller Fundierung und Glaubwürdigkeit (ΔM = 0,65, Cohens dz = 0,78), bei Engagement und lokaler Interpretation (ΔM = 0,56, dz = 0,77) und bei wahrgenommenen [[learning-gains|Lernzuwächsen]] beim Kulturerbe (ΔM = 0,51, dz = 0,66). Die Usability unterschied sich nicht signifikant (p = 0,089): Der wahrgenommene Vorteil lag in domänenspezifischer Glaubwürdigkeit, nicht darin, wie einfach das System zu bedienen war ([[yan-domain-grounded-heritage-chatbot-2026|Yan, 2026]]). Die Systeme unterschieden sich außerdem in Schnittstelle, Modellkonfiguration und einer festen Darbietungsreihenfolge, sodass dies bereitgestellte Anwendungen vergleicht, statt die Verankerung zu isolieren.

- **Verankerung ist nur so gut wie die Prüfung der Quelle:** Nur 1 von 12 Teilnehmenden bemerkte eine absichtlich unpassende Quellenkarte, sodass ein Herkunftslabel als Siegel der Autorität wirken kann statt als Einladung, das abgerufene Material zu prüfen ([[veriforge-narrative-drafting-scaffolding-2026|Sun et al. (2026)]]).
- **Verankerung verbesserte, wie Feedback beurteilt wurde, nicht was Studierende damit taten.** Die Ergänzung eines KI-Review-Tools um Abruf erhöhte die wahrgenommene Qualität (d = 0,45) und Nützlichkeit (d = 0,67) über zwei [[graduate-education|postgraduale]] Schreibkohorten hinweg, während sich die wahrgenommene Umsetzbarkeit nicht bewegte (d = −0,06) ([[hughes-rag-ai-feedback-implementation-2026|Hughes et al. (2026)]]).
- **Curriculum-gebundenes Tutoring:** [[retrieval-augmented-tutoring-algorithm-kite|KITE]] ruft relevante Curriculum-Materialien ab, um Tutoringantworten zu informieren und die Ausrichtung an den Kursinhalten sicherzustellen. Abruf kann auch über einen [[knowledge-graph|Wissensgraphen]] eines Kurses statt über einen Dokumentindex laufen: In einem Virologie-Labormodul antwortete der Assistent nur aus diesem Graphen, und die mit dem Assistenten, adaptivem Routing und Simulation unterrichtete Klasse übertraf eine unveränderte Klasse ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]).
- **Vor-Ort-Betrieb für institutionelle Kontrolle:** CourseChat betreibt einen RAG-Tutor über mehrere Kurse für die [[business-education|wirtschaftswissenschaftliche]] Ausbildung im Bachelor auf lokalen Edge-Hosts mit einer lokalen Vektordatenbank und einem von Ollama bereitgestellten 8B-Modell und hält Kursmaterialien und Studierendendialoge auf der Campus-Infrastruktur; die Modellwahl wurde zu einer gemeinsamen Entscheidung über Hardware und Bereitstellung, als größere Kandidaten an einem Latenzlimit scheiterten ([[on-premises-rag-tutoring-business-education-2026|CourseChat]]).
- **Curriculum-gebundener Abruf hat sich zeitlich nicht abgesetzt.** Aila ruft aus den qualitätsgesicherten Curriculum-Plänen der Oak National Academy ab, und Lehrkräfte in seiner Erprobung brauchten 0,76 der Unterrichtsvorbereitungszeit der Vergleichsgruppe ([[roy-aila-lesson-planning-teacher-choices-2026|Roy et al., 2026]]). Der Bericht liest das als ähnlich zum Wert 0,69 der allgemeinen [[generative-ai|ChatGPT]]-Erprobung, sodass die Verankerung in verifizierten Curriculum-Inhalten nicht das war, was sie auseinanderbrachte.
- **Indexierung von Lehrbüchern und Materialien:** [[book-level-synthetic-textbook-organization|Synthetische Lehrbuchorganisation]] indexiert Bildungsinhalte für den Abruf. [[structrag-diagram-reasoning-ai-tutoring|StructRAG]] erweitert den Abruf auf strukturierte Diagramme.
- **Integration in die Trainingspipeline:** Das [[llm-training-and-fine-tuning|Training pädagogischer LLMs]] nutzt RAG, um das Training von Tutoren in bewährten Bildungspraktiken zu verankern.
- **Kursspezifische [[student-support-and-success|akademische Unterstützung]]:** [[course-specific-rag-help-seeking-higher-ed-2026|Beacon]] ruft aus den freigegebenen Lehrmaterialien eines einzelnen Programmiermoduls ab, um Studierende zu unterstützen, die zögern, auf eine Lehrperson zuzugehen, und 89% der 15 bewertenden Studierenden stuften seine Antworten als stark an den Kursmaterialien ausgerichtet ein; der Designpunkt ist, dass Verankerung eine institutionelle Antwort auf die Passungslücke zwischen allgemeinen [[llm|LLMs]] und Erwartungen auf Modulebene ist.
- **Die Arbeit der Bereitstellung ist Index-Kuration und Festlegung des Umfangs.** Gupta und Kollegen (2026) konfigurierten einen Kursassistenten, indem sie Materialien mit klaren Metadaten hochluden und einen Persona-Prompt setzten, dessen Umfang die Antworten innerhalb der Kurswissensbasis hielt, und Ungenauigkeit war die größte Sorge für 54 % der 294 Nutzenden, die die offenen Fragen beantworteten ([[gupta-ai-virtual-assistant-adoption-engineering-2026|Gupta et al. (2026)]]).
- **Struktur beim Einlesen gegenüber Abruf zur Anfragezeit:** [[wiki-llm-indexing-ml-classes-2026|Wright (2026)]] stellte dasselbe Korpus des [[machine-learning|Maschinen-Lernen]]-Kurses DS3001 als sieben querverlinkte Wiki-Konzeptseiten mit Quellenangaben zusammen und setzte es einem abgestimmten Vektor-RAG-Baseline-Verfahren mit Chunk-Embedding-Abruf gegenüber. Über 59 von Menschen geschriebene Fragen beantwortete das zusammengestellte Wiki die gestimmte Indexierung besser (9,95 gegenüber 9,05 von 10, wobei ein Bootstrap-Konfidenzintervall der Differenz die Null ausschloss) und war häufiger in dem Material verankert, das die antwortende Person tatsächlich sah (98% gegenüber 81%), wobei sich beide Lücken bei Fragen, die Material von mehr als einer Seite brauchten, ungefähr verdreifachten (seitenübergreifende Werte 9,93 gegenüber 8,14, wobei die Verankerungsrate von RAG von 87% auf 64% fiel). Die Verankerungslücke war kein Abrufversagen: Nur 2 der 11 nicht verankerten Antworten des Vektor-RAG waren Abruffehlschläge, während die anderen 9 die relevanten Auszüge im Kontext hatten und dennoch ungestützte Details hinzufügten — ein Beleg dafür, dass Struktur beim Einlesen die Ausarbeitung einschränkt, nicht nur den Zugang.

- **Abruf auf einer Zusammenfassung statt auf den Worten der Lernenden (LC-RAG).** Kollaboratives Gespräch hat oft keinen semantischen Bezug zu den indexierten Materialien: Lernende sagen „setze den Positionsbaustein dorthin“, sodass ein reiner Diskurs-Retriever zusammenhanglose Chunks zurückgibt; das Beispiel der Autoren ist eine Passage über einen Zeichentrickfilm aus den 1990er Jahren, aus einem Lehrbuch für Physik und Informatik gezogen. Log-kontextualisiertes RAG lässt ein LLM jedes Arbeitssegment aus seinem Diskurs plus dem Umgebungslog (welche Modellkomponente bearbeitet wird) zusammenfassen und ruft dann anhand dieser Zusammenfassung ab. Über 216 Segmente kollaborativer Modellierung und fünf von GPT-4o bewertete Embedding-Modelle hinweg schlug es die Diskurs-Baseline bei vier Modellen, mit Sieg-Raten von 0,403 bis 0,620, und ruft eine engere Menge Chunks ab (167 eindeutige gegenüber 267 von 7.386). Bei einem Modell verlor es, weil die Zusammenfassungen taskspezifischer wurden, als es das allgemeine Lehrbuchkorpus war: Umfang der Anfrage und Umfang der Quellen müssen absichtsvoll zueinander passen ([[cohn-lc-rag-log-contextualized-retrieval-2025|Cohn et al., 2025]]).

Abruf dient auch Domänen, in denen eine Antwort schrittweise argumentiert statt zitiert wird: [[algorag-rag-theoretical-cs-education-2026|AlgoRAG]] ruft über kuratierte Fragen der theoretischen Informatik ab und wird daran bewertet, ob die Argumentationsschritte erscheinen, nicht ob ein Schlüsselsatz übereinstimmt.

[[henriksen-rucai-local-first-teaching-assistant-2026|Henriksen (2026)]] beschreibt ein Local-First-Kurs-RAG, das ein von der [[teacher-role|Lehrkraft]] ausgewähltes Korpus samt Prompt in studentische Instanzen einfriert, sodass veröffentlichte Kontexte fest bleiben, während die Lehrkraft am laufenden Kurs weiterarbeitet.

## RAG gegenüber Fine-Tuning

RAG spielt eine ergänzende Rolle zum [[llm|LLM]]-Fine-Tuning — Retrieval liefert aktuelle, domänenspezifische Verankerung ohne erneutes Training, während Fine-Tuning [[pedagogy|pädagogische]] Verhaltensweisen einbettet. Die Forschung der Wissensbasis untersucht beide Ansätze und ihre Kombination.

## Verbreitete Fehlvorstellungen

- **„Die Quelle anzuzeigen macht die Antwort überprüfbar."** Nur **1 von 12 Teilnehmenden bemerkte eine absichtlich falsch zugeordnete Quellenkarte**. Ein Provenienz-Label kann als **Siegel der Autorität statt als Einladung zum Prüfen** wirken —, die Anzeige der Fundierung erhöhte das Vertrauen, ohne die Prüfung zu erhöhen, was schlimmer ist als kein Label, weil es Zuversicht erzeugt.
- **„Die Abrufqualität ist das ganze Problem."** Abruf ist notwendig und nicht hinreichend. Fundiertes Antworten erreichte **9,05 von 10 mit einem Bootstrap-Konfidenzintervall für die Differenz, das die Null ausschließt**, und war **häufiger in dem Material fundiert, das die antwortende Person tatsächlich gesehen hatte (98% vs. 81%)** —, der gemessene Gewinn liegt also in der Treue zur Evidenz, und die Evidenz muss korrekt sein, damit diese Treue etwas bedeutet.
- **„Einseitiger Abruf verallgemeinert."** Beide Lücken **verdreifachten sich ungefähr bei Fragen, die Material von mehr als einer Seite verlangten** (seitenübergreifende Scores 9,93 gegenüber einer niedrigeren Baseline). Mehrdokumenten-Schlussfolgern ist der Punkt, an dem fundierte Systeme degradieren, und genau dort stellen Kurse die schwierigsten Fragen.
- **„Abruf beseitigt die Notwendigkeit der Prüfung."** [[course-specific-rag-help-seeking-higher-ed-2026|Beacon]] ruft aus den freigegebenen Materialien eines einzelnen Moduls ab, um Studierende zu bedienen, die zögern, eine Person zu fragen —, ein vertretbarer Umfang. Enge, freigegebene Korpora sind es, was die Fundierung bedeutsam macht; das Label allein nicht.
