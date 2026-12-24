---
title: Bloom-Taxonomie
created: "2026-11-21T04:00:00-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
research_method: [literature review]
confidence: high
foundations: [theories-and-frameworks, learning-design, curriculum-design, critical-thinking]
pedagogy: [learning-theories, metacognition, icap-framework, mastery-learning, scaffolding, inquiry-based-learning]
assessment: [assessment, automated-question-generation, automated-assessment, educational-measurement, formative-assessment, assessment-validity]
technology: [generative-ai, llm, machine-learning, educational-nlp]
methods: [quantitative-research, qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [learning-theories, critical-thinking, metacognition, icap-framework, tpack, mastery-learning, scaffolding, inquiry-based-learning, automated-question-generation, automated-assessment, educational-measurement, assessment-validity, formative-assessment, generative-ai, llm, machine-learning, cognitive-offloading, higher-ed, k-12, curriculum-design]
connected_articles: [austin-bloom-taxonomy-generative-ai-2026, bloom-aligned-educational-control-llms, bloom-classifier-ai-assisted-questions-2026, bloom-taxonomy-llm-item-classification-2026, cross-dataset-bloom-question-classification, hamzah-reusable-skill-files-assessment-generation-2026, llm-educational-question-cognitive-depth, luo-ibl-patterns-llm-bloom-2026, stewart-tag-question-categorization-competency-2026, student-cognitive-offloading-ai-higher-ed-2026, student-llm-use-ai-question-difficulty-data-science-2026]
translation_of: "concepts/bloom-taxonomy"
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Bloom-Taxonomie** — eine Klassifikation von Lernzielen, geordnet nach der Art des Denkens, das sie verlangen, vom Erinnern von Fakten bis zum Erschaffen eigenen Werkes. Lehrende nutzen sie, um kognitive Anforderung zu beschreiben und Lernaufgaben und Assessments zu sequenzieren.

> **Synthese:** Die Bloom-Taxonomie erfüllt im Bereich der [[ai-education|KI in der Bildung]] zwei verschiedene Aufgaben, und ihre Vermischung erzeugt den Großteil der Argumente, die das Feld über sie führt. Als **Klassifikationsinstrument** kodiert sie die kognitive Stufe von Items und von Maschinenausgabe, und eine wachsende Zahl von Arbeiten zeigt, dass diese Codes fragil sind: Klassifikatoren, die auf von Hand kuratierten Itembanken trainiert wurden, kollabieren bei [[automated-question-generation|KI-generierten Fragen]], beabsichtigte Stufen erklären fast nichts von der empirischen Schwierigkeit eines Items, und die Übereinstimmung zwischen KI und Lehrkräften ist bestenfalls mäßig. Als **Design- und Sequenzierungsrahmen** ordnet sie kognitive Anforderung, und hier hat [[generative-ai|generative KI]] eine Revision ausgelöst, keine Verabschiedung — Artefakt-zuerst-Rekursion, umgekehrte Reihenfolgen und Rahmenwerke, die messen, ob Unterstützung als Scaffolding wirkt oder als Abkürzung. Die Taxonomie ist besser als geteiltes Vokabular zu behandeln, dessen Labels validiert werden müssen, denn als Leiter, deren Sprossen Lernen vorhersagen.

## Fragen zum Nachdenken

- Wenn Sie eine Frage als „analysieren“ oder „bewerten“ etikettieren: Welche Evidenz haben Sie dafür, dass eine lernende Person, die sie beantwortet, diese kognitive Arbeit tatsächlich leistet?
- Wenn ein Klassifikator die Bloom-Stufe eines Items taggen kann, sagt das dann etwas darüber aus, wie schwer das Item ist, oder nur darüber, wie es formuliert ist?
- Eine lernende Person reicht einen flüssigen Aufsatz ein, der mit KI entstanden ist. Welche Bloom-Stufe belegt das Artefakt, und welche der Prozess?
- Ist „[[critical-thinking|höherstufiges Denken]]“ immer das Ziel, oder braucht grundlegende Flüssigkeit manchmal zuerst die unteren Sprossen?
- Wer prüft die Ausgabe der KI gegen die Stufe, die die Aufgabe hervorrufen sollte — die lernende Person, die [[teacher-role|Lehrkraft]] oder das System?

## Einführung

Die Bloom-Taxonomie ist das am weitesten verbreitete Vokabular zur Beschreibung der kognitiven Anforderung von Lernaufgaben, und im Bereich der KI in der Bildung ist sie selten neutral. Sie erscheint als Kodierschema für eine Itembank, als Ziel, das ein [[scaffolding|Scaffold]] erreichen soll, als Maßstab dafür, was ein [[llm|großes Sprachmodell]] erzeugen kann, und als die überkommene Struktur, die [[generative-ai|generative KI]] angeblich zerbrochen hat. Die Taxonomie von 1956 ordnete Lernziele von Erinnern bis Bewerten; die Revision von Anderson und Krathwohl aus dem Jahr 2001 benannte sie um und ordnete sie in die sechs Stufen neu, die heute gewöhnlich gemeint sind — Erinnern, Verstehen, Anwenden, Analysieren, Bewerten, Erschaffen. Die vertraute Pyramide ist eine spätere visuelle Kurzschrift und gehört zu keiner der beiden Versionen.

Der Nutzen des Konstrukts in diesem Feld liegt darin, ein *geteiltes Vokabular* zu sein. Sein Risiko liegt darin, als *Messung* behandelt zu werden. Ein Stufenlabel beschreibt die kognitive Operation, die eine Aufgabe hervorrufen soll; es beschreibt nicht die Operation, die eine lernende Person ausführt, die Schwierigkeit des Items oder die Qualität des Ergebnisses. Ein Großteil der Literatur aus der KI-Ära ist ein Argument darüber, welche dieser drei Dinge ein Bloom-Label tragen kann.

## Zwei Aufgaben: Klassifikationsinstrument und Designrahmen

Die erste Aufgabe ist instrumentell. Forschende und Systeme nutzen die Taxonomie, um Items und Ausgaben im Maßstab zu kodieren: eine nach Stufe getaggte Itembank, die Fragen eines Modells, sortiert nach der Stufe, die sie abzuverlangen scheinen, die ausgelagerte Arbeit einer lernenden Person, klassifiziert nach der kognitiven Operation, die abgegeben wurde. Das ist die Aufgabe, die am härtesten getestet wurde, und die Ergebnisse sind ernüchternd.

Die zweite Aufgabe ist architektonisch. Die Taxonomie ordnet, wozu [[learners|Lernende]] aufgefordert werden, und prägt so [[curriculum-design|Curriculum]], Aufgabenfolgen und [[rubrics|Rubriken]]. Hier lautet die Frage nicht, ob die Labels akkurat sind, sondern ob die Reihenfolge richtig ist — und ob sie noch trägt, wenn eine Maschine das Artefakt an der Spitze der Reihenfolge erzeugen kann. Die beiden Aufgaben scheitern unterschiedlich: Ein Klassifikationsinstrument scheitert, wenn seine Labels den Kontakt mit echten Items nicht überstehen; ein Designrahmen scheitert, wenn seine Sequenz nicht mehr beschreibt, wie Lernen geschieht.

## Bloom als Klassifikationsinstrument in der AIED

Die automatische Bloom-Klassifikation ist ein etabliertes Teilgebiet mit einem ungelösten Generalisierungsproblem. Modelle, die auf kuratierten, von Menschen geschriebenen Itembanken trainiert werden, leisten innerhalb der Verteilung gut und außerhalb schlecht. Ein Klassifikator, der auf seiner eigenen Bank einen Macro-F1 von 0.88 erzielte, fiel bei zwei Sätzen KI-generierter Fragen auf 0.48 und 0.20. Die Autorinnen und Autoren führten den Verlust auf die nahezu vollständige Abwesenheit expliziter Bloom-Trigger-Verben in generiertem Text zurück statt auf die Modellgröße: generierte Items hatten im Durchschnitt deutlich mehr Wörter (18.2 gegenüber 9.3) und teilten nur einen Median von 10.5% ihrer Trigger-Verben mit dem kuratierten Korpus ([[bloom-classifier-ai-assisted-questions-2026|Castanares et al., 2026]]). Arbeiten über Datensätze hinweg erzählen dieselbe Geschichte: überwachte [[machine-learning|Machine-Learning]]- und Deep-Learning-Modelle verschlechterten sich auf ungesehenen Datensätzen erheblich, während [[llm|LLMs]], die In-Context-Beispiele und kursspezifische Aktionsverben erhielten, stabil blieben ([[cross-dataset-bloom-question-classification|Bloom-Klassifikation über Datensätze hinweg, 2026]]).

Auch die Übereinstimmung mit Menschen ist begrenzt. Ein Werkzeug zur Curriculum-Zuordnung, angewandt auf 62 pharmakotherapeutische Fragen, erreichte 59.7% Übereinstimmung mit den Tags der Lehrenden zur Bloom-Taxonomie (Cohens κ = 0.57) — der stärkste der vier getesteten Kompetenzrahmen und dennoch nur mäßig ([[stewart-tag-question-categorization-competency-2026|Stewart et al., 2026]]). Ein LLM, das 265 [[math-education|Mathematikitems]] klassifizierte, stimmte mit den Kodierungen von Expertinnen und Experten nur mäßig überein (κ = .22) und zog Items in das Band Anwenden/Analysieren ([[bloom-taxonomy-llm-item-classification-2026|Altaweel & Moussa, 2026]]).

## Was ein Stufenlabel vorhersagt und was nicht

Der schärfste Befund ist, dass eine beabsichtigte Bloom-Stufe fast nichts darüber aussagt, wie ein Item sich verhält. Über 265 Mathematikitems mit vier Optionen aus zentralisierten [[summative-assessment|Prüfungen]] erklärte die beabsichtigte Stufe unter 5% der Varianz in der empirischen Schwierigkeit (ε² = .043) und keine der Varianz in der Trennschärfe, während die Klassifikation eines LLM mit den Expertinnen und Experten nur mäßig übereinstimmte ([[bloom-taxonomy-llm-item-classification-2026|Altaweel & Moussa, 2026]]). Das Muster wiederholt sich auf der Generierungsseite: In einer zehnwöchigen Studie im Data-Science-Unterricht korrelierte das generierte Schwierigkeitslabel fast perfekt mit seiner eigenen mitgenerierten Bloom-Stufe, mit der empirischen Schwierigkeit jedoch überhaupt nicht ([[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang, 2026]]). Labels folgen der Formulierung, um die ein Modell gebeten wurde, nicht dem Denken, das eine lernende Person leisten muss.

Deshalb gehört die Taxonomie neben die [[educational-measurement|Bildungsmessung]] und die [[assessment-validity|Validität]] und nicht in sie hinein. Ein Bloom-Code ist eine Behauptung über beabsichtigte kognitive Anforderung; ob diese Behauptung trägt, ist eine Messfrage, und die Evidenz sagt, dass sie es meist nicht tut.

## Bloom als Design- und Sequenzierungsrahmen

Die Designaufgabe hat das folgenreichere Argument der KI-Ära hervorgebracht. Austin, Gulya und Kassorla behaupten, dass [[generative-ai|generative KI]] die Annahme durchtrennt, auf der die Verwendung der Taxonomie im [[assessment|Assessment]] ruht — dass ein fertiges Produkt das Denken belegt, das es hervorgebracht hat ([[austin-bloom-taxonomy-generative-ai-2026|Austin et al., 2026]]). Ihre Lesart ist ebenso historisch wie technisch: Die Pyramide ist eine Fehllesung einer Taxonomie, die hierarchisch gemeint, aber nie so gezeichnet war, und das Bild der Leiter war es, das das Produkt wie einen Beweis aussehen ließ. Ihre Antworten behalten die sechs Stufen und ändern die Reihenfolge oder den Einstiegspunkt. Die invertierte Bloom-Taxonomie beginnt bei Erschaffen und steigt abwärts, sodass die Abhängigkeit vom Werkzeug dort am höchsten ist, wo die lernende Person am wenigsten hat, woran sie es prüfen kann; UnBlooms verallgemeinert diesen Schritt zur Artefakt-zuerst-Rekursion, in der die bewertbare Evidenz das Fragen, Anpassen und Lenken ist, das die lernende Person auf einen maschinell erzeugten Entwurf anwendet.

Eine parallele Linie misst die Designfrage direkt. Ein an Bloom ausgerichtetes Rahmenwerk für [[llm|LLMs]] behandelt „pädagogische Steuerung“ als die Fähigkeit, die unterrichtliche Absicht einer Aufgabe zu bewahren, während sie deren kognitive Anforderung auf höhere Stufen verschiebt — eine Metrik dafür, ob Unterstützung als Scaffolding wirkt oder als Abkürzung ([[bloom-aligned-educational-control-llms|Bloom-ausgerichtete pädagogische Steuerung, 2026]]). Andere nutzen die Stufen analytisch: Eine explorative Studie mit Studierenden, die während einer [[inquiry-based-learning|forschungsbasierten]] Data-Science-Schreibaufgabe mit LLMs arbeiteten, identifizierte vierzehn Interaktionsmuster, die über die kognitiven Stufen verteilt sind ([[luo-ibl-patterns-llm-bloom-2026|Luo et al., 2026]]), und eine Evaluation mit sechs Modellen fand, dass Systeme Items zum Faktenabruf gut und Items höherer Ordnung schlecht erzeugen ([[llm-educational-question-cognitive-depth|Wang et al., 2026]]).

## Implikationen für die Praxis

- **Lehrende.** Etikettieren Sie eine Aufgabe danach, was Studierende tun müssen, und prüfen Sie das Etikett dann gegen das, was sie tatsächlich leisten. Beides stimmt seltener überein, als das Vokabular nahelegt.
- **Lehrende.** Wenn das Produkt maschinell herstellbar ist, benoten Sie die Befragung: was die lernende Person gefragt, was sie geändert und was sie verworfen hat.
- **Assessment-Designer.** Testen Sie einige Items mit Studierenden, bevor Sie einer beabsichtigten Stufe vertrauen, und testen Sie jeden Klassifikator an Items aus Ihrem eigenen Kurs statt an der Bank, an die er angepasst wurde.
- **Programmverantwortliche.** Behalten Sie die sechs Stufen als Vokabular für die Sequenzierung und behandeln Sie die Reihenfolge als Designentscheidung: Bei Erschaffen zu beginnen ist vertretbar, wenn ein Werkzeug den Entwurf erzeugen kann.
- **Forschende.** Berichten Sie die Out-of-Distribution-Leistung für jeden Klassifikator, den Sie veröffentlichen, und kodieren Sie ausgelagerte Arbeit nach Stufe als Verhalten statt als Lernen ([[student-cognitive-offloading-ai-higher-ed-2026|Piatnitckaia et al., 2026]]).

## Wo die Evidenz dünn ist

- **Klassifikatorstudien nutzen einzelne Itembanken.** Die Verfallsbefunde sind innerhalb ihrer Studien stark und wurden nicht über viele Fachdomänen hinweg repliziert.
- **Der Schwierigkeitsbefund stammt aus der Mathematik.** Unter 5% erklärte Varianz über 265 Items mit vier Optionen ist ein scharfer Befund aus einem Prüfungssystem, kein allgemeines Gesetz über jede Disziplin.
- **Noch keine Designstudie.** Umgekehrte Reihenfolgen, Artefakt-zuerst-Rekursion und Bloom-ausgerichtete Steuerung werden argumentiert oder in Einzelfällen demonstriert; keine wurde gegen einen konventionell sequenzierten Kurs verglichen.
- **Übereinstimmungsstudien messen Beurteilende, nicht Lernende.** Mäßige Interrater-Übereinstimmung sagt, dass die Labels unter Expertinnen und Experten bestreitbar sind; über das, was Studierende mit der Aufgabe tun, sagt sie nichts.

## Verbreitete Fehlvorstellungen

**„Ein Bloom-Label sagt Ihnen, wie schwer ein Item ist.“** Über 265 Mathematikitems erklärte die beabsichtigte Stufe unter 5% der Varianz in der Schwierigkeit. Ein Label beschreibt beabsichtigte kognitive Anforderung, nicht empirisches Verhalten.

**„Die Taxonomie ist eine Pyramide, und Lernen steigt sie hinauf.“** Die Pyramide ist eine spätere visuelle Kurzschrift; weder das Original von 1956 noch die Revision von 2001 wurde als eine solche gezeichnet, und das Argument der KI-Ära lautet gerade, dass ein fertiges Produkt an der Spitze den Aufstieg nicht mehr belegt.

**„KI kann kognitive Stufen inzwischen zuverlässig klassifizieren.“** Die Leistung eines Klassifikators innerhalb der Verteilung übersteht einen Wechsel der Itemquelle nicht, und die Übereinstimmung zwischen KI und Lehrenden auf echten Fragensammlungen ist bestenfalls mäßig (κ = 0.57 im stärksten Fall).

**„Generative KI macht die Bloom-Taxonomie obsolet.“** Sie macht eine *Verwendung* von ihr — das Produkt als Beweis des Prozesses zu lesen — unhaltbar. Als geteiltes Vokabular für beabsichtigte Anforderung und als zu validierender Gegenstand bleibt sie der gemeinsame Bezugspunkt des Feldes.
