---
title: "FPDS Apps and Resources"
created: "2026-10-14T21:55:00-04:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "La pagina di risorse pubblica dei Faculty Professional Development Services dell'Hillsborough College, che raccoglie in un unico luogo i suoi coach per la progettazione con IA, le skill Gemini, i corsi Canvas e le guide sull'accessibilità."
url: https://fpdshc.github.io/apps/
source_code: https://github.com/fpdshc/apps
author: "Faculty Professional Development Services at Hillsborough College"
resource_type: [collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-12-17"
foundations: [learning-design, educational-development, ai-literacy]
pedagogy: [online-teaching-and-learning]
technology: [generative-ai, open-source]
ethics: [accessibility, universal-design-for-learning]
assessment: [academic-integrity]
audience: [instructors, faculty developers, instructional designers]
level: [higher ed]
confidence: high
connected_resources: [eduprompts, gemini-notebook, liascript, vibe-coding-center]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-25"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
translation_of: resources/fpds-apps-and-resources
source_updated: "2026-12-17T17:48:32-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
connected_concepts: [academic-integrity, learning-design, generative-ai, accessibility, educational-development, online-teaching-and-learning, ai-literacy]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**FPDS Apps and Resources** è l'hub pubblico degli strumenti didattici costruiti e curati dai Faculty Professional Development Services dell'Hillsborough College. Venti voci si trovano sotto quattro intestazioni — IA, accessibilità, didattica e app specifiche per disciplina — e ognuna apre lo strumento stesso.

## Cosa si può fare con esso

La sezione IA raccoglie l'AI-Era Assignment Design Coach, che esiste anche come notebook Gemini, come versione Playlab e come foglio di lavoro non basato su IA e che tratta i compiti come una questione di equilibrio anziché di renderli a prova di IA; l'AI Literacy Design Coach, che adatta l'[[ai-literacy|alfabetizzazione sull'IA]] a un corso; l'Academic Habits Coach per studenti; un corso Canvas di materiali di alfabetizzazione sull'IA già pronti; il percorso a ritmo autonomo AI Petting Zoo; e questa knowledge base. L'accessibilità è guidata dalla checklist Canvas dell'ufficio stesso, che chiede con cosa si sta lavorando e accompagna pagine, immagini, documenti, diapositive, PDF, video e link prima di una passata sull'intero corso; accanto ci sono il libro Pressbooks del college sull'[[universal-design-for-learning|accessibilità digitale]] e un Gemini Gem che scrive il testo alternativo. La didattica raccoglie un AI Teaching Coach che abbina ciò che blocca il successo degli studenti a una strategia basata su evidenze, una skill Gemini Equitable Teaching Audit derivata da un notebook Gemini Reimagining UDL che fa domande su materiali, studenti, ritmo, LMS e accesso all'IA e poi offre aggiustamenti concreti, una skill Gemini Online Module Designer che usa il Backward Design e pratiche basate su evidenze per pianificare un modulo online dagli obiettivi e dalle valutazioni alle attività Canvas, un corso-manuale per l'insegnamento su [[online-teaching-and-learning|Canvas]], un kit di partenza da copiare nel proprio corso, un corso di strategie basate su evidenze con elementi Canvas già pronti e una checklist per l'insegnamento online. Una quarta intestazione, App specifiche per disciplina, raccoglie strumenti basati sul browser legati a corsi specifici: Make Learning Yours, un'attività di riflessione privata per i corsi di successo universitario; l'autovalutazione Clinical Leadership Competency Framework; la simulazione sociologica Family Futures; e il saluto stagionale Holiday Window. L'hub è esso stesso un sito statico, vibe-coded — il modello che il [Vibe-Coding Center](/aied/resources/vibe-coding-center/) documenta per gli insegnanti che costruiscono il proprio: HTML, CSS e JavaScript puri su GitHub Pages, nessun server e un repository con licenza MIT che un dipartimento può copiare.

## A chi è destinato

A chi insegna e allo staff di [[educational-development|sviluppo del corpo docente]] all'Hillsborough College, e a chi insegna altrove che cerca un esempio concreto di un piccolo sito di sviluppo del corpo docente costruito con pagine statiche che si possono copiare anziché ricostruire.

## Note e avvertenze

Leggere non richiede alcun account, e i corsi Canvas e le checklist a cui rimanda sono pubblici. I coach Playlab, i Gemini Gem e le skill, e i notebook Gemini sono servizi di terze parti che invece ne richiedono uno. Le schede si generano da `apps.json`, quindi l'elenco completo richiede JavaScript e il fallback senza script nomina dodici delle venti voci; il link breve `tinyurl.com/fpdapps` e un codice QR nell'intestazione lo aprono su un telefono. Il repository è software con licenza MIT, mentre le guide a cui rimanda portano le proprie licenze, il libro Pressbooks tra esse sotto una licenza Creative Commons non commerciale. Non c'è un calendario di pubblicazione, quindi la pagina cambia senza preavviso.
