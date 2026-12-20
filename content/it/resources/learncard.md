---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Un portafoglio, un SDK e una rete open source per le credenziali verificabili W3C, con una CLI e una competenza per agenti per emettere badge e un connettore MCP che permette a Claude o a ChatGPT di leggere le credenziali di uno studente e di salvare i riassunti di sessione come registrazioni verificabili."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**LearnCard** è il tentativo open source della Learning Economy Foundation di costruire un [[learner-identity|percorso di apprendimento portabile]] a sostegno dell'[[lifelong-learning|apprendimento permanente]], che appartiene allo studente e non all'istituzione: un'app portafoglio per web, iOS e Android, più un SDK e una rete per emettere credenziali verificabili W3C, di norma Open Badges 3.0, così un badge riscattato in un sistema può essere verificato in un altro senza contattare l'emittente.

## Cosa puoi farci

**Emetti una credenziale per chiunque abbia un indirizzo email.** Il flusso è emittente → credenziale → titolare → verificatore. `send()` consegna a un profilo, a un DID, oppure a un'email o a un telefono tramite una Universal Inbox che dà al destinatario un link di riscatto; al riscatto, la credenziale viene conservata cifrata sotto un DID controllato dal titolare. L'emittente può marcare lo stato di una credenziale ma non può accedere alla copia dei dati del titolare.

**Dai a un assistente di IA il registro reale dello studente.** Il connettore MCP su `https://mcp.learncard.ai/` permette a Claude (Pro o superiore) o a ChatGPT (Plus o superiore) di leggere le credenziali di uno studente con il suo consenso, così il tutoring può costruire su ciò che la persona ha dimostrato di saper fare — e salvare un riassunto di sessione come credenziale verificabile. Lo studente approva l'accesso al momento della connessione e può disconnettersi.

**Costruisci con lui da un agente.** `npx @learncard/cli skill install` scrive una competenza LearnCard in un progetto Claude Code, Cursor o Codex, e la documentazione pubblica `llms.txt`, `llms-full.txt` e qualsiasi pagina come `.md`. La CLI restituisce una riga JSON per comando, rifiuta le scritture senza `--write`, e le indicazioni per l'agente non lasciano dubbi: resta su `--network staging`, non chiedere mai, non stampare mai il seed.

**Usa le parti [[open-source|open source]] senza quelle ospitate.** Il portafoglio, l'SDK e i componenti di rete stanno in un unico repository MIT; la piattaforma gemella, LearnCloud, è un servizio LER ospitato.

## A chi è rivolto

Segreterie, progettisti di programmi e team di [[edtech-platform|piattaforma]] che vogliono micro-credenziali portabili; sviluppatori che costruiscono tutor o dashboard sui registri degli studenti; studenti che vogliono un solo portafoglio tra scuole, club e datori di lavoro.

## Note e avvertenze

Le funzioni rivolte all'IA si appoggiano a livelli di chat a pagamento, e il connettore legge un portafoglio solo se lo studente lo concede. L'emissione in produzione è un'azione del mondo reale: la documentazione per gli agenti dice che un invio non si può richiamare, e il seed nel `.env` di una cartella è tutta l'autorità dell'emittente, quindi la regola dello staging per primo nella CLI non è una formalità. I badge digitali hanno una lunga storia di scarsa adozione, e un formato standard risolve la verifica, non se qualcuno verifica.

La stessa fondazione gestisce LearnCloud, ScoutPass (il portafoglio del World Scouting, che dice di aver emesso oltre 70,000 badge nella prima settimana), SuperSkills! con la LEGO Foundation, Metaversity, lo Skills Bridge e l'Internet of Education.

## Concetti collegati

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
