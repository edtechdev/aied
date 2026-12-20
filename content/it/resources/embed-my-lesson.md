---
title: "EmbedMy Lesson"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-13T14:40:00-05:00"
type: resource
summary: "Un'app e un connettore open source per ChatGPT, Claude e Grok che trasforma una lezione descritta in un'attività H5P giocabile — uno qualsiasi dei 55 tipi di contenuto — dentro la risposta della chat, e restituisce un file .h5p per Moodle o WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**EmbedMy Lesson** porta la creazione di contenuti H5P dentro una chat di IA. Descrivi un quiz, un video interattivo o uno scenario ramificato e la risposta contiene un'attività funzionante che si riproduce sul posto, più un file `.h5p` da caricare in Moodle, WordPress o qualsiasi altro sito H5P. Funziona come connettore per ChatGPT, Claude e Grok; l'indirizzo per una chat che accetta connettori personalizzati è `https://mcp.embed-my.org/mcp`.

## Cosa puoi farci

**Costruisci una [[formative-assessment|verifica]] senza installare H5P.** Un'attività H5P di norma richiede un sito H5P su cui crearla. Qui l'attività è scritta dalla chat e costruita nel browser, così un quiz di cinque domande, un esercizio in cui si trascinano le parole, un set di schede dialogo o un libro interattivo arrivano nella risposta senza nulla da ospitare. L'app conosce 55 tipi di contenuto H5P, li richiede per nome o ne sceglie uno da una descrizione.

**Trasforma il tuo materiale in un'attività.** Il punto di partenza può essere un argomento, un testo incollato, un PDF o un video da YouTube o Vimeo. Per il video, la chat non guarda il filmato: indichi la durata e che cosa dice, e questa colloca le domande in momenti che poi verifichi riproducendo l'attività fino in fondo.

**Porta il risultato altrove.** Ogni scheda scarica un pacchetto `.h5p` standard, così un artefatto creato in una chat può essere consegnato attraverso la [[learning-design|progettazione del corso]] e l'LMS dell'istituzione.

**Itera chiedendo.** «Rendi più facile la seconda domanda» produce una nuova scheda con l'attività modificata, non una sessione nell'editor.

## A chi è rivolto

Insegnanti e progettisti didattici che vogliono interattività in stile H5P senza un server, un plugin da installare o un editor H5P da imparare. Va bene anche per chi usa già l'[[generative-ai|IA generativa]] per i materiali didattici e vuole il risultato in un formato portabile anziché in un muro di testo. Un'app di chat che accetta connettori è l'unico prerequisito, e quell'abbonamento è il costo reale.

## Note e avvertenze

È gratuito, con licenza MIT e senza account; il sito dice che i file restano sul dispositivo e che il server non conserva nulla, con i dettagli nella sua pagina sulla privacy. L'affermazione di efficienza — circa il 70% di un'attività è scritto dalla build nel browser, 1,730 token contro 5,680 per la stessa lezione chiesta in modo diretto — è la misurazione del progetto stesso sull'output del [[llm|modello]], utile come direzione più che come benchmark. Le domande generate sono della chat, quindi ogni attività va controllata prima che gli studenti la incontrino. I pacchetti sono costruiti con le librerie H5P attuali e richiedono Moodle 4.5.11, 5.0.7, 5.1.4 o successivo, oppure il plugin H5P per WordPress 1.17 o successivo. Il sito non è affiliato a H5P Group.

## Concetti collegati

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
