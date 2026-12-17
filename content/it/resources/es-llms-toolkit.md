---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Il toolkit di riproducibilità con licenza MIT per l'architettura di tutoraggio ES-LLMs: regole pedagogiche, un benchmark di sicurezza con 24 scenari, un simulatore di studenti sintetici, rubriche di valutazione e un giudice multi-LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**ES-LLMs Research Toolkit** è il repository ufficiale di riproducibilità dell'architettura di [[intelligent-tutoring|tutoraggio intelligente]] descritta in [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], che separa le decisioni [[pedagogy|pedagogiche]] dalla formulazione di una risposta. Il codice è con licenza MIT ed è organizzato come toolkit di ricerca anziché come tutor distribuibile: contiene l'orchestratore a regole e gli agenti specializzati, un [[pedagogical-safety|benchmark di sicurezza pedagogica]] con 24 scenari, un [[simulation|simulatore]] Monte Carlo con quattro archetipi sintetici di studente, un giudice multi-LLM con una rubrica a sette dimensioni e i materiali di valutazione umana usati nell'articolo.

## Cosa puoi farci

La cartella `benchmark` contiene i 24 scenari di sicurezza, compresi i casi di abuso dei suggerimenti e di distrazione fuori tema, in JSON. Il `simulator` esegue grandi lotti di sessioni sintetiche di studenti a partire da parametri BKT. L'`evaluator` contiene i prompt del giudice e uno script per valutare i log di dialogo con sei modelli di frontiera, mentre `metrics` calcola l'efficienza dei suggerimenti e il rispetto dei vincoli. La cartella `evaluation` contiene la rubrica umana, e la cartella `examples` include punteggi anonimizzati di esperti e output di simulazione. Un notebook Colab dimostra la pipeline, e un sandbox pubblico è collegato dal repository.

## A chi è rivolto

Ricercatori che vogliono riprodurre o contestare i confronti dell'articolo, e sviluppatori che costruiscono un tutor [[llm|LLM]] ricco di vincoli e cercano un esempio concreto di orchestratore deterministico con un unico passaggio di resa. I progettisti didattici possono leggere le regole e le [[rubrics|rubriche]] per vedere come si presenta una politica di tutoraggio [[agentic-ai|multi-agente]] verificabile, ma il repository non è un'applicazione pronta per un corso.

## Note e avvertenze

Il toolkit è un prototipo di ricerca, non un'integrazione con un LMS né un servizio di tutoraggio ospitato. Per eseguirlo servono Python e, per il giudice LLM e il renderer, chiavi API del fornitore; la licenza MIT copre il codice, non l'uso dei modelli. Il sandbox e i dati di valutazione sono un rilascio degli stessi autori, e il repository non aveva release taggate e contava due stelle al controllo del 27 novembre 2026, quindi va trattato come un pacchetto di riproducibilità iniziale più che come un prodotto mantenuto. Il benchmark e le rubriche codificano le regole pedagogiche di questo articolo; usarli per giudicare un tutor diverso presuppone che quelle regole siano lo standard giusto, che è esattamente la domanda che una valutazione separata dovrebbe verificare.

## Concetti collegati

[[intelligent-tutoring|Tutoraggio intelligente]], [[llm|grandi modelli di linguaggio]], [[agentic-ai|IA agentica]], [[knowledge-tracing|tracciamento delle conoscenze]], [[assessment|valutazione]], [[explainable-ai|IA spiegabile]]
