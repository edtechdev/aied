---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Costruttore di corsi open source e self-hosted che trasforma un argomento o i documenti caricati in lezioni, esercizi, un tutor ancorato alle fonti e interfacce generate al volo con OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**SkillNet** è un sistema di corsi adattivi [[open-source|open source]] del progetto ANFAIA, rilasciato con licenza Apache 2.0 e gestito sulla propria infrastruttura con Docker. Gli si fornisce un argomento o si caricano materiali PDF, DOCX, Markdown o TXT; costruisce un corso con lezioni ed esercizi, lo popola con un tutor che recupera le fonti iscritte e restituisce la provenienza, e registra iscrizioni, tentativi e padronanza. Il sito etichetta il rilascio come in sviluppo.

## Cosa puoi farci

La parte che lo distingue è l'interfaccia. SkillNet compone ogni esperienza di apprendimento con [OpenUI](https://github.com/thesysdev/openui), un framework di UI generativa il cui OpenUI Lang è un formato compatto e orientato allo streaming per il markup dell'interfaccia emesso dal modello; una libreria di componenti viene trasformata in istruzioni di prompt e un renderer disegna il risultato mentre i token arrivano. SkillNet fissa i pacchetti reali, `@openuidev/react-lang@0.2.9` e `@openuidev/lang-core@0.2.10`, a versioni esatte, genera il prompt dal proprio catalogo di componenti frontend in una fase di build e rende il dialetto restituito sopra componenti che registra da sé. Il suo documento sull'adattamento tiene spento il livello reattivo: nessun provider di strumenti, nessuna azione, nessun aggiornamento di stato che torna al modello, quindi le interfacce variano per studente ma non conversano tra loro. I componenti di apprendimento vengono da un sottoinsieme fissato di Didact, una libreria di componenti React costruita per l'istruzione. Quando i provider sono configurati genera anche podcast, infografiche, presentazioni e video narrati, e un'API REST più adattatori A2A e MCP opzionali permettono ad altri strumenti di pilotarlo.

## A chi è rivolto

Team di [[adaptive-learning|apprendimento adattivo]] che vogliono ispezionare e ospitare l'intero stack invece di chiamare un'API; docenti e progettisti di corsi che preferiscono caricare i propri materiali piuttosto che partire da un modello vuoto; e sviluppatori interessati alla [[generative-ai|UI generativa]] come schema di lavoro, perché questo è un prodotto di apprendimento rilasciato che rende interfacce generate dal modello invece di testo generato dal modello. Si adatta anche all'onboarding organizzativo, che il sito elenca accanto alle classi e allo studio individuale.

## Note e avvertenze

Il self-hosting è il modello di accesso: il software è gratuito, ma l'inferenza del modello è a tuo carico, tramite un provider compatibile con OpenAI o un modello locale. OpenUI è a un'API 0.2.x che i suoi stessi integratori si aspettano si rompa, ed è per questo che SkillNet fissa versioni esatte e mantiene un test di deriva. Il livello reattivo disattivato è un limite reale alla [[personalized-learning|personalizzazione]]: il sistema può cambiare quale interfaccia vede uno studente, non lasciargli agire attraverso di essa e restituire quel comportamento. L'inquadramento del sito è che generare bene esperienze interattive è ancora costoso e lento, e che i primi esempi sono dimostrazioni più che una capacità generale.

## Concetti collegati

- [[generative-ai|IA generativa]]
- [[adaptive-learning|Apprendimento adattivo]]
- [[personalized-learning|Apprendimento personalizzato]]
- [[open-source|Open source]]
