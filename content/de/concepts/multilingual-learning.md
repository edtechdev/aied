---
connected_resources: [mglearn]
title: Mehrsprachiges Lernen
created: "2026-08-19T09:55:00-04:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
translation_of: concepts/multilingual-learning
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> Mehrsprachiges Lernen in der KI-Bildung betrifft die Frage, wie pädagogische [[ai-technologies|Technologien]] und LLM-basierte Systeme Lernende über Sprachen, Dialekte und ressourcenarme sprachliche Kontexte hinweg unterstützen — und die Risiken sprachlichen Ausschlusses, wenn KI-Systeme vorrangig für dominante Sprachen gebaut werden.

## Fragen zum Nachdenken

- Die meisten KI-Modelle werden vorrangig an ressourcenstarken Sprachen wie Englisch trainiert. Wenn Sie in einer anderen Sprache denken, lernen oder geprüft werden: Wie könnte Sie das systematisch benachteiligen — selbst wenn das Werkzeug auf Englisch zu „funktionieren“ scheint?
- Die Seite warnt, dass unthematisierte monolinguale Voreingenommenheit in der KI die digitale Kluft vertieft und Gerechtigkeit untergräbt, besonders im Globalen Süden. Was erfordert echte Gerechtigkeit über die bloße Übersetzung von KI-Inhalten in eine andere Sprache hinaus?
- Automatisiertes Assessment kann Sprachbias zeigen und dabei Nicht-Muttersprachlerinnen und Nicht-Muttersprachler selbst bei derselben Schlussfolgerung bestrafen. Wenn Sie KI-Bewertung einführen würden: Was würden Sie prüfen, um Fairness über Sprachen hinweg sicherzustellen statt bloß Genauigkeit in einer?
- Die Seite zeigt, dass ressourcenarme Sprachen durch [[llm-training-and-fine-tuning|Feinjustierung]] von Modellen an kuratierten Korpora bedient werden können, sogar unter praktischen Hardware-Einschränkungen. Welche Kompromisse würden Sie zwischen Effizienz und der Treue erwarten, mit der das Modell eine ressourcenarme Sprache handhabt?
- Mehrsprachige KI muss über Übersetzung hinausgehen und kulturell relevante Pädagogik abbilden — Inhalte, die sprachlich *und* kontextuell angemessen sind. Wie könnte ein perfekt übersetzter Inhalt eine lernende Person dennoch scheitern lassen, wenn er lokalen Kontext und Kultur ignoriert?

## Einführung

Mehrsprachiges Lernen betrifft Bildung für Lernende, die in anderen als den dominanten Sprachen lernen oder denken, und es ist eine zentrale Gerechtigkeitsdimension von KI in der Bildung: [[generative-ai|generative KI]] wird überwältigend an ressourcenstarken Sprachen trainiert und justiert, was alle übrigen systematisch benachteiligen kann. Das Thema spannt technische Arbeit (Modelle an ressourcenarme Sprachen und dialektale Korpora anzupassen, [[rag|Retrieval]] in nicht-dominanten Sprachen), pädagogische Anliegen ([[culturally-relevant-pedagogy|lokal verankerter Unterricht]]) und strukturelle Gerechtigkeit (wer überhaupt Zugang zu nützlicher pädagogischer KI hat) — was es von der [[digital-divide|Digitale Kluft]] und [[equity-in-ai-education|Gerechtigkeit]] untrennbar macht.

## Überblick

Mehrsprachiges Lernen ist eine zentrale Gerechtigkeitsdimension von [[ai-education|KI in der Bildung]]. Generative KI und [[llm|LLMs]] werden überwältigend an ressourcenstarken Sprachen trainiert und justiert, was Lernende, die in anderen Sprachen lernen oder denken, systematisch benachteiligen kann. Das Thema spannt technische Herausforderungen (Anpassung von Modellen an ressourcenarme Sprachen, dialektale Korpora, [[rag|RAG]] in nicht-dominanten Sprachen), [[pedagogy|pädagogische]] Anliegen (kulturell relevanter und lokal verankerter Unterricht) und strukturelle Gerechtigkeit (wer überhaupt Zugang zu nützlicher pädagogischer KI erhält).

## Technische Ansätze

- **Feinjustierung für ressourcenarme Sprachen:** Nwogo et al. (2026) [[multilingual-adaptive-learning-nigeria-2026|justierten ein instruction-justiertes LLM an einem kuratierten Nigerian-Pidgin-Korpus]] innerhalb einer [[adaptive-learning|Adaptives Lernen]]-Plattform fein und analysierten systematisch die Quantisierungskompromisse (4/5/8-Bit) zwischen semantischer Treue und Recheneffizienz — und zeigten damit, dass ressourcenarme Sprachen unter praktischen Hardware-Einschränkungen bedient werden können. Siehe auch den [[bilingual-llm-lecture-companion-srl-2026|bilingualen LLM-Vorlesungsbegleiter]] für [[self-regulated-learning|selbstreguliertes Lernen]].
- **Korpus- und Datengerechtigkeit:** Der Aufbau kuratierter Korpora (z. B. Nigerian Pidgin, indische Wissenssysteme über [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]) ist eine wiederkehrende Strategie, Modellausgaben in der eigenen Sprache der Lernenden zu ermöglichen.
- **[[speech-and-voice-technologies|Sprachdominierte]] und mündliche Kontexte:** [[kutti-ai-voice-first-learning-companion|Sprachdominierte Begleiter]] und [[structural-silence-underrepresented-language-ai-2026|Analysen strukturellen Schweigens]] behandeln Kontexte, in denen textbasierte KI Sprechern unterrepräsentierter Sprachen versagt.

## Gerechtigkeit und Pädagogik

Mehrsprachige KI muss über Übersetzung hinausgehen und [[culturally-relevant-pedagogy|kulturell relevante Pädagogik]] abbilden — Inhalte erzeugen, die sprachlich und kontextuell angemessen sind. Studien zu [[llm-cultural-relevance-k12|LLM-Kulturrelevanz in K-12]] und [[scaffolding-critical-engagement-genai-minority-students|kritischer Auseinandersetzung mit GenAI unter Studierenden mit Minderheitenhintergrund]] zeigen, dass sprachliche und kulturelle Passung darüber entscheidet, ob Lernende tatsächlich profitieren. Unbehandelt vertieft monolinguale Voreingenommenheit in der KI die [[digital-divide|digitale Kluft]] und untergräbt [[equity-in-ai-education|Gerechtigkeit]] im [[global-south|Globalen Süden]].

Eine Prüfung der bildungsbezogenen KI-Grundsätze von 28 australischen [[higher-ed|Universitäten]] fand, dass keiner der 28 Studierende aus nicht-englischsprachigen Hintergründen adressiert. Die einzigen Erwähnungen von Sprache waren eine erlaubte Nutzung an der Edith Cowan und ein Verbot von KI-Übersetzung an der Bond, was die Frage einzelnen Kursen statt institutionellen Grundsätzen überlässt ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

Translanguaging ist ein Angebot, das generative [[conversational-ai|Chatbots]] hinzufügen und das frühere Sprachwerkzeuge nicht hatten. In einem [[meta-analysis-systematic-review|systematischen Review]] von 24 Studien forderten Lernende kontextualisierte Phrasen und Erklärungen in ihrer eigenen Sprache als Brücke in die [[language-learning|Zielsprache]] an — eine Nutzung, die die Rezensentinnen und Rezensenten als neue Teil-Angebotsform einstufen statt als umgepackte ([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy (2026)]]).

Die sprachlichen Kosten des Tool-Onboardings sind messbar: [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] stellten fest, dass Englischlernende für ein Scaffolding-gestütztes Tutorial zum Erstellen von [[agentic-ai|Agenten]] deutlich länger brauchten als Muttersprachlerinnen und Muttersprachler, während die offene Designaufgabe keinen Unterschied zeigte.

Englisch dominiert selbst dort, wo vier Sprachen täglich in Gebrauch sind. Unter 42 Studierenden in Curaçao und Aruba nannten zwei Drittel Englisch als ihre bevorzugte Sprache für KI, und nur die GPT-Sitzungen verlagerten sich in Richtung Papiamentu, sobald das Gespräch lokale Themen berührte ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush et al. (2026)]]).

**Nicht unterstützte Sprachen sind eine strukturelle Wand, kein Prompting-Problem.** In Interviews mit 30 [[k-12|K-12]]-[[teacher-role|Lehrkräften]] in Südafrika, Taiwan und den Vereinigten Staaten konnten acht keine brauchbare Ausgabe in Sepedi, Sesotho oder Afrikaans erhalten, und eine taiwanische Lehrkraft bekam keine der beiden lokalen Sprachen überhaupt ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao et al. (2026)]]). Die Autorinnen und Autoren nennen die Kluft zwischen dem Standard-Kulturrepertoire eines Modells und den Anforderungen eines Klassenzimmers **kulturelle Distanz** und stufen sie danach ein, wie viel Aufwand eine Lehrkraft betreibt und ob dieser Aufwand eine brauchbare Ausgabe liefert. Geringfügige Änderungen markieren geringe Distanz, anhaltendes Umformulieren der Prompts mittlere Distanz, und fehlende Sprachen, nicht digitalisiertes Wissen sowie Inhaltsfilter hohe Distanz, die kein Aufwand von Lehrkräften schließt. Distanz haftet an einer Aufgabe statt an einem Werkzeug oder einer Kultur, sodass dieselbe Lehrkraft auf mehreren Stufen lag.

## Bias im Assessment

Mehrsprachigkeitsanliegen betreffen auch [[automated-assessment|automatisiertes Assessment]]: [[ai-scoring-language-bias-physics|KI-Bewertung kann Sprachbias zeigen]] (z. B. in [[physics-education|Physik]]) und dabei Nicht-Muttersprachlerinnen und Nicht-Muttersprachler bestrafen. Sicherzustellen, dass Assessment-Werkzeuge über Sprachen hinweg fair sind, ist Teil der [[assessment-validity|Validität von Assessments]].

LLM-basiertes komparatives Urteilen ist ein Fall, in dem der Bias dem menschlichen Referenzmaß folgte statt dem Modell: Werte für informationsorientiertes [[writing-education|Schreiben]] in den Klassenstufen 3–6 konvergierten mit den [[rubrics|Rubriken]] der Forschenden (r = .59–.73) und zeigten Muster prädiktiven Bias für mehrsprachige Lernende, die denen menschlicher Bewertung ähnelten, ohne Belege dafür, dass größere Modellfähigkeit oder höhere Kosten die Validität verbesserten ([[llm-comparative-judgment-writing-screening-2026|Mercer & Reed (2026)]]).

## Implikationen für die Praxis

- **KI auf die eigenen Sprachen der Lernenden ausweiten, nicht nur auf Englisch.** Justieren Sie Modelle für ressourcenarme und nicht-dominante Sprachen fein oder konfigurieren Sie sie dafür ([[multilingual-adaptive-learning-nigeria-2026|Nigerian-Pidgin-Plattform]]), statt englischsprachige Werkzeuge zu erzwingen; paaren Sie KI, wo möglich, mit [[rag|RAG]] und lokalen Korpora.
- **Assessment gegen Sprachbias absichern.** [[ai-scoring-language-bias-physics|KI-Bewertung]] kann Nicht-Muttersprachlerinnen und Nicht-Muttersprachler bestrafen — nutzen Sie sprachbewusste oder menschlich moderierte Bewertung, um [[assessment-validity|Validität von Assessments]] und [[equity-in-ai-education|Fairness]] zu schützen.
- **Kultur und Kontext abbilden, nicht nur Übersetzung.** Mehrsprachige KI muss über Übersetzung hinaus zu [[culturally-relevant-pedagogy|kulturell relevanter Pädagogik]] gelangen — Inhalte erzeugen, die sprachlich und kontextuell angemessen sind ([[llm-cultural-relevance-k12|K-12-Kulturrelevanz]]).
- **KI mit mehrsprachigen Unterstützungsstrukturen paaren.** Nutzen Sie sprachdominante und mündliche Modi ([[kutti-ai-voice-first-learning-companion|sprachdominierte Begleiter]]), wo textbasierte KI versagt, und stützen Sie [[self-regulated-learning|Selbstregulation]] in bilingualen Kontexten ([[bilingual-llm-lecture-companion-srl-2026|bilingualer Vorlesungsbegleiter]]).
- **Die digitale Kluft im Blick behalten.** Monolinguale Voreingenommenheit in der KI vertieft die [[digital-divide|Digitale Kluft]] und untergräbt Zugang im [[global-south|Globaler Süden]] — planen Sie gerechte Infrastruktur und Zugang neben der Werkzeugwahl ein.
- **Die Anpassungsarbeit fällt auf die Lehrkräfte.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding & Liu (2026)]] stellten fest, dass Hochschullehrende, die andere Sprachen als Englisch unterrichten, Prompts anpassen, die Sprache des Modells korrigieren, Inhalte kulturell rekontextualisieren und Werkzeuge wechseln — selbstverständlich und fortlaufend. Diese Arbeit wird durch die sprachliche Hierarchie auferlegt und nicht durch schwache digitale Kompetenz, und sie ist in Adoptionsstatistiken unsichtbar, die nur zählen, ob das Werkzeug genutzt wurde.

## Verbreitete Fehlvorstellungen

- **„Die Zielsprache sollte vom ersten Tag an dominieren."** In einem **systematischen Review von 24 Studien** forderten Lernende **kontextualisierte Phrasen und Erklärungen in ihrer eigenen Sprache als Brücke in die Zielsprache** an — eine Nutzung, die die Rezensentinnen und Rezensenten als echte neue Teil-Angebotsform einstufen statt als Behelf. Herkunftssprachliche Unterstützung funktionierte als [[scaffolding|Gerüst]], nicht als Vermeidung.
- **„KI-Sprachassessment ist gegenüber mehrsprachigen Schreibenden voreingenommen."** Hier folgte der Bias der **menschlichen Baseline statt dem Modell**: LLM-basiertes komparatives Urteilen zu **informationsorientiertem Schreiben der Klassenstufen 3–6 konvergierte mit den Rubriken der Forschenden (r = .59–.73)** und zeigte dasselbe Muster wie die menschlichen Bewertenden. Das ist kein Beleg für Fairness in absoluten Begriffen — es ist ein Beleg dafür, dass das Modell keine neue Verzerrung auf die bestehende legte.
- **„Die Übersetzungsqualität der Ausgabe ist der nützliche Teil."** Die Brückennutzung ist erklärend und situiert, nicht substitutiv. Ein Werkzeug, das die eigene Produktion der lernenden Person ersetzt, entfernt die Übung, die die Brücke ermöglichen sollte.
