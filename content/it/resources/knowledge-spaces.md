---
title: "Knowledge Spaces"
type: resource
summary: "Una suite gratuita con licenza MIT di dieci Agent Skill per Claude Code che trasforma i materiali di un corso in un grafo di conoscenza della Teoria degli Spazi di Conoscenza, in valutazioni adattive e in piani di insegnamento personalizzati."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**Knowledge Spaces** è una suite di dieci Agent Skill per Claude Code del Vanderbilt Data Science Institute che implementa una pipeline completa della Teoria degli Spazi di Conoscenza sui materiali di un corso. Basta darle un programma d'insegnamento, un manuale o un documento di standard e le skill estraggono elementi di conoscenza atomici, propongono relazioni di prerequisito, costruiscono gli stati di conoscenza ammissibili e usano poi quella struttura per la valutazione adattiva e la pianificazione dell'insegnamento. L'output è un [[knowledge-graph|grafo di conoscenza]] in JSON.

## Cosa puoi farci

Quattro fasi organizzano le skill. L'analisi di dominio estrae gli elementi e scompone gli obiettivi di apprendimento; la costruzione della struttura crea la relazione di prerequisito ed elenca stati ammissibili, frange e percorsi di apprendimento; l'applicazione copre la valutazione adattiva con BLIM o PoLIM, la generazione personalizzata di materiali e la pianificazione delle lezioni just-in-time; la manutenzione aggiorna la struttura quando un [[curriculum-design|curricolo]] cambia. Una skill di validazione verifica le proprietà matematiche ed educative prima che la struttura venga usata. Il progetto fonda la pipeline sulla Teoria degli Spazi di Conoscenza, la KST basata sulle competenze, l'analisi formale dei concetti e il design centrato sull'evidenza, con una bibliografia di oltre 60 riferimenti.

## A chi è rivolto

Docenti che vogliono vedere la struttura di prerequisiti dietro un corso, [[learning-design|progettisti didattici]] che costruiscono percorsi [[adaptive-learning|adattivi]] e sviluppatori che hanno bisogno di un modello fondato anziché di un'etichettatura improvvisata. I ricercatori possono usare la pipeline per generare strutture da studiare, ma dovrebbero trattare i grafi risultanti come ipotesi e non come modelli di dominio validati.

## Note e avvertenze

Il repository è con licenza MIT e liberamente clonabile, ma non è uno strumento autonomo: richiede la CLI di Claude Code e Python 3.9 o successivo, e usare le skill consuma l'uso dei modelli Anthropic, per cui il software è gratuito mentre l'inferenza non lo è. Claude agisce come esperto di dominio quando propone i prerequisiti, e la skill di validazione verifica proprietà matematiche ed educative interne, non se quelle relazioni siano corrette per un curricolo particolare; un docente deve comunque rivedere il grafo. Il progetto è giovane — tre commit, nessuna release e 35 stelle e 5 fork al controllo del 27 novembre 2026 — e le sue stesse note per chi contribuisce elencano la validazione empirica su dati reali di studenti e l'integrazione con un LMS come lavoro ancora da fare.

## Concetti collegati

[[adaptive-learning|Apprendimento adattivo]], [[knowledge-graph|grafo della conoscenza]], [[assessment|valutazione]], [[personalized-learning|apprendimento personalizzato]], [[learning-analytics|analitiche dell'apprendimento]], [[curriculum-design|progettazione curricolare]], [[intelligent-tutoring|tutoraggio intelligente]]
