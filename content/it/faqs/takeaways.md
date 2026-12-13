---
title: "Quali sono i principali insegnamenti della ricerca sull'IA in educazione e cosa dovremmo fare diversamente?"
created: "2026-12-11T20:33:00-05:00"
updated: "2026-12-12T20:10:00-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
contributors: [editor]
confidence: high
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
ai_assist:
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-11"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

## Se hai solo un minuto

Probabilmente l'insegnamento più importante della [[ai-education|ricerca sull'IA in educazione]] è che **l'IA può aiutarti a rendere meglio in un compito mentre ti rende meno capace di fare un lavoro simile da solo.**

Può anche aiutarti a imparare a fare cose che prima non sapevi fare.

Per esempio, supponiamo che tu abbia dato a quasi 1.000 studenti delle [[secondary-education|scuole superiori]] alcuni problemi di matematica da esercitare. Alcuni studenti potevano usare libri di testo e appunti, altri potevano usare anche un [[conversational-ai|chatbot]] di IA generalista, e un terzo gruppo aveva accesso a un [[intelligent-tutoring|tutor IA]] progettato con l'aiuto dei loro insegnanti.

**Quale gruppo ti aspetteresti che rendesse meglio in un esame successivo, quando nessuno degli studenti poteva usare l'IA?**

Ecco cosa hanno trovato [[generative-ai-guardrails-harm-learning|Bastani e colleghi (2025)]].

| Studenti che hanno usato… | Prestazione nei problemi di pratica | Prestazione in un esame successivo senza IA |
| --- | --- | --- |
| Nessuna IA | Gruppo di confronto | Gruppo di confronto |
| Un chatbot di IA generalista | 48% in più | 17% in meno |
| Un tutor IA progettato per sostenere l'apprendimento | 127% in più | Nessuna differenza significativa |

Entrambi gli strumenti di IA usavano lo stesso modello di base (GPT-4). Gli insegnanti hanno aiutato a progettarne uno per fornire suggerimenti, anticipare gli errori comuni e guidare gli studenti attraverso i problemi. L'altro era simile a ciò che gli studenti possono incontrare usando un chatbot generalista. Le percentuali sono differenze relative rispetto al gruppo che si è esercitato senza IA.

Nota incidentalmente che anche gli studenti che hanno reso **il 127% in più** nei problemi di pratica non hanno reso in modo significativamente migliore all'esame.

In un altro [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|esperimento con studenti universitari di fisica]], però, gli studenti che usavano un tutor IA progettato appositamente hanno ottenuto più del doppio dei [[learning-gains|guadagni di apprendimento]] mediani degli studenti di una classe di [[active-learning|apprendimento attivo]], in meno tempo. Riguardava due lezioni specifiche, con l'apprendimento misurato poco dopo.

Quindi l'IA aiuta o danneggia l'apprendimento?

Beh, se qualcuno ti aiuta con i compiti, questo aiuta o danneggia il tuo apprendimento?

Probabilmente dipende molto da cosa fai tu e cosa fa l'altra persona.

Se dovessi ridurre le implicazioni di migliaia di articoli di ricerca a poche raccomandazioni, sarebbero le seguenti.

- **Fai attenzione a cosa sta imparando a fare la persona che usa l'IA.** Completare con successo un'attività educativa e imparare da quell'attività sono due cose diverse.
- **Usa l'IA per creare ulteriori occasioni di esercitarti, ricevere [[feedback|feedback]], esplorare idee e applicare ciò che stai imparando.** Sii particolarmente attento a usarla per eliminare quelle occasioni.
- **Non dare per scontato che riconoscerai quando l'IA sbaglia, o quando stai diventando troppo dipendente da essa.** Non siamo particolarmente bravi in nessuna delle due cose (vedi [[automation-bias|bias di automazione]] e [[metacognition|metacognizione]]).
- **Riconsidera alcune delle nostre pratiche educative esistenti.** L'IA sta mettendo in luce problemi nel modo in cui abbiamo tradizionalmente insegnato, valutato, motivato e sostenuto gli studenti.
- **Impara di più su come le persone imparano.** Capire l'apprendimento, la motivazione, il comportamento umano e l'insegnamento efficace ti servirà probabilmente più a lungo che saper usare un particolare strumento di IA.

## Chi sei?

- [Sono uno studente](#se-sei-uno-studente)
- [Sono un docente o un insegnante](#se-sei-un-docente-o-un-insegnante)
- [Sono un genitore o mi prendo cura di un minore](#se-sei-un-genitore-o-ti-prendi-cura-di-un-minore)
- [Sono un progettista didattico](#se-sei-un-progettista-didattico)
- [Mi occupo di sviluppo professionale dei docenti](#se-ti-occupi-di-sviluppo-professionale-dei-docenti)
- [Sviluppo software educativo o strumenti di IA](#se-sviluppi-software-educativo-o-strumenti-di-ia)
- [Sono un amministratore educativo o un responsabile delle politiche](#se-sei-un-amministratore-educativo-o-un-responsabile-delle-politiche)
- [Conduco ricerca in educazione](#se-conduci-ricerca-in-educazione)

Potresti trovare utili anche alcuni dei suggerimenti pensati per gli altri gruppi.

## Se sei uno studente

**La versione breve.** Alcuni dei modi più tentatori di usare l'IA per rendere la scuola più facile possono anche renderti più difficile riuscire nei corsi successivi e nella carriera. Per fortuna, ci sono modi relativamente semplici di usare l'IA che possono davvero aiutarti a imparare di più e a usare meglio il tuo tempo di studio.

### Quanto stai effettivamente imparando?

Pensa all'ultimo compito che hai completato con l'aiuto dell'IA.

- Se dovessi completare un compito simile domani senza IA, quanto bene pensi che andresti?
- Sapresti spiegare le tue risposte a qualcun altro? Sapresti spiegare perché alcune risposte alternative sarebbero sbagliate?
- Se l'IA ti avesse dato una risposta sbagliata, quanto è probabile che te ne saresti accorto?
- Ti è mai capitato di rendere bene nei compiti a casa e poi rimanere sorpreso da quanto sei andato male in un esame sullo stesso materiale?

Prima di leggere oltre, potresti davvero provare a rispondere a una delle domande di quel compito senza guardare le tue risposte precedenti.

Come sei andato?

### «Ma io ho capito tutto quello che l'IA mi ha spiegato.»

Probabilmente è vero. Purtroppo, capire qualcosa mentre qualcuno te lo spiega non significa necessariamente che riuscirai a ricordarlo o ad applicarlo più tardi.

Ti è mai capitato di guardare qualcuno suonare uno strumento musicale, praticare uno sport, disegnare un'immagine o risolvere un problema di matematica e pensare che sembrasse relativamente facile, finché non hai provato tu stesso?

Qualcosa di simile accade quando studi. Rileggere i tuoi appunti, guardare video e leggere spiegazioni generate dall'IA possono tutti darti una fuorviante *sensazione di sapere*.

Gli psicologi la studiano nell'ambito della [[metacognition|metacognizione]] (la nostra capacità di monitorare e regolare il nostro pensiero e il nostro apprendimento).

In uno [[kreijkes-llm-note-taking-reading-comprehension-2026|studio con studenti di sette scuole secondarie]], gli studenti hanno imparato eventi storici prendendo appunti, interagendo con un chatbot di IA o facendo entrambe le cose.

Gli studenti hanno trovato l'uso del chatbot più facile, più piacevole e più utile della presa di appunti.

Tre giorni dopo, gli studenti hanno ottenuto punteggi più alti dopo aver preso appunti che dopo aver usato solo il chatbot in **tutte e tre le misure di apprendimento**, compresa la [[reading-education|comprensione della lettura]].

Purtroppo, quanto *senti* di stare imparando non è necessariamente un buon indicatore di quanto stai effettivamente imparando.

### «Perché devo impararlo se l'IA può farlo per me?»

È davvero una buona domanda, e i tuoi docenti dovrebbero essere preparati a rispondere.

Ci sono certamente cose che probabilmente non avrai più bisogno di imparare a fare dedicandoci tanto tempo in futuro.

Tuttavia, supponiamo che tu stia assumendo qualcuno per preparare le tue tasse, progettare un ponte, diagnosticare una condizione medica o sviluppare software per la tua azienda.

Ti sentiresti a tuo agio ad assumere qualcuno che sapesse chiedere all'IA di fare quelle cose ma non sapesse dirti se i risultati erano corretti?

Una delle difficoltà nel diventare [[reducing-over-reliance|troppo dipendente dall'IA]] quando stai imparando qualcosa per la prima volta è che potresti saltare proprio alcune delle esperienze che alla fine ti permetterebbero di usare l'IA in modo efficace e di riconoscerne gli errori.

Più sai di una materia, più l'IA può potenzialmente esserti utile.

### Alcuni suggerimenti per studiare con l'IA

**1. Prova prima a rispondere tu alla domanda.**

Anche se sei abbastanza sicuro che sbaglierai.

Provare a rispondere a una domanda può aiutarti a identificare le lacune nella tua comprensione e darti qualcosa di specifico da cercare quando ricevi un feedback.

Se non hai assolutamente idea di dove iniziare, chiedi un [[worked-examples|esempio svolto]] di come si risolve un problema simile.

**2. Fatti interrogare dall'IA invece di farti solo spiegare le cose.**

Una delle strategie di studio più efficaci è la [[retrieval-spacing-interleaving|pratica di recupero]] (mettersi alla prova).

Per esempio, potresti provare il seguente prompt con materiale che ti è permesso condividere.

> Sto studiando per un esame introduttivo di psicologia. Fammi una domanda alla volta in base a questi obiettivi di apprendimento. Includi situazioni in cui devo applicare ciò che ho imparato. Aspetta la mia risposta prima di darmi un feedback. Se sbaglio qualcosa, aiutami a capire perché. Ogni tanto fammi una domanda diversa su qualcosa che ho mancato prima.

Probabilmente lo troverai più difficile che farti generare dall'IA una guida allo studio.

È in parte per questo che vale la pena farlo.

**3. Usa l'IA per aiutarti a capire perché stai sbagliando qualcosa.**

> Ecco come ho provato a risolvere questo problema. A che punto ho iniziato a sbagliare? Non risolvere ancora il resto del problema per me.

**4. Distribuisci lo studio su più giorni.**

Fatti aiutare dall'IA a pianificare diverse sessioni di studio più brevi. Ogni tanto torna indietro ed esercitati sul materiale delle settimane precedenti del semestre.

Riuscire a rispondere a una domanda cinque minuti dopo aver studiato qualcosa è un risultato considerevolmente più facile che riuscirci due settimane dopo.

**5. Chiedi una seconda opinione (soprattutto quando l'IA è d'accordo con te).**

Gli strumenti di IA a volte danno ragione agli utenti anche quando sbagliano (vedi [[ai-sycophancy|sfrenatezza dell'IA]]).

Controlla le informazioni importanti sul tuo libro di testo, sui materiali del corso, sulle fonti originali, con i docenti, con i tutor, ecc.

**6. Scopri quali usi dell'IA sono permessi in ogni compito.**

Qualcosa che è incoraggiato in un corso può essere considerato imbrogliare in un altro. Anche nello stesso corso, l'uso appropriato dell'IA può variare da compito a compito.

E se usi l'IA perché sei sopraffatto, confuso, in ritardo sul lavoro o hai paura di fallire, considera di far sapere al tuo docente che stai avendo difficoltà. Potresti avere molte più opzioni per [[help-seeking|ottenere aiuto]] di quanto pensi.

### Qualcosa da provare questa settimana

Prima del tuo prossimo esame, prevedi che voto prenderai. Poi fai un esame di prova senza guardare gli appunti e senza l'aiuto dell'IA.

Confronta il punteggio previsto e quello effettivo.

Potresti imparare qualcosa di considerevolmente più utile su come prepararti all'esame di quanto impareresti passando lo stesso tempo a rileggere i tuoi appunti.

**Vedi anche**

- [[study-with-ai|Come dovrei usare l'IA per studiare e imparare in modo efficace?]]
- [[prepare-students-ai-careers|Cosa dovrebbero imparare gli studenti per carriere in cui l'IA è la norma?]]
- [[verify-ai-output|Come insegno agli studenti a verificare l'output dell'IA?]]
- [[cognitive-offloading|Offloading cognitivo]]
- [[help-seeking|Ricerca di aiuto]]

## Se sei un docente o un insegnante

**La versione breve.** Se c'è una cosa che consiglierei di fare in risposta all'IA, sarebbe riconsiderare cosa devono effettivamente fare gli studenti per riuscire nel tuo corso. Quanto corrisponde a ciò che vuoi che imparino?

### Un piccolo esperimento mentale

Immagina uno studente che fa quanto segue.

- Non frequenta le tue lezioni né guarda i tuoi [[video-education|video didattici]].
- Non legge le letture assegnate.
- Usa l'IA per completare la maggior parte dei compiti a casa, dei saggi e dei post di discussione.
- Memorizza abbastanza informazioni per superare i quiz o gli esami rimanenti.
- Finisce il semestre con relativamente poche conoscenze o competenze aggiuntive.

Che voto potrebbe potenzialmente ricevere quello studente nel tuo corso?

Una A? Una B? Una C?

Ora immagina un altro studente che fa tutte le letture, frequenta le lezioni, fatica con i compiti, commette errori, riceve feedback e migliora sostanzialmente la propria comprensione e le proprie competenze nel corso del semestre.

Quello studente potrebbe potenzialmente ricevere un voto più basso del primo?

Se è così, potresti voler riconsiderare alcuni aspetti della progettazione del tuo corso e delle pratiche di valutazione.

Incidentalmente, una qualche versione di questo problema esisteva molto prima di ChatGPT.

### «Il mio problema più grande con l'IA è che gli studenti la usano per imbrogliare.»

È certamente una preoccupazione legittima.

Tuttavia, immagina che domani qualcuno inventi un [[ai-detection|rilevatore di IA]] completamente accurato che funzioni con ogni strumento di IA presente e futuro.

Quale percentuale dei tuoi studenti farebbe ora quanto segue?

- Leggere le letture assegnate?
- Iniziare a lavorare ai compiti prima?
- Studiare in modo più efficace?
- Cercare aiuto quando incontra difficoltà?
- Applicare il feedback che dai?
- Ricordare e usare ciò che ha imparato sei mesi dopo aver completato il tuo corso?

Eliminare un modo di evitare l'apprendimento non porta necessariamente gli studenti a impegnarsi nelle attività che li aiuterebbero a imparare.

E naturalmente al momento non abbiamo nulla che assomigli a un rilevatore di IA completamente accurato. I rilevatori esistenti possono identificare erroneamente la scrittura umana, non riuscire a identificare quella generata dall'IA e colpire in modo sproporzionato alcuni gruppi di studenti. Consiglierei di non usare i punteggi dei rilevatori per stabilire che uno studente ha imbrogliato.

Vedi [[should-we-use-ai-detectors|Dovremmo usare i rilevatori di IA?]].

### Riconsidera che cosa valutano i tuoi compiti

Supponiamo che uno dei tuoi obiettivi di apprendimento sia che gli studenti sappiano valutare la credibilità delle informazioni.

Chiedi agli studenti di scrivere un elaborato di ricerca che incorpori cinque fonti accademiche.

In precedenza, nel completare quel compito, gli studenti potevano dover fare tutto quanto segue.

1. Identificare una domanda su cui si può fare ricerca.
2. Cercare informazioni pertinenti.
3. Leggere e confrontare più fonti.
4. Valutare la credibilità di quelle fonti.
5. Conciliare risultati contrastanti.
6. Sviluppare e comunicare un'argomentazione basata sulle evidenze.

Ora l'IA può potenzialmente completare tutti e sei questi passaggi.

Anche se l'elaborato risultante è eccellente, quanto puoi inferire sulla capacità dello studente di fare una qualsiasi di quelle cose?

È una questione di [[assessment-validity|validità della valutazione]].

Potresti considerare di incorporare alcune delle seguenti attività nel compito.

| Invece di affidarti interamente a… | Potresti anche chiedere agli studenti di… |
| --- | --- |
| Una bibliografia | Spiegare perché hanno incluso una fonte e ne hanno scartata un'altra. |
| Una [[meta-analysis-systematic-review|rassegna della letteratura]] | Conciliare due risultati di ricerca apparentemente contraddittori. |
| Un problema di matematica risolto | Diagnosticare un errore nella soluzione di qualcun altro. |
| Una relazione di laboratorio | Spiegare un risultato inatteso e proporre un esperimento successivo. |
| Un programma per computer | Modificare il programma in risposta a un nuovo requisito. |
| Un post di discussione | Rispondere all'obiezione specifica di un compagno e riconsiderare la propria posizione iniziale. |
| Un elaborato finale | Spiegare due revisioni sostanziali che hanno fatto e perché. |

Naturalmente, l'IA può potenzialmente aiutare gli studenti a completare anche queste attività aggiuntive.

È una ragione per cui non passerei troppo tempo a cercare di inventare compiti completamente a prova di IA. Prova invece a raccogliere diversi tipi di evidenza dell'apprendimento degli studenti, comprese occasioni in cui dimostrino la loro comprensione in condizioni appropriate alla competenza che stai valutando.

Per un [[asynchronous-online-courses-ai|corso online asincrono]], questo potrebbe includere brevi colloqui individuali, spiegazioni registrate accessibili, casi interattivi o occasioni periodiche di applicare il materiale appreso in precedenza a situazioni non familiari.

Vedi [[redesign-assessment-ai-era|Riprogettare la valutazione per l'era dell'IA]].

### Riconsidera perché i tuoi studenti usano l'IA

Se uno studente usa l'IA per fargli completare i tuoi compiti, che cosa causa quel comportamento?

Forse lo studente…

- Vede poca rilevanza nel compito.
- Crede che tutti gli altri usino l'IA.
- Ha aspettato l'ultimo minuto.
- Non crede di essere capace di completare il compito con successo.
- Ha due lavori e si prende cura di familiari.
- Non sa come studiare o come iniziare.
- È più preoccupato di perdere punti che di imparare.
- Ha scoperto che può prendere un voto migliore facendo completare il compito all'IA.

Lo stesso intervento funzionerebbe ugualmente bene per tutti e otto questi studenti?

Probabilmente no.

Diverse teorie psicologiche ben consolidate possono aiutarci a ragionare su questi problemi.

| Teoria o quadro di riferimento | Domande che potresti porti sul tuo corso |
| --- | --- |
| [[self-determination-theory|Teoria dell'autodeterminazione]] | Gli studenti hanno scelte significative? Occasioni di sperimentare il successo? Legami con altre persone? |
| [[theory-of-planned-behavior|Teoria del comportamento pianificato]] | Che cosa credono gli studenti sull'uso dell'IA? Che cosa pensano che facciano i loro compagni? Quanto si sentono capaci di completare il lavoro da soli? |
| [[self-efficacy|Autoefficacia]] | Gli studenti hanno prove sufficienti di poter riuscire con le proprie forze? |
| [[self-regulated-learning|Apprendimento autoregolato]] | Gli studenti hanno imparato a pianificare, monitorare la propria comprensione, chiedere aiuto e adattare le proprie strategie di studio? |
| [[belonging|Appartenenza sociale]] | Gli studenti si sentono a loro agio nell'ammettere che stanno avendo difficoltà? |

Queste teorie suggeriscono molte più possibilità di affrontare l'[[ai-misuse-learning-harm|uso improprio dell'IA]] che aggiungere semplicemente un altro paragrafo al programma del corso.

Per esempio, se la procrastinazione contribuisce all'uso improprio dell'IA, potresti far completare agli studenti i primi cinque minuti di un compito importante in classe o come parte di un'attività online precedente.

Se gli studenti dubitano della propria capacità di riuscire, fornisci esempi delle difficoltà e dei miglioramenti di studenti precedenti, occasioni di esercitarsi a bassa posta e feedback che possano davvero usare prima di ricevere un voto finale.

### «Ma gli studenti useranno l'IA nelle loro carriere. Non dovremmo lasciarli usarla già ora?»

Spesso sì.

Tuttavia, considera la differenza tra ciò che un contabile esperto e uno studente principiante di contabilità potrebbero imparare usando l'IA per preparare un bilancio.

Il contabile può risparmiare tempo completando qualcosa che ha già imparato a fare. Lo studente può risparmiare tempo evitando l'attività attraverso la quale avrebbe imparato a farlo.

Potresti distinguere tra tre diversi obiettivi didattici.

- **Imparare a svolgere una competenza in modo indipendente.** Fai esercitare e dimostrare agli studenti la competenza da soli, con un supporto didattico appropriato.
- **Imparare a svolgere una competenza con l'IA.** Insegna agli studenti a usare l'IA in modo efficace e a riconoscerne e correggerne gli errori.
- **Imparare quando e se usare l'IA.** Chiedi agli studenti di confrontare le alternative e giustificare le loro decisioni.

Tutti e tre potrebbero essere obiettivi di apprendimento nello stesso corso.

### Rendi più specifiche le tue politiche sull'IA

Invece di limitarti a dire agli studenti che l'IA è permessa o vietata, fornisci alcuni esempi legati al compito specifico.

Per esempio, per un elaborato di ricerca, potresti dare agli studenti queste indicazioni.

- **Incoraggiato.** Chiedi all'IA di suggerire possibili controargomentazioni alla tua tesi.
- **Permesso con dichiarazione.** Ricevi feedback sull'organizzazione della tua bozza e spiega quali suggerimenti hai incorporato.
- **Non permesso.** Consegnare un'analisi delle fonti generata dall'IA su fonti che non hai letto.

Spiega perché hai fatto queste distinzioni in termini di ciò che gli studenti stanno imparando a fare. Vedi [[course-ai-policy|Come si scrive una politica sull'IA per un corso e come la si comunica agli studenti?]].

### E l'uso dell'IA da parte tua?

Ci sono anche qui risultati promettenti.

In uno [[roy-chatgpt-lesson-preparation-nfer-2024|studio randomizzato con 68 scuole secondarie in Inghilterra]], gli insegnanti di scienze che usavano ChatGPT passavano circa 56 minuti a settimana a preparare lezioni e materiali per le classi studiate, contro 82 minuti del gruppo di confronto. Valutatori indipendenti non hanno trovato una differenza significativa nella qualità dei materiali.

Alcune cose per cui potresti provare a usare l'IA includono le seguenti.

- Generare esempi e non esempi di un concetto difficile.
- Identificare possibili fraintendimenti o aspetti confusi di un compito.
- Sviluppare problemi di pratica aggiuntivi con feedback.
- Creare casi e scenari rilevanti per gli interessi e gli obiettivi professionali degli studenti.
- Suggerire modi alternativi di spiegare qualcosa su cui gli studenti faticano.
- Identificare possibili disallineamenti tra i tuoi obiettivi di apprendimento, le attività e le valutazioni.

Sarei considerevolmente più cauto nel delegare all'IA la [[ai-grading-fairness-reliability|valutazione]], il [[ai-feedback-at-scale|feedback con conseguenze]] e le decisioni sui singoli studenti. Rivedi tu stesso i materiali generati e proteggi la [[privacy|privacy degli studenti]].

Potresti anche considerare cosa potresti fare con il tempo che risparmi. Per esempio, potresti passare un po' più di quel tempo a interagire con gli studenti che altrimenti riceverebbero relativamente poca attenzione individuale?

### Qualcosa da provare prima del prossimo semestre

Scegli un compito importante del tuo corso. Completalo tu stesso usando l'IA, in condizioni simili a quelle a disposizione dei tuoi studenti.

Poi poniti le seguenti domande.

1. Che cosa dovevo sapere per completare questo compito?
2. Su che cosa potevo cavarmela senza sapere assolutamente nulla?
3. Quali di quelle cose voglio davvero che i miei studenti imparino?
4. Quali cambiamenti potrei fare per dare agli studenti più pratica e fornirmi prove migliori del loro apprendimento?

**Vedi anche**

- [[reducing-over-reliance|Come evito che gli studenti dipendano troppo dall'IA?]]
- [[reduce-ai-cheating|Come posso ridurre le frodi legate all'IA?]]
- [[incorporating-ai-literacy|Come posso integrare l'alfabetizzazione sull'IA nei miei corsi?]]
- [[asynchronous-online-courses-ai|L'IA nei corsi online asincroni]]
- [[what-not-to-do-ai-education|Che cosa dovrebbero evitare di fare gli educatori con l'IA?]]

## Se sei un genitore o ti prendi cura di un minore

**La versione breve.** Presta almeno tanta attenzione a ciò che tuo figlio sta diventando capace di fare quanta ne presti ai voti e al fatto che abbia completato i compiti.

### Quando dovresti preoccuparti?

Supponiamo che tuo figlio passasse un'ora a completare i compiti di matematica, si bloccasse spesso e ogni tanto ti chiedesse aiuto.

Ora completa i compiti in 15 minuti, prende quasi tutto giusto e chiede raramente assistenza.

Lo considereresti una buona notizia?

Potrebbe certamente esserlo. Potrebbe aver sviluppato una comprensione molto migliore del materiale.

Potrebbe anche significare che qualcun altro o qualcos'altro sta facendo sempre più del lavoro per lui.

In un [[generative-ai-guardrails-harm-learning|grande esperimento con studenti delle scuole superiori di matematica]], gli studenti con accesso a un chatbot di IA generalista hanno reso il 48% meglio nei problemi di pratica ma successivamente il 17% peggio in un esame senza IA rispetto agli studenti che si erano esercitati senza.

### «Mio figlio non dovrebbe aver bisogno di aiuto con i compiti.»

In realtà, imparare [[help-seeking|come e quando chiedere aiuto]] è di per sé una competenza importante.

Pensa ad alcuni dei diversi modi in cui potresti aiutare un bambino a imparare ad andare in bicicletta.

Potresti tenere la bicicletta mentre impara a stare in equilibrio, mostrargli come usare i freni o aiutarlo a rialzarsi dopo una caduta.

Potresti anche metterlo in un rimorchio per biciclette e portarlo in giro per il quartiere.

Probabilmente andrai considerevolmente più lontano con quest'ultimo approccio.

Lo stesso problema vale per l'aiuto con i compiti da parte dei genitori, dei tutor, dei fratelli e dell'IA.

### Alcune cose che potresti provare

- Ogni tanto chiedi a tuo figlio di insegnarti qualcosa che ha imparato di recente.
- Chiedi che cosa ha trovato difficile all'inizio e che cosa lo ha aiutato a capirlo.
- Fatti mostrare un esempio di qualcosa che l'IA ha sbagliato.
- Incoraggialo a tentare un problema prima di chiedere aiuto, quando è appropriato.
- Se è in difficoltà, aiutalo a formulare una domanda specifica da porre al suo insegnante.
- Chiedi al suo insegnante quali usi dell'IA sono appropriati per le attività che sta completando.
- Scopri quali informazioni raccoglie uno strumento di IA, per quali età è pensato e quale supervisione o permesso è richiesto.

Non devi necessariamente conoscere tu la risposta per essere d'aiuto.

Per esempio, con uno strumento appropriato all'età e approvato, potresti porre la seguente domanda.

> Mio figlio ha difficoltà a capire perché 1/4 è più piccolo di 1/3. Suggerisci un'attività che possiamo fare insieme usando cose che abbiamo in casa. Includi alcune domande che posso fare per scoprire che cosa sta pensando.

Potresti finire per piegare due fogli identici, uno in terzi e l'altro in quarti. Chiedi a tuo figlio di prevedere quale pezzo sarà più grande prima di metterne uno sopra l'altro.

Incidentalmente, far spiegare a un bambino che cosa sta pensando può essere considerevolmente più informativo che scoprire semplicemente se ha indovinato la risposta.

### E se mio figlio viene accusato di usare l'IA per imbrogliare?

Chiedi quali prove sono disponibili, che cosa dicevano le istruzioni del compito e se tuo figlio ha l'occasione di spiegare il proprio lavoro.

Il [[should-we-use-ai-detectors|punteggio di un rilevatore di IA]] da solo non può stabilire che uno studente ha imbrogliato.

E se tuo figlio sta diventando troppo dipendente dall'IA, cerca di scoprire perché. [[anxiety-and-stress|L'ansia]], le difficoltà con il materiale, la mancanza di fiducia, le pressioni di tempo e l'incertezza sulle aspettative possono richiedere tipi diversi di supporto.

**Vedi anche**

- [[parents-and-families|Genitori e famiglie]]
- [[ai-guidance-children-under-13|Come dovrebbero genitori e insegnanti approcciare l'IA con i bambini sotto i 13 anni?]]
- [[ai-anxiety-wellbeing|Ansia da IA e benessere]]

## Se sei un progettista didattico

**La versione breve.** Quando incorpori l'IA in un'attività di apprendimento, identifica esattamente quali attività intellettuali stai trasferendo all'IA e quali stai lasciando a chi impara.

### Chi sta imparando?

Supponiamo che tu abbia sviluppato una lezione online in cui prima gli studenti dovevano fare quanto segue.

- Leggere diversi articoli.
- Identificare le idee più importanti.
- Confrontare spiegazioni diverse.
- Organizzare quelle idee in una mappa concettuale.
- Spiegare le relazioni tra i concetti.

Decidi di rendere la lezione più coinvolgente e accessibile incorporando uno strumento di IA che riassume gli articoli, identifica le idee principali, genera una mappa concettuale e spiega le relazioni tra i concetti.

Gli studenti lo adorano. Completano l'attività in metà del tempo.

Che cosa è successo agli obiettivi di apprendimento?

Potresti aver appena automatizzato con successo la maggior parte dell'attività di apprendimento.

### «Ma stiamo riducendo il carico cognitivo.»

Ridurre il [[cognitive-load-theory|carico cognitivo]] può certamente essere utile, soprattutto per gli studenti che non conoscono una materia.

Tuttavia, le implicazioni didattiche dipendono molto da *quali* attività cognitive stai eliminando.

Per esempio, considera due usi dell'IA in un corso di storia.

- L'IA aiuta uno studente a orientarsi in una raccolta di documenti storici mal organizzata.
- L'IA identifica le prospettive contrastanti in quei documenti e sviluppa un'interpretazione del perché differiscono.

Se l'obiettivo di apprendimento riguarda l'interpretazione di resoconti storici contrastanti, c'è una differenza piuttosto importante tra questi due usi.

Lo stesso riassunto generato dall'IA può essere estremamente utile per un obiettivo di apprendimento e controproducente per un altro.

Vedi [[cognitive-offloading|Offloading cognitivo]] e [[worked-examples|Esempi svolti]].

### Riconsidera che cosa costituisce un'attività di apprendimento interattiva

Un quadro di riferimento che trovo particolarmente utile per pensare alle attività didattiche potenziate dall'IA è il [[icap-framework|framework ICAP]] di Michelene Chi.

Considera quattro modi diversi di incorporare una spiegazione generata dall'IA in una lezione.

| Tipo di coinvolgimento | Esempio |
| --- | --- |
| Passivo | Leggere una spiegazione generata dall'IA. |
| Attivo | Evidenziare le parti importanti della spiegazione. |
| Costruttivo | Sviluppare una spiegazione alternativa o identificare un'assunzione implicita. |
| Interattivo | Lavorare con un altro studente per risolvere un disaccordo sulla spiegazione, costruendo sul ragionamento dell'altro. |

Interagire semplicemente con un chatbot non costituisce necessariamente un coinvolgimento interattivo nel senso inteso da questo quadro. Uno studente potrebbe avere una conversazione estesa con uno strumento di IA contribuendo con pochissimo pensiero originale.

### Progetta per diminuire la dipendenza dal supporto didattico

C'è una lunga storia di ricerca su [[scaffolding|scaffolding]], [[worked-examples|esempi svolti]], apprendistato cognitivo e pratica guidata che è particolarmente rilevante per progettare attività di apprendimento supportate dall'IA.

Per esempio, potresti progettare una sequenza in cui gli studenti fanno quanto segue.

1. Studiano un esempio di qualcuno che risolve un problema e spiega le proprie decisioni.
2. Completano un problema parzialmente risolto.
3. Risolvono un problema con suggerimenti disponibili.
4. Risolvono un problema simile in modo indipendente.
5. Applicano ciò che hanno imparato in una situazione non familiare.
6. Valutano una soluzione generata dall'IA che contiene un errore plausibile.

L'IA potrebbe essere utile nello sviluppare e sostenere ognuna di quelle attività.

La quantità e il tipo di assistenza di cui gli studenti hanno bisogno variano considerevolmente con le loro [[prior-knowledge|conoscenze pregresse]]. Obbligare un principiante assoluto a lottare all'infinito prima di ricevere qualsiasi spiegazione può essere tanto controproducente quanto fornire subito ogni risposta.

### Riconsidera che cosa intendi per accessibilità

L'IA può fornire un aiuto molto utile con la trascrizione, la traduzione, rappresentazioni alternative, l'organizzazione, la lettura e la comunicazione.

Attenzione a dare per scontato che un adattamento interferisca con l'apprendimento solo perché rende qualcosa più facile.

Per esempio, se uno studente usa la [[speech-and-voice-technologies|sintesi vocale]] per accedere a un libro di testo di [[biology-education|biologia]], e il tuo obiettivo è capire la respirazione cellulare, quale scopo educativo servirebbe rendendo più difficile per quello studente accedere al testo?

La risposta potrebbe essere diversa in un'attività progettata specificamente per valutare la fluidità di lettura indipendente.

Vedi [[ai-disabled-neurodivergent-learners|Come può l'IA sostenere studentesse e studenti con disabilità e neurodivergenti nel mio corso?]].

### Qualcosa da provare nel tuo prossimo progetto di progettazione

Aggiungi due colonne al tuo documento di allineamento del corso o allo storyboard esistente.

| Obiettivo di apprendimento | Che cosa fa effettivamente chi impara? | Che cosa fa l'IA? |
| --- | --- | --- |
| Valutare spiegazioni concorrenti | Identificare assunzioni e soppesare le evidenze | Fornire spiegazioni alternative da valutare |
| Diagnosticare un errore | Individuare e spiegare l'errore | Generare esempi contenenti errori comuni |
| Comunicare con un cliente | Fare domande e rispondere alle preoccupazioni | Simulare un cliente con esigenze particolari |
| Sviluppare un'argomentazione | Selezionare le evidenze e difendere una posizione | Sollevare obiezioni e identificare possibili debolezze |

Se la maggior parte dei verbi nei tuoi obiettivi di apprendimento è migrata nella colonna dell'IA, potresti voler rivedere la tua progettazione.

**Vedi anche**

- [[designing-ai-into-learning|Come dovrebbe essere progettata l'IA nell'esperienza di apprendimento?]]
- [[learning-design|Progettazione dell'apprendimento]]
- [[transfer-of-learning|Transfer dell'apprendimento]]
- [[universal-design-for-learning|Progettazione universale per l'apprendimento]]

## Se ti occupi di sviluppo professionale dei docenti

**La versione breve.** Considera di dedicare meno tempo del tuo sviluppo professionale a dimostrare che cosa sa fare l'IA e più tempo ad aiutare gli educatori a riconsiderare che cosa chiedono agli studenti.

### Quanto è stato efficace il tuo ultimo workshop sull'IA?

Quale percentuale dei partecipanti ha successivamente fatto una qualsiasi delle seguenti cose?

- Ha modificato un compito o una valutazione.
- Ha cambiato il modo di dare feedback.
- Ha incorporato un'attività di [[ai-literacy|alfabetizzazione sull'IA]] in un corso.
- Ha cambiato il modo di affrontare un sospetto di scorrettezza accademica.
- Ha raccolto prove migliori dell'apprendimento degli studenti.

Come lo sapresti?

A volte diamo per scontato l'apprendimento dei docenti con le stesse assunzioni che stiamo incoraggiando i docenti a riconsiderare sull'apprendimento degli studenti.

Facciamo una presentazione, mostriamo alcuni strumenti interessanti, condividiamo un elenco di risorse e chiediamo ai partecipanti quanto hanno trovato utile l'esperienza.

Poi speriamo che applichino ciò che hanno imparato.

### «I docenti devono diventare più a loro agio nell'usare l'IA.»

Alcuni certamente sì.

Altri potrebbero aver bisogno di diventare un po' meno a loro agio con alcuni dei modi in cui la stanno già usando.

In uno [[ai-literacy-assessment-misalignment|studio con 288 insegnanti]], i ricercatori hanno confrontato l'alfabetizzazione sull'IA autodichiarata dagli insegnanti con la loro prestazione in una prova di alfabetizzazione sull'IA.

Tra i partecipanti, 43 si valutavano costantemente in modo relativamente alto mentre rendevano meno bene nella prova. Altri 59 mostravano lo schema opposto. Nel complesso, le relazioni tra competenza percepita e competenza dimostrata erano deboli. Questo studio era disponibile come preprint e riguardava insegnanti K–12, quindi sarei cauto nel generalizzare i numeri precisi ai docenti [[higher-ed|universitari]].

Aumentare la fiducia nell'uso dell'IA e aumentare la competenza nell'uso dell'IA sono obiettivi di sviluppo professionale diversi.

### Alcune alternative al tradizionale workshop sugli strumenti di IA

**1. Fai provare ai partecipanti a completare i propri compiti usando l'IA.**

Chiedi loro di identificare che cosa potrebbero evitare di imparare gli studenti completando comunque con successo il compito.

Poi dai loro il tempo di riprogettarlo.

**2. Fai valutare ai partecipanti alcuni esempi reali.**

Ecco alcune possibilità, usando esempi fittizi o opportunamente anonimizzati dove necessario.

- Tre elaborati di studenti, alcuni scritti con l'assistenza dell'IA.
- Diverse domande a scelta multipla generate dall'IA contenenti tipi diversi di problemi.
- Feedback generato dall'IA su una risposta di uno studente volutamente difettosa.
- Un caso di [[academic-integrity|integrità accademica]] di uno studente con prove ambigue.
- Un piano di lezione generato dall'IA che sembra impressionante ma offre poche occasioni agli studenti di esercitarsi.

Fai prendere le decisioni ai partecipanti individualmente prima di discuterne con i colleghi.

**3. Incorpora previsione e feedback nei tuoi workshop.**

Prima di presentare i risultati della ricerca, chiedi ai partecipanti di prevederli.

Per esempio, in un [[generative-ai-guardrails-harm-learning|esperimento di matematica alle scuole superiori]], gli studenti si sono esercitati con un chatbot generalista, con un tutor IA progettato appositamente o senza IA. Quale gruppo si aspetterebbero i partecipanti che rendesse meglio in un esame senza IA? Quanto sono sicuri di saper identificare la scrittura generata dall'IA?

Le persone possono essere più inclini a riconsiderare una convinzione quando hanno prima avuto l'occasione di riconoscere che la possiedono.

Vedi [[refutation-text|Testo di confutazione]] e [[misconceptions|Fraintendimenti sull'IA]].

**4. Sviluppa comunità di apprendimento [[discipline-specific-aied|specifiche per disciplina]].**

Un docente di inglese, un docente di saldatura, un docente di infermieristica e un docente di analisi matematica possono avere preoccupazioni considerevolmente diverse sull'IA.

Dai ai partecipanti occasioni di lavorare con colleghi su problemi particolari legati all'insegnamento delle loro discipline.

**5. Fai un follow-up dopo il workshop.**

Per esempio, potresti organizzare un programma in tre sessioni.

| Sessione | Attività |
| --- | --- |
| Prima del semestre | Riprogettare un compito esistente con i colleghi. |
| Durante il semestre | Esaminare il lavoro degli studenti, le loro domande e le difficoltà inattese. |
| Dopo il semestre | Valutare i risultati, rivedere il compito e condividere esempi. |

### Qualcosa da riconsiderare

Supponiamo che ogni strumento di IA che hai dimostrato nei tuoi workshop l'anno scorso sparisca domani.

Quanto di ciò che i partecipanti hanno imparato sarebbe ancora utile?

La conoscenza della [[assessment|progettazione della valutazione]], della [[motivation|motivazione degli studenti]], del [[feedback|feedback]], delle [[learning-theories|scienze dell'apprendimento]], dell'[[accessibility|accessibilità]], della [[verify-ai-output|verifica]] e del [[ethics|processo decisionale etico]] sopravviverebbe probabilmente a parecchi cambiamenti della tecnologia.

Farei di questi i temi ricorrenti di un intero programma di sviluppo professionale sull'IA.

**Vedi anche**

- [[faculty-development-ai|Come progettare lo sviluppo del corpo docente sull'IA che cambi davvero la pratica?]]
- [[faculty-ai-competencies|Quali competenze servono al corpo docente in materia di IA?]]
- [[educational-development|Sviluppo educativo professionale]]

## Se sviluppi software educativo o strumenti di IA

**La versione breve.** Una delle caratteristiche più importanti di uno strumento di IA educativo può essere ciò che aiuta chi impara a diventare alla fine capace di fare senza quello strumento.

### Il tuo prodotto supererebbe questo test?

Supponiamo che gli studenti usino la tua applicazione educativa per un intero semestre.

I loro punteggi dentro l'applicazione migliorano. Completano più attività. Riferiscono di trovarla utile. Gli insegnanti riferiscono che fa risparmiare loro tempo.

Poi qualcuno valuta in modo indipendente la capacità degli studenti di applicare ciò che hanno imparato a problemi non familiari.

Non c'è differenza tra gli studenti che hanno usato la tua applicazione e quelli che non l'hanno usata.

Considereresti comunque riuscito il tuo prodotto?

Forse, a seconda dello scopo e dei costi. Ma se sostieni che migliora l'apprendimento, hai un problema.

### «Quando l'IA di base diventerà sufficientemente intelligente, avremo un tutor eccellente.»

Immagina di assumere un tutor di analisi matematica che sappia fare quanto segue.

- Risolvere correttamente ogni problema del tuo libro di testo.
- Generare all'istante una spiegazione di ogni soluzione.
- Dare agli studenti risposte complete ogni volta che le chiedono.

Il tutor scopre raramente che cosa stanno pensando gli studenti, non si accorge quando stanno diventando sempre più dipendenti dall'assistenza e non ha idea di che cosa ricordino da una sessione all'altra.

Considereresti quella persona un tutor eccellente?

Conoscere bene una materia e saper aiutare qualcun altro a impararla sono competenze diverse.

Questa distinzione ha una lunga storia nella ricerca educativa (vedi [[tpack|conoscenza pedagogica dei contenuti e TPACK]]).

### Ogni decisione sull'interfaccia è potenzialmente una decisione didattica

Considera alcune delle alternative disponibili quando uno studente incontra un problema difficile.

| Funzione | Alternativa che vale la pena esplorare |
| --- | --- |
| Mostra la risposta | Mostra un esempio svolto correlato |
| Genera una spiegazione | Chiedi prima allo studente che cosa pensa stia succedendo |
| Riscrivi il mio saggio | Identifica un'area che ha bisogno di chiarimento |
| Dammi un altro suggerimento | Chiedi allo studente di applicare il suggerimento precedente |
| Complimenti! | Spiega quale parte del ragionamento è stata efficace |
| Passa alla lezione successiva | Programma un'occasione successiva per recuperare e applicare il concetto |
| Mostra un punteggio di padronanza | Mostra che cosa lo studente sa fare in modo indipendente e con assistenza |

Queste sono ipotesi di progettazione che vale la pena testare. Alcuni studenti avranno bisogno di un'istruzione più esplicita, e trasformare ogni interazione in una serie infinita di [[socratic-method|domande socratiche]] può essere frustrante e inefficace.

### Considera di sviluppare strumenti di IA per le persone che aiutano gli studenti a imparare

Uno degli esempi più interessanti è [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Invece di sostituire i tutor umani con l'IA, i ricercatori hanno sviluppato uno strumento di IA che forniva suggerimenti ai tutor umani durante le sessioni di tutoraggio.

In un esperimento randomizzato, gli studenti i cui tutor avevano accesso allo strumento avevano **4 punti percentuali in più di probabilità di dimostrare padronanza** dell'argomento in un exit ticket. Tra gli studenti che lavoravano con tutor valutati meno bene, la differenza era di 9 punti percentuali.

Questo suggerisce alcune alternative interessanti a sviluppare l'ennesimo chatbot generalista per gli studenti.

Per esempio, che cosa accadrebbe se l'IA aiutasse un docente o un tutor a fare una qualsiasi delle seguenti cose?

- Identificare il fraintendimento di fondo di uno studente.
- Escogitare una domanda di follow-up utile.
- Riconoscere che diversi studenti hanno la stessa difficoltà.
- Sviluppare una rappresentazione diversa di un concetto difficile.
- Notare quali studenti non ricevono occasioni di partecipare.

### Riconsidera che cosa significa personalizzazione

Dare a ogni studente una spiegazione leggermente diversa dello stesso materiale è una forma relativamente limitata di [[personalized-learning|personalizzazione]].

Supponiamo che due studenti rispondano in modo errato alla stessa domanda di matematica.

Uno non capisce le frazioni. L'altro capisce perfettamente le frazioni ma ha interpretato male la formulazione della domanda.

Probabilmente hanno bisogno di interventi didattici diversi.

Un [[adaptive-learning|sistema adattivo]] davvero utile dovrebbe aiutare a identificare quelle differenze, riconoscere l'incertezza della propria diagnosi e dare a studenti e docenti occasioni di correggere le sue assunzioni.

### Che cosa dovresti misurare?

Oltre a [[usability-research|usabilità]], coinvolgimento, completamento e soddisfazione, considera di misurare quanto segue.

- La prestazione in valutazioni sviluppate in modo indipendente.
- La ritenzione diverse settimane o mesi dopo.
- Il [[transfer-of-learning|transfer a problemi e situazioni non familiari]].
- I cambiamenti nella quantità di assistenza di cui gli studenti hanno bisogno.
- La capacità degli studenti di riconoscere i propri errori.
- Le differenze negli esiti tra studenti con livelli diversi di conoscenze pregresse, padronanza linguistica e bisogni di [[accessibility|accessibilità]].
- Il lavoro aggiuntivo che il sistema crea per i docenti.
- Che cosa accade quando il sistema fornisce una guida errata o inappropriata.

E dai a docenti e studenti un controllo significativo su come funziona il sistema e su che cosa accade ai loro dati.

**Vedi anche**

- [[designing-educational-ai-software|Quali sono le migliori pratiche e i consigli per progettare software di IA educativa efficace?]]
- [[developing-ai-tutor|Quali sono le migliori pratiche per sviluppare un tutor AI efficace?]]
- [[what-personalized-learning-means|Cosa significa davvero apprendimento personalizzato, e quando aiuta?]]
- [[checking-whether-educational-ai-works|Come sappiamo che un'IA educativa funziona correttamente e non solo che ottiene buoni punteggi?]]
- [[pedagogical-safety|Sicurezza pedagogica e psicologica]]

## Se sei un amministratore educativo o un responsabile delle politiche

**La versione breve.** Prima di spendere una quantità sostanziale di denaro per l'IA, identifica il problema educativo che stai cercando di risolvere e come determinerai se l'hai risolto. Includi la possibilità che qualcosa di diverso dall'IA sarebbe un investimento migliore.

### Supponiamo che avessi altri \$100.000 da spendere per migliorare il successo degli studenti.

In quale dei seguenti investiresti?

- Un assistente di IA per tutto il campus.
- Tutor umani aggiuntivi.
- Un assistente di IA per i tutor esistenti.
- Un servizio di rilevamento dell'IA.
- Tempo di esonero per i docenti per riprogettare i corsi ad alta iscrizione.
- Consulenza accademica aggiuntiva.
- Un programma di sviluppo professionale per i docenti.
- Assistenza finanziaria d'emergenza per gli studenti.

Quali informazioni ti servirebbero per prendere quella decisione?

Ora considera come la tua istituzione sta attualmente prendendo decisioni sull'acquisto di prodotti di IA.

Le alternative vengono confrontate tra loro?

### «Abbiamo bisogno di una strategia sull'IA.»

Probabilmente sì.

Potresti anche voler considerare se le tue strategie esistenti per migliorare l'apprendimento degli studenti, la ritenzione, l'accessibilità, la preparazione al lavoro e l'efficacia dei docenti affrontino adeguatamente le opportunità e i problemi legati all'IA.

Per esempio, se gli studenti non approfittano dei servizi di tutoraggio esistenti, rendere disponibile un tutor IA 24 ore su 24 può aiutare con le difficoltà di orario.

Può fare considerevolmente meno per gli studenti che non riconoscono di essere in difficoltà, si sentono in imbarazzo a chiedere aiuto o non sanno come formulare una domanda utile.

Fornire accesso a una risorsa educativa e far sì che gli studenti ne traggano beneficio sono due problemi diversi.

Vedi [[help-seeking|Ricerca di aiuto]] e [[student-support-and-success|Supporto e successo degli studenti]].

### Riconsidera come sviluppi le politiche sull'IA

Ecco un modo relativamente semplice di valutare la [[educational-policy-ai|politica sull'IA]] della tua istituzione.

Dai a un gruppo di studenti, docenti, consulenti e amministratori gli stessi scenari.

Per esempio, immagina che uno studente faccia ognuna delle seguenti cose.

- Usa l'IA per tradurre le istruzioni di un compito.
- Usa l'IA per generare la scaletta di un elaborato.
- Usa l'IA per identificare errori grammaticali.
- Usa l'IA per riscrivere diversi paragrafi.
- Usa l'IA per spiegare perché il suo programma per computer non funziona.
- Usa l'IA per generare domande di pratica dai propri appunti.
- Usa uno strumento di accessibilità che incorpora l'[[generative-ai|IA generativa]].

Chiedi ai partecipanti di indicare se ogni attività è permessa, vietata, richiede una dichiarazione o dipende dal compito specifico.

Poi confronta le loro risposte.

Se le persone responsabili di sviluppare e applicare la politica non riescono a mettersi d'accordo su come si applichi a situazioni comuni, potresti riconsiderare quanto sia ragionevole aspettarsi che gli studenti la capiscano.

### Sii particolarmente cauto con le decisioni automatizzate che riguardano gli studenti

Gli strumenti di IA possono potenzialmente assistere nella valutazione, nella consulenza, nell'identificazione degli studenti in difficoltà e nell'allocazione dei servizi di supporto.

Possono anche svantaggiare sistematicamente particolari gruppi di studenti.

Per esempio, in uno [[ai-scoring-language-bias-physics|studio su 116 spiegazioni scritte di concetti di fisica]], i ricercatori hanno valutato 11 diversi approcci di [[automated-assessment|valutazione automatizzata]]. Tutti tendevano a sottostimare la comprensione concettuale nelle spiegazioni di qualità linguistica più bassa.

Curiosamente, problemi simili sono stati identificati anche con i valutatori umani.

Un punteggio complessivo di accuratezza o di accordo può nascondere differenze molto importanti su chi riceve una valutazione imprecisa.

Per qualsiasi uso dell'IA con conseguenze, vorrei risposte ad alcune domande.

- Chi è responsabile della revisione delle decisioni?
- Come può uno studente contestare o impugnare una decisione?
- Quanto spesso il sistema sbaglia, e con chi?
- Quali informazioni vengono raccolte e conservate?
- Che cosa accade se gli studenti non possono o preferiscono non usare il sistema?
- Che cosa accade se il fornitore cambia i termini, i modelli o i prezzi?

### Alcune domande da porre ai fornitori di IA

1. Che cosa hanno effettivamente imparato gli studenti grazie all'uso del vostro prodotto?
2. Come è stato misurato quell'apprendimento?
3. Che cosa facevano gli studenti del gruppo di confronto?
4. Quanto bene hanno reso gli studenti quando non usavano il vostro prodotto?
5. Quanto hanno ricordato diverse settimane o mesi dopo?
6. Quali studenti ne hanno beneficiato meno?
7. Qualcuno indipendente dalla vostra azienda ha replicato i risultati?
8. Di quanto tempo dei docenti, formazione, supporto e infrastruttura aggiuntivi avremo bisogno?
9. Otterremmo risultati simili usando qualcosa di considerevolmente meno costoso?
10. Quale prova vi convincerebbe che il vostro prodotto non è appropriato per la nostra istituzione?

L'ultima domanda potrebbe essere particolarmente interessante.

### Qualcosa in cui vale la pena investire indipendentemente da quali strumenti di IA acquisti

Dai ai docenti il tempo, l'assistenza e le occasioni di lavorare con colleghi e progettisti didattici per migliorare i loro corsi e le loro valutazioni.

Un investimento nella capacità dei docenti di progettare esperienze di apprendimento efficaci, valutare le evidenze ed esercitare il giudizio professionale può continuare a beneficare gli studenti molto dopo la scadenza del tuo attuale abbonamento all'IA.

**Vedi anche**

- [[institutional-ai-policy|Come si scrive e si implementa una policy istituzionale sull'IA?]]
- [[adopting-ai-options-and-issues|Quali opzioni e questioni considerare quando si adottano strumenti di IA?]]
- [[governance|Governance dell'IA]]
- [[equity-in-ai-education|Equità nell'educazione con l'IA]]
- [[should-we-use-ai-detectors|Dovremmo usare i rilevatori di IA?]]

## Se conduci ricerca in educazione

**La versione breve.** Ci servirebbe considerevolmente più ricerca su come le persone imparano, sviluppano competenza, cambiano comportamento e interagiscono tra loro in ambienti che coinvolgono l'IA. Ci sono già parecchi studi che dimostrano che l'IA può generare qualcosa.

### Che cosa sarebbe giustificato concludere dal tuo studio?

Supponiamo che tu abbia trovato che gli studenti che usano l'IA hanno fatto tutto quanto segue.

- Completato un compito più rapidamente.
- Prodotto elaborati di qualità superiore.
- Riferito maggiore soddisfazione.
- Riferito di aver imparato di più.
- Ricevuto voti più alti nel corso.

Sarebbe giustificato concludere che l'IA ha migliorato l'apprendimento degli studenti?

Forse. Ma potresti anche ottenere tutti e cinque quei risultati in una situazione in cui gli studenti hanno imparato meno.

È uno dei problemi metodologici più importanti nella [[research-methods-aied|ricerca sull'IA in educazione]].

### Riconsidera la variabile dipendente

Considera le seguenti distinzioni.

| Se ti interessa… | Attenzione ad affidarti esclusivamente a… | Considera anche di misurare… |
| --- | --- | --- |
| L'apprendimento | La qualità del lavoro assistito dall'IA | La prestazione indipendente e la ritenzione differita |
| Il [[critical-thinking|pensiero critico]] | Una scala di autodichiarazione del pensiero critico | La valutazione di affermazioni ed evidenze non familiari |
| L'alfabetizzazione sull'IA | La fiducia nell'uso dell'IA | L'individuazione e la correzione di errori plausibili dell'IA |
| La metacognizione | Il miglioramento percepito | L'accuratezza delle previsioni sulla propria prestazione |
| Il coinvolgimento | Clic, messaggi e tempo sul compito | Spiegazioni, revisioni, domande e ragionamento |
| L'[[ai-feedback-quality|efficacia del feedback]] | La qualità del feedback generato | Come chi impara usa il feedback e come rende successivamente |
| La [[creativity|creatività]] | La qualità di un prodotto generato | La generazione indipendente di idee e la diversità delle soluzioni successive |
| Lo sviluppo professionale dei docenti | Presenze e soddisfazione | Cambiamenti nelle [[pedagogy|pratiche didattiche]] e nell'[[student-experience|esperienza degli studenti]] |
| L'equità | La prestazione media | Differenze nei benefici, negli errori e nell'accesso tra i gruppi |

Vedi [[self-report-measures|Misure di autodichiarazione]] e [[assessment-validity|Validità della valutazione]].

### «L'IA migliora l'apprendimento?»

Usare i libri migliora l'apprendimento?

Lavorare con un'altra persona migliora l'apprendimento?

Usare Internet migliora l'apprendimento?

Sono tutte domande potenzialmente indagabili, anche se potresti avere difficoltà a capire che cosa fare con le risposte.

Un sistema di IA può funzionare come libro di testo, chiave delle risposte, tutor, paziente simulato, editor, collaboratore, calcolatrice, motore di ricerca, coach o qualcuno che ti fa i compiti.

A volte dentro la stessa conversazione.

Ci serve considerevolmente più specificità su che cosa fanno le persone con l'IA, che cosa avrebbero fatto altrimenti e che cosa cambia di conseguenza.

### Presta più attenzione alla condizione di confronto

Supponiamo che un tutor IA fornisca agli studenti pratica individualizzata, feedback immediato, esempi svolti, suggerimenti e occasioni di correggere i propri errori.

Gli studenti del gruppo di confronto ascoltano una lezione frontale.

Se il gruppo con l'IA rende meglio, quanta parte della differenza è attribuibile all'IA?

Che cosa accadrebbe se fornissi al gruppo di confronto le stesse occasioni di pratica, feedback, esempi e suggerimenti usando materiali didattici convenzionali?

È una variazione di un dibattito vecchio di decenni nella ricerca sulle tecnologie educative sul contributo relativo dei mezzi didattici e dei metodi didattici.

L'IA complica considerevolmente quel dibattito, perché può partecipare dinamicamente al metodo didattico stesso e modificarlo.

### Considera alcune prospettive teoriche alternative

Gran parte della discussione sull'IA implica l'assunzione implicita che la conoscenza sia qualcosa che può essere trasferito da un sistema di elaborazione delle informazioni a un altro.

Se l'apprendimento consistesse principalmente nel ricevere informazioni accurate e opportunamente formattate, il problema educativo sarebbe considerevolmente più semplice di quanto sia.

Diverse altre prospettive suggeriscono domande di ricerca diverse.

| Prospettiva teorica | Esempio di domanda di ricerca |
| --- | --- |
| [[constructivist|Costruttivismo]] | In che modo l'assistenza dell'IA influenza la costruzione e la revisione delle proprie spiegazioni da parte di chi impara? |
| [[sociocultural-learning|Apprendimento socioculturale]] | In che modo l'IA cambia la partecipazione, l'apprendistato, il dialogo e le relazioni dentro una comunità di apprendimento? |
| [[distributed-cognition|Cognizione distribuita]] | Quali capacità emergono dall'attività combinata di persone, sistemi di IA e altre risorse? |
| [[embodied-learning|Apprendimento incarnato]] | Che cosa accade quando la manipolazione fisica, la percezione, la sperimentazione e l'azione vengono sostituite da spiegazioni basate sul linguaggio? |
| [[situated-learning|Apprendimento situato]] | Chi impara riesce ad applicare ciò che ha appreso attraverso attività supportate dall'IA nelle situazioni in cui la conoscenza è effettivamente necessaria? |
| [[self-determination-theory|Teoria dell'autodeterminazione]] | In quali condizioni l'IA sostiene o mina [[self-determination-theory|autonomia, competenza e relazioni]]? |
| [[activity-theory-aied|Teoria dell'attività]] | In che modo l'introduzione dell'IA cambia gli obiettivi, i ruoli, le regole e la divisione del lavoro dentro un'attività educativa? |

Per esempio, immagina di provare a insegnare a qualcuno ad andare in bicicletta interamente attraverso una conversazione con un tutor IA estremamente competente.

Ora considera quanta parte della nostra comprensione di concetti più astratti (forza, equilibrio, accelerazione, limiti, tassi di cambiamento, ecc.) possa anch'essa implicare esperienze di agire sul mondo e interagire con esso.

Come potrebbe apparire un tutor IA progettato da una prospettiva incarnata o enattivista?

Forse passerebbe considerevolmente meno tempo a generare spiegazioni e considerevolmente più tempo a far manipolare oggetti, fare previsioni, osservare fenomeni, testare idee e riconsiderare le proprie interpretazioni agli studenti.

Sono possibilità teoriche e progettuali che vorrei particolarmente vedere indagate.

### Alcune domande di ricerca a cui vorrei che si prestasse più attenzione

- Che cosa accade quando gli studenti hanno accesso all'IA per l'intero percorso di laurea?
- In che modo gli studenti che sviluppano competenza inizialmente senza IA differiscono da quelli che la sviluppano con un'assistenza estesa dell'IA?
- Quali tipi di conoscenza ed esperienza sono necessari per riconoscere gli errori generati dall'IA?
- Quando l'[[cognitive-offloading|offloading cognitivo]] libera risorse per un pensiero più sofisticato, e quando interferisce con lo sviluppo della competenza?
- In che modo l'IA influenza la disponibilità degli studenti a persistere, chiedere aiuto, tollerare l'incertezza e rivedere le proprie convinzioni?
- In che modo un'interazione estesa con l'IA influenza le interazioni degli studenti con i docenti e con gli altri studenti?
- Può l'IA aiutare i docenti a diventare insegnanti più efficaci anche quando l'IA non è più disponibile?
- Quali interventi relativamente poco costosi, non basati sull'IA, producono esiti educativi comparabili o migliori?
- Come possiamo progettare un'IA educativa che aiuti le persone a diventare progressivamente meno dipendenti dalla sua assistenza?
- Quali capacità educative diventano possibili grazie a una [[human-ai-collaboration|collaborazione prolungata tra esseri umani e IA]] che nessuno dei due potrebbe raggiungere da solo?

L'ultima domanda è particolarmente importante. Misurare la prestazione indipendente è essenziale quando ci interessa lo sviluppo di capacità indipendenti. Non cattura tutto ciò che potremmo legittimamente volere che gli studenti imparino sul lavorare con altre persone e tecnologie.

Ci servono buone misure di entrambe.

**Vedi anche**

- [[limitations-in-aied-research|Limiti nella ricerca sull'IA in educazione]]
- [[research-gaps-aied|Lacune notevoli nella letteratura di ricerca]]
- [[evaluating-ai-interventions-methods|Valutare gli interventi di IA]]
- [[reporting-interpreting-aied-research|Buone pratiche per riferire e interpretare la ricerca sull'IA in educazione]]
- [[theories-and-frameworks|Teorie e quadri di riferimento]]

## Alcune cose da tenere a mente sulla ricerca sull'IA in educazione

Avere migliaia di articoli di ricerca su un argomento non significa necessariamente avere altrettante prove indipendenti e ugualmente affidabili a sostegno di una particolare conclusione.

Alcuni di questi articoli sono esperimenti, alcuni sono indagini, alcuni sono rassegne della letteratura, alcuni descrivono lo sviluppo di nuove tecnologie, alcuni sono articoli teorici e alcuni sono preprint che non hanno ancora superato la revisione tra pari.

Inoltre, una parte considerevole della [[history-of-aied|ricerca sull'IA in educazione precede il rilascio di ChatGPT]].

Ci sono diverse ragioni per essere cauti nell'interpretare singoli risultati.

- Molti studi coinvolgono numeri relativamente piccoli di partecipanti in corsi o istituzioni particolari.
- Molti misurano esiti relativamente a breve termine.
- Alcuni si basano pesantemente sulle percezioni che i partecipanti hanno del proprio apprendimento.
- Alcuni confrontano approcci didattici sostanzialmente diversi.
- Gli strumenti di IA possono cambiare considerevolmente tra il momento in cui uno studio viene condotto e quello in cui viene pubblicato.
- Gli studenti che scelgono di usare una particolare tecnologia possono già differire da quelli che non la usano.
- Un miglioramento medio può nascondere differenze sostanziali su chi ne beneficia e chi incontra difficoltà.

Vedi [[limitations-in-aied-research|Limiti nella ricerca sull'IA in educazione]] per maggiori informazioni.

Sarei particolarmente cauto nel generalizzare da un titolo che indica che l'IA migliora o danneggia l'apprendimento di una certa percentuale specifica.

Tuttavia, non dobbiamo nemmeno aspettare altri dieci anni per prendere decisioni educative informate.

Abbiamo già decenni di ricerca su apprendimento, memoria, motivazione, feedback, pratica, progettazione didattica, interazione uomo-computer e sviluppo della competenza che possono aiutare a informare quelle decisioni.

L'IA ci offre alcuni nuovi modi interessanti di applicare, indagare e ogni tanto riconsiderare quella ricerca.

## Un ultimo pensiero

Immagina di poter acquisire tutti i prodotti dell'educazione di qualcun altro.

Potresti avere tutti i suoi compiti completati, i suoi appunti, i suoi elaborati di ricerca, i suoi programmi per computer, le sue [[technical-and-professional-writing|relazioni di laboratorio]], le sue risposte corrette alle domande d'esame, ecc.

Avresti allora la sua educazione?

Ovviamente mancano alcune cose piuttosto importanti.

Ora immagina di avere accesso a qualcuno che potesse fornirti spiegazioni aggiuntive ogni volta che ne hai bisogno, aiutarti a esercitarti su cose con cui fatichi, mettere in discussione le tue assunzioni, introdurti a prospettive alternative, simulare situazioni che potresti incontrare nella tua carriera e darti un feedback ogni volta che tenti qualcosa di nuovo.

Che cosa potresti riuscire a imparare che prima non potevi?

L'IA rende potenzialmente entrambi questi scenari disponibili a considerevolmente più persone.

**Quale di queste esperienze stiamo progettando i nostri sistemi educativi per incoraggiare, premiare e rendere possibile?**

## Dove andare ora

Se vuoi esplorare alcune delle ricerche dietro queste raccomandazioni, potresti iniziare dalle seguenti.

- [[top-10-findings-ai-education-instructors|I 10 risultati principali della ricerca sull'IA in educazione]]
- [[addressing-common-misconceptions-ai-education|Fraintendimenti comuni sull'IA in educazione]]
- [[does-ai-help-students-learn|L'IA aiuta gli studenti a imparare?]]
- [[what-not-to-do-ai-education|Che cosa dovrebbero evitare di fare gli educatori con l'IA?]]
- [[making-ai-better-at-supporting-learning|Come possiamo rendere l'IA migliore nel sostenere l'apprendimento?]]
- [[interpreting-and-applying-aied-research|Come interpretare e applicare la ricerca sull'IA in educazione]]
