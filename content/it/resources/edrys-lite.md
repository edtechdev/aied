---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Un'aula di laboratorio remoto open source e basata sul browser: gli studenti entrano da un link, condividono apparecchiature reali in una stazione e lavorano insieme in stanze, con un server di sviluppo locale che permette a un agente di IA di costruire il laboratorio e a un agente tutor di rispondere agli studenti durante la lezione."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**edrys-Lite** è un'aula di laboratorio remoto che gira interamente nel browser. Un [[teacher-role|docente]] scrive una lezione come file `lab.yml` che ne nomina le stanze, le stazioni e i moduli; gli studenti aprono un link, e chi occupa la stazione condivide apparecchiature reali —un Arduino, un robot, uno strumento seriale— con tutti nella stanza tramite una connessione peer-to-peer. Non c'è nulla da installare su un server, nessun database e nessun account: l'identità è una coppia di chiavi generata nel browser, e lo stato della lezione è sincronizzato con un CRDT, così due studenti che modificano lo stesso codice non si sovrascrivono.

Dove WebRTC è bloccato da una rete, la lezione può ricorrere a un relè WebSocket, che è l'unico pezzo di infrastruttura che un'istituzione potrebbe dover gestire da sé.

## Che cosa puoi farci

Una **stazione** è una scheda del browser collegata a hardware. Una **stanza** raggruppa studenti e può essere spostata, divisa in sottogruppi o bloccata perché solo il docente sposti le persone tra le stanze. Un **modulo** è un riquadro —un editor, un terminale, un plotter seriale, una superficie video, un quiz— e i moduli comunicano tra loro tramite una piccola API in tempo reale, così le misure di una stazione possono comparire nel grafico di uno studente e il codice di uno studente può girare sulla scheda della stazione. Il progetto include una libreria di moduli e modelli di laboratorio: sistemi embedded per un corso della TU Bergakademie Freiberg, robotica ROS2, un modello iniziale web-serial, un modello per Arduino Alvik.

Questo ne fa un [[virtual-labs|laboratorio remoto]] per le classi che hanno davvero hardware ma non abbastanza, più che un [[simulation|simulatore]]. L'apparato resta reale; ciò che passa online è il banco, la coda e la stanza.

### I due agenti

Il progetto ha aggiunto uno strato di IA alla fine del 2026, e i due agenti sono volutamente asimmetrici.

**Un agente docente** gira nel server di sviluppo locale (`edrys-dev`) ed è il tuo agente di programmazione —Claude Code o Copilot— collegato via MCP. Modifica `lab.yml` e i tuoi moduli da un pannello di chat agganciato accanto alla lezione dal vivo, e può leggere la lezione in corso: stanze, utenti, quale modulo ha inviato quale messaggio e gli errori del tuo codice. Un pulsante «Esegui» collegato a nessuno diventa visibile come un messaggio che non è mai arrivato, invece che come una supposizione tratta dalla configurazione.

**Un [[pedagogical-agent|agente tutor]]** è offerto agli studenti con un pulsante nella barra della lezione. Risponde alle domande sul laboratorio nella lingua dello studente, dando indizi invece di soluzioni, e legge il `lab.yml` corrente e ciò che i moduli nella stanza di quello studente condividono. Un `tutor.md` accanto al file del laboratorio lo guida —«l'attività 2 riguarda i valori di ritardo, non dare i numeri»— e gli studenti non ricevono mai quel file.

Ogni domanda avvia un processo separato senza strumenti, senza server MCP e senza nessuna delle tue impostazioni, in una cartella vuota, così uno studente non può raggiungere i tuoi file o la tua shell attraverso il tutor. Per gli agenti che non hanno un unico interruttore «nessuno strumento», il server disattiva ogni strumento e scarta comunque qualsiasi risposta che ne abbia usato uno. I limiti di frequenza valgono per studente all'ora e per classe, la chat è cifrata tra browser e scheda del docente, e agli studenti viene detto che risponde un'IA e che il docente può leggere la conversazione.

## A chi è rivolto

Corsi che possiedono già le apparecchiature e non possono far sedere tutti davanti: sistemi embedded, robotica, controllo e strumentazione, e la versione scolastica dello stesso problema, dove un solo Arduino serve una classe. È anche per sviluppatori che vogliono costruire moduli di laboratorio invece di una piattaforma: i moduli sono normali componenti web e il file della lezione è un breve documento YAML.

## Note

Il software è gratuito con licenza Mozilla Public License 2.0. **Gli agenti non sono gratuiti nello stesso senso**: ogni domanda consuma credito sull'account con cui l'agente ha effettuato l'accesso, e rispondere a una classe con un piano personale di Claude o [[generative-ai|ChatGPT]] può violare i suoi termini, quindi una classe ha bisogno di una chiave API. Il tutor richiede Node.js 20 o successivo e un agente di programmazione locale, il che significa che la macchina del docente fa parte dell'aula: la scheda deve restare aperta mentre gli studenti lavorano.

I limiti sono onesti. Il tutor non vede lo schermo né il terminale di uno studente, quindi gli chiede di incollare l'output. `tutor.md` non è un deposito di segreti, perché uno studente determinato può convincere il tutor a ripeterlo. Entrambi gli agenti sbagliano, e il progetto lo dice: prova prima il laboratorio come studente in un secondo browser, leggi qualsiasi codice scritto da un agente prima che venga eseguito su una stazione e controlla le domande nelle prime sessioni.

La piattaforma è descritta in un capitolo di convegno: Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Quel capitolo non è ad accesso aperto, quindi tutto quanto sopra proviene dalla documentazione, dai repository e dal blog del progetto; il suo abstract descrive la stessa architettura —WebRTC per il trasporto, Yjs per lo stato distribuito, il design senza server argomentato come scalabilità e resilienza, e la condivisione dei moduli come OER.

## Perché sta accanto ai laboratori virtuali e remoti

È un'implementazione concreta dell'assetto che la letteratura continua a descrivere e raramente costruisce: apparato reale, accesso remoto, più studenti su un'unica postazione, nessun server da mantenere. Porta anche la [[pedagogy|pedagogia]] allo stesso modo di un banco di laboratorio —il lavoro di progettazione sta nel file della lezione e nelle attività, non nella piattaforma—, che è la lacuna che la [[meta-analysis-systematic-review|scoping review]] sui laboratori remoti nomina. E colloca l'assistenza di [[llm|LLM]] dove quella letteratura è più scarsa, dentro la sessione di laboratorio anziché accanto a essa, con una separazione esplicita tra l'agente che costruisce e l'agente che aiuta.
