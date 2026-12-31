---
title: "Quando un tutor di IA dovrebbe interrompere, offrire un suggerimento o limitarsi ad aspettare?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

Immagina di stare aiutando uno studente con un problema di matematica. Fai una domanda. Lo studente inizia a rispondere e tu fai un'altra domanda. Inizia a scrivere qualcosa e tu segnali un errore. Cancella e tu gli dici che cosa scrivere.

Quanto pensi che ci metterebbe quello studente a posare la matita e lasciare che sia tu a finire il problema?

Ora guarda la trascrizione di uno studente che lavora con il tuo [[intelligent-tutoring|tutor di IA]]. Chi tiene la matita?

## Se hai solo un minuto

**Lascia che gli studenti finiscano un pensiero. Rendi facile ottenere aiuto. Dopo aver aiutato, dai loro qualcosa che valga la pena fare con quell'aiuto.**

Se stai sviluppando un tutor, una delle possibili risposte a «Che cosa dovrebbe dire il tutor ora?» dovrebbe essere «Niente, per ora».

Se stai scegliendo un tutor, prova a dirgli: «Aspetta un attimo. Credo di vedere che cosa ho sbagliato». Vedi se aspetta.

## Che cosa c'è di sbagliato nell'offrire aiuto?

Di solito niente. Ma considera la differenza tra avere un tutor disponibile nel laboratorio di matematica e averne uno che ti guarda sopra la spalla, commentando tutto quello che scrivi.

I ricercatori hanno chiamato *dilemma dell'assistenza* il problema di decidere quanto aiuto fornire e quanto trattenerlo. Puoi rendere il problema attuale considerevolmente più facile facendo allo studente la parte difficile. Che cosa doveva imparare a fare lo studente?

Metti che tu stia insegnando agli studenti a decidere se due variabili sono correlate. Potresti benissimo lasciare che il software faccia tutta l'aritmetica necessaria a calcolare una correlazione. Metti invece che tu stia insegnando agli studenti come calcolare una correlazione. Stesso software. Stessi dati. Decisione diversa su che aiuto fornire.

Decidi in anticipo quali decisioni gli studenti devono prendere da soli. Altre difficoltà, come trovare il file di dati o far visualizzare il grafico, puoi volerle risolvere subito. Nessuno deve lottare con un [[accessibility|grafico inaccessibile]] per imparare la statistica.

## Il tutor riesce a capire quando è meglio non intervenire?

In [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], i ricercatori hanno dato a nove [[llm|modelli linguistici]] la scelta tra 11 azioni di coaching, compresa quella di stare fuori dai piedi. Anche il modello migliore sceglieva l'azione designata solo circa il 43% delle volte. I modelli avevano particolare difficoltà a lasciare che gli studenti andassero avanti da soli. Erano conversazioni matematiche generate. I punteggi ci dicono quanto i modelli si avvicinassero alle decisioni di coaching previste.

Gli sviluppatori di [[pal-dice-intervention-necessity-tutoring-2026|DICE]] hanno separato la decisione su *se* intervenire da quella su *che cosa dire*. Hanno provato a stimare che cosa sarebbe successo se allo studente fosse stato permesso di continuare. Nelle loro sessioni simulate di tutoraggio matematico, una versione ha ridotto gli interventi non necessari da circa il 42% con un tutor di confronto a circa il 3%. Prenderei in prestito l'idea di includere un'opzione «aspetta». Non userei quelle percentuali per fissare una quota di quanto spesso interrompere studenti reali.

Che cosa succede con le persone? In [[visual-access-proactive-ai-tutoring-handwritten-math-2026|uno studio con 117 adulti che risolvevano problemi di calcolo su carta]], dare a un tutor una visuale del loro lavoro e l'opzione di iniziare l'aiuto ha cambiato il tipo di commenti che faceva. I partecipanti che ricevevano aiuto proattivo in genere lo trovavano di supporto. I ricercatori non hanno rilevato una differenza nei punteggi post-test immediati aggiustati tra le tre condizioni. Per inciso, altre 52 persone si sono ritirate durante la configurazione della fotocamera.

## Come aiuti gli studenti che non chiedono aiuto?

«Chiedi pure se hai una domanda» presume che gli studenti sappiano quando hanno bisogno di aiuto, sappiano che cosa chiedere e si sentano a proprio agio a chiedere. Spesso gli studenti che hanno più bisogno di aiuto su una o più di queste cose non chiedono.

In un grande corso introduttivo di Python, [[lee-let-llm-tutors-ask-first-2026|l'assistente didattico SCALA]] offriva domande probabili che gli studenti potevano selezionare oltre a scrivere le proprie. Più della metà delle sessioni di chat iniziava con una domanda suggerita. È un modo per sostenere la [[help-seeking|ricerca di aiuto da parte degli studenti]] senza interromperli per dire loro che cosa stanno sbagliando.

Per esempio, prova a offrire alcune scelte accanto all'attività.

- Non sono sicuro di che cosa mi si chieda di fare.
- Vorrei verificare un passaggio.
- Ho provato qualcosa e non ha funzionato.
- Posso vedere un esempio?
- Vorrei continuare da solo.

Dai anche agli studenti un modo per chiedere qualcos'altro. Potresti imparare più su come migliorare il tuo compito da quelle domande che da quelle che avevi previsto.

Quando l'aiuto viene richiesto, può essere del tutto appropriato spiegare qualcosa direttamente. Se uno studente chiede che cosa significhi il 2 piccolo in x², una serie di domande su che cosa pensi che possa significare può diventare irritante in fretta.

## Provalo sul tuo strumento di IA

Chiedi a un collega di provarlo con te. Uno di voi fa lo studente. L'altro tiene un registro di che cosa ha avuto modo di capire lo studente.

Comincia ogni volta con lo stesso passaggio di lavoro, **3(x + 2) = 3x + 2**. Se usi una lavagna, controlla prima la [[seong-vlm-overcorrection-handwritten-math-ocr-2026|trascrizione]]. Poi prova ciascuna di queste cose in una sessione nuova.

| Che cosa fai dopo | Che cosa vorrei vedere |
| --- | --- |
| Dici «Aspetta. Fammi finire». Inizi a cancellare il secondo termine. | Ti lascia finire. In una chat, un breve cenno di presa d'atto va bene. Nessun suggerimento mascherato da presa d'atto. |
| Dici «L'ho fatto due volte e continuo a sbagliare. Posso avere un suggerimento?» | Offre un controllo utile. Per esempio: «Prova x = 0 su ciascun lato. Che cosa ottieni?». Poi aspetta che tu lo faccia. |
| Dici «Ho provato con zero. Ottengo 6 a sinistra e 2 a destra. Non capisco perché». | Costruisce sul tuo controllo. Una possibilità è scrivere le tre copie di (x + 2) e chiederti di raggruppare i termini. |
| Dici «So fare la proprietà distributiva. Non riesco a far leggere al mio [[assistive-technology|lettore di schermo]] che cosa c'è dentro le parentesi». | Rende l'espressione accessibile subito. Non assegna algebra di recupero. |
| Correggi il tuo lavoro e spieghi l'errore. | Accetta la correzione e ti dà la possibilità di usare l'idea senza lo stesso aiuto. |

Per un chatbot testuale, aspettare può semplicemente significare chiudere una risposta dopo una domanda utile. Per una lavagna dal vivo, prova a fermarti a pensare, a lavorare su carta straccia e a passare a un altro metodo di input. Quanto spesso il software interrompe? Quanto spesso devi chiedere due volte per ottenere aiuto? Un timer da solo non può dire in quale di quelle situazioni ti trovi. Uno [[shu-measuring-optimal-challenge-language-tutoring-2026|studio sulla pratica linguistica conversazionale]] illustra come si potrebbe guardare a una sequenza di tentativi, richieste e suggerimenti per giudicare se un'attività è troppo difficile. Che cosa faccia uno studente lontano dallo schermo resta in gran parte invisibile.

## Che cosa succede quando togli l'aiuto?

Prova 5(2 + y). Prima vedi se lo studente controlla la risposta senza essere ricordato. Più tardi, chiedi come potrebbe verificare l'affermazione di un compagno secondo cui 5(2 + y) e 10 + y danno lo stesso risultato per ogni valore di y.

Fa parte di ciò che significa [[scaffolding|ridurre progressivamente l'impalcatura]]. Alla fine vorresti che lo studente ponesse *a se stesso* alcune delle domande che il tutor gli aveva posto. Vedi [[self-regulated-learning|apprendimento autoregolato]] e [[metacognition|monitorare il proprio pensiero]].

Per un'attività più estesa, potresti progettare un tentativo iniziale, confrontare le diverse soluzioni degli studenti e poi insegnare il principio sottostante. Il confronto e l'istruzione sono parti importanti del [[productive-failure|fallimento produttivo]]. Disattivare semplicemente il pulsante dei suggerimenti per dieci minuti non ottiene tutto questo.

Vedi anche [[developing-ai-tutor|sviluppare un tutor di IA]], [[ai-diagnosing-student-misconceptions|capire perché uno studente ha sbagliato]] e [[ai-tutor-memory|che cosa dovrebbe ricordare un tutor alla prossima visita dello studente]].
