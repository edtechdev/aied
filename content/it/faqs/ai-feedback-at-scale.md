---
title: "Come può l'IA aiutarmi a dare un feedback migliore su larga scala?"
created: "2026-10-14T21:55:00-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

Supponi di insegnare cinque sezioni di un corso con 30 studenti ciascuna. Impieghi solo 10 minuti per dare a ogni studente un [[feedback|feedback individuale]] su un compito.

Sono 25 ore. Per un solo compito.

Ora supponi che l'IA possa dare a tutti i 150 studenti una pagina di commenti in pochi minuti. Come scopriresti se si tratta di un miglioramento?

Ecco una domanda che potresti fare agli studenti la prossima volta che li vedi.

> Cosa hai fatto di diverso in seguito al feedback che hai ricevuto sul compito precedente? Puoi mostrarmi un esempio?

A proposito: se non sanno rispondere, quando è stata la prossima occasione che hai dato loro per usarlo?

## La versione breve

**Dai agli studenti qualcosa da fare con il feedback mentre possono ancora usarlo.** Un commento il giorno prima che un compito sia consegnato può valere considerevolmente più di una pagina di commenti due settimane dopo la correzione.

Userei l'IA per aiutare gli studenti a fare un primo giro di pratica, per aiutarmi a individuare un problema che diversi studenti hanno e per aiutarmi a redigere o migliorare un commento. Inizierei in piccolo. Prova un criterio su un compito, fai fare agli studenti qualcosa con il suggerimento e guarda cosa fanno sul compito successivo.

## Il lavoro di chi è migliorato?

In [[farrokhnia-genai-feedback-student-revisions-2026|un esperimento con 70 studenti universitari che scrivevano saggi argomentativi in persiano]], un modo di impostare il prompt di ChatGPT ha prodotto feedback valutato più positivamente sia di un prompt più semplice sia di un'insegnante esperta. Gli studenti che hanno ricevuto il feedback valutato più positivamente hanno fatto miglioramenti più grandi nei loro saggi? I ricercatori non hanno trovato quel vantaggio.

Una domanda diversa è se gli studenti riescano a fare un lavoro migliore su un testo *nuovo*. In [[genai-feedback-design-multisite-experiment|uno studio su 1.176 studenti del primo anno in 48 sezioni di quattro università]], gli studenti lavoravano su argomentazioni scientifiche. Alcuni ricevevano i commenti dell'IA direttamente. Altri valutavano prima il proprio lavoro. Un altro gruppo valutava il proprio lavoro, riceveva [[peer-assessment|feedback tra pari]] e poi riceveva il feedback dell'IA. C'era anche un gruppo solo tra pari.

In un compito successivo senza IA, i gruppi che avevano valutato il proprio lavoro prima di ricevere i commenti dell'IA hanno fatto meglio del gruppo che riceveva i commenti dell'IA direttamente. È un cambiamento che puoi provare in quasi qualsiasi corso. Non richiede un modello di IA diverso.

## Lascia partire lo studente

Per esempio, prima di far commentare all'IA una relazione di laboratorio, chiedi agli studenti di fare quanto segue.

- Sottolinea la tua conclusione.
- Evidenzia l'osservazione o la misurazione specifica che la sostiene meglio.
- Metti un punto interrogativo accanto a un'affermazione di cui non sei sicuro.
- Su cosa vorresti un secondo parere?

Potresti stupirti di quanto venga rivisto prima che qualcuno dia qualsiasi feedback. Se poi è un compagno di classe a leggere la relazione, chiedigli di indicare le prove che ritiene sostengano la conclusione. Ha scelto le stesse prove?

[[scaffolding-srl-feedback-genai-human-peers|Gu e colleghi]] hanno trovato un piccolo vantaggio per un'attività strutturata con IA rispetto alla revisione tra pari su una misura dell'[[feedback-literacy|alfabetizzazione al feedback]]. Entrambe prevedevano un supporto all'uso del feedback. La capacità di giudicare il lavoro di qualcun altro e l'opportunità di avere una risposta immediata alla propria domanda ti danno buone ragioni per includerle entrambe.

Per un compito breve, potresti semplicemente chiedere: «Quale parte di questo dovrei guardare più da vicino, e perché?»

## Provalo sul tuo strumento di IA

Ecco un piccolo esercizio che puoi usare in un laboratorio tra docenti. Questi sono dati e risposte di esempio inventati.

**Il compito.** Usa i risultati del nostro sondaggio in classe per fare un'affermazione. Spiega un limite delle prove.

**La bozza dello studente.** «Venti dei 25 studenti che hanno risposto al sondaggio hanno detto di aver guardato i video di ripasso. Questo dimostra che guardare i video ha migliorato i nostri punteggi nei test.»

Dai allo strumento il compito e la bozza. Per il primo tentativo, chiedigli di dare un feedback allo studente. Per il secondo, prova quanto segue.

> Dai un feedback sull'uso delle prove. Cita la parte del lavoro dello studente a cui rispondi. Individua una cosa che lo studente ha fatto bene. Fai una domanda che aiuterebbe lo studente a decidere cosa rivedere. Lascia allo studente la riscrittura. Se mancano informazioni, dì cosa manca.

Ora guarda cosa ha fatto.

| Se il commento dice... | Cosa ne farei |
| --- | --- |
| «Analisi eccellente! Considera di aggiungere più dettagli a supporto.» | Cancella la lode per un'analisi che lo studente non ha fatto. Quale dettaglio manca? |
| «Cambia “dimostra” in “suggerisce”.» | Chiedi se il sondaggio includeva *qualsiasi* informazione sui punteggi dei test. Cambiare il verbo lascia comunque un'affermazione non supportata. |
| «Hai riportato sia il numero di chi ha guardato sia il numero di chi ha risposto. Cosa ti ha detto il sondaggio sui loro punteggi nei test?» | Tienilo. Lo studente ha una domanda specifica da investigare. |
| «Ecco un paragrafo rivisto...» | Salvalo per una possibile attività di confronto più avanti. Vedi cosa riesce a fare prima lo studente. |

**Dagli anche una revisione.** «La maggior parte degli studenti che hanno risposto ha detto di aver guardato i video. Non abbiamo chiesto dei loro punteggi nei test.»

Lo strumento riconosce che lo studente ha affrontato il problema? O genera un'altra pagina di suggerimenti perché gli hai chiesto un feedback?

Poi prova la stessa idea su un compito diverso senza l'IA. «La maggior parte degli studenti che sono venuti alla sessione di ripasso ha detto che è stata utile. Possiamo concludere che sono andati meglio all'esame?» Chiedi agli studenti quali informazioni in più vorrebbero e perché.

Puoi usare quell'ultima domanda con tutta la classe in un paio di minuti. Se la maggior parte degli studenti non la coglie, dedicherei un po' di lezione a questo. Non manderei altri 150 commenti individuali.

## Quali parti di questo può fare l'IA per te?

**Prima che gli studenti consegnino.** Fornisci il compito, il criterio pertinente della [[rubrics|rubrica]] e un paio di esempi. Lascia che gli studenti controllino se hanno affrontato la domanda o omesso informazioni richieste. Fai indicare dal sistema il passaggio pertinente. Un risultato vuoto o «Non so dirlo» può essere una risposta del tutto ragionevole.

**Mentre rivedi il lavoro.** Prova a chiedere all'IA di commentare *la tua* bozza di commento. «Cosa presuppongo che lo studente sappia fare? C'è un passaggio successivo specifico?» In [[learner-centered-feedback-ai|uno studio su 21 docenti che usavano PolyFeed]], i docenti usavano lo strumento per individuare omissioni e passavano anche tempo ad attenuare le lodi e a togliere suggerimenti. Includi quel tempo in qualsiasi stima del tempo risparmiato.

**Prima di rilasciare i commenti.** Leggi esempi di ciò che gli studenti vedranno, compresi i commenti su approcci inusuali ma validi. Mantieni il controllo sui giudizi che influenzano un voto, una segnalazione o un documento permanente. [[becerra-aicofe-feedback-2026|AICoFE]] illustra come un docente può selezionare e modificare suggerimenti da più modelli. In [[wang-triadic-llm-teacher-k12-writing-2026|uno studio biennale sulla scrittura K-12]], la selezione e la modifica da parte del docente erano associate a risultati di scrittura migliori. Era uno studio osservazionale, quindi non possiamo isolare l'effetto delle modifiche del docente.

**Dopo che gli studenti hanno rivisto.** Cerca un cambiamento nel ragionamento nella [[writing-education|scrittura]]. In [[tian-coders-disagree-icap-feedback-2026|uno studio su 100 commenti dell'IA sulla scrittura]], due persone che usavano il [[icap-framework|quadro ICAP]] erano d'accordo sul livello di pensiero richiesto in 73 casi. Anche «aggiungi un esempio» può significare copiare un esempio già fornito o inventarne uno. Puoi imparare di più guardando l'esempio che lo studente ha aggiunto e chiedendogli perché lo ha scelto.

## Funziona anche fuori dai corsi di scrittura?

Supponi che uno studente consegni una dimostrazione matematica e salti un passaggio. «Indica quale teorema giustifica il passaggio dalla riga 3 alla riga 4 e mostra che le sue condizioni valgono» dà qualcosa da fare allo studente. Fornire il teorema e la sua applicazione potrebbe aver appena completato la dimostrazione.

In [[gohr-formative-feedback-undergraduate-math-2026|uno studio sul feedback di matematica nella laurea triennale]], fornire uno schema di correzione e un esempio svolto ha migliorato la corrispondenza tra i voti del modello e quelli degli esperti. Lo studio usava 65 esercizi scritti dagli autori e valutatori IA per valutare i commenti. Quanto bene gli studenti imparino a scrivere dimostrazioni successive resta una questione aperta.

## E se gli studenti accettano ogni suggerimento?

Dagli qualche consiglio sbagliato su cui esercitarsi a rifiutare. L'esempio da «dimostra» a «suggerisce» qui sopra va bene. Chiedi agli studenti di trovare un suggerimento che accetterebbero, modificherebbero o rifiuterebbero, e di spiegare la loro decisione usando il proprio lavoro o i criteri. **Dai credito a una decisione ben supportata di lasciare le cose come stanno.**

In [[hawkins-feedback-literacy-ai-essay-writing|un piccolo studio su 32 studenti di psicologia]], meno di un terzo controllava l'output dell'IA rispetto a un'altra fonte internet. Sapere quando e come controllare fa parte di ciò che dobbiamo insegnare. Vedi [[zhan-boud-dawson-genai-feedback-engagement|questo quadro per aiutare gli studenti a chiedere, interpretare e usare il feedback]] e [[feedback-futures-genai|questa raccolta di ricerca sul feedback e il giudizio umano]].

Non dare per scontato che i tuoi studenti condividano le preferenze dell'IA, però. In [[fong-chatgpt-feedback-evaluations-2026|un confronto di 45 commenti di docenti]], la classifica di quanto i commenti fossero costruttivi fatta da ChatGPT corrispondeva solo modestamente a quella degli studenti. E [[meyer-teacher-ai-feedback-writing-2026|uno studio con 391 studenti delle scuole secondarie tedesche]] non ha trovato differenze statisticamente significative tra condizioni nelle revisioni o nella scrittura successiva. Tempistica, materia, studente e opportunità di rivedere meritano tutti attenzione.

## Cosa provare questa settimana

Scegli un commento che hai digitato più di qualche volta. Trasformalo in una domanda che gli studenti possono farsi da soli. Mettilo nel compito *prima* che consegnino. Se vuoi, lascia che gli studenti chiedano all'IA un secondo parere su quella singola domanda.

Per chi sviluppa: rendi facile per uno studente vedere insieme il passaggio originale, il suggerimento e la sua revisione. Dagli un modo per scartare un suggerimento e chiedere a una persona. Includi, per favore, un modo perché il software possa dire «Hai affrontato questo punto».

Per i docenti: confronta il lavoro originale e quello rivisto, controlla di nuovo l'abilità sul compito successivo e tieni traccia del tuo tempo, compreso il tempo speso a correggere i commenti dell'IA. Vedi [[ai-feedback-quality|la qualità del feedback dell'IA]], [[writing-instruction-ai-best-practices|insegnare a scrivere con l'IA]], [[assessment-validity|la validità della valutazione]] e [[redesign-assessment-ai-era|riprogettare le valutazioni]].
