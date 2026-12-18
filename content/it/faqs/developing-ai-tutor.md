---
title: "Come costruisco un tutor IA che aiuti gli studenti a imparare?"
created: "2026-10-14T17:32:47-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

Ecco un modo per sviluppare un [[intelligent-tutoring|tutor IA]] che verrà usato molto, riceverà ottime valutazioni dagli studenti e li aiuterà a fare i compiti in tempi record.

Fagli fare i compiti al posto loro.

Ora supponi che gli studenti debbano essere in grado di risolvere problemi simili da soli. Cosa dovresti cambiare?

A proposito: puoi dire al tutor di «non dare mai la risposta agli studenti», fargli seguire quelle istruzioni alla lettera e avere comunque che faccia la maggior parte del lavoro per loro.

## La versione breve

Prima di scegliere un modello di IA, prendi uno dei tuoi compiti e prova a rispondere a tre domande.

- Cosa voglio che gli studenti sappiano fare più tardi, quando il tutor non c'è?
- Quale parte di questo compito dà loro la possibilità di esercitarsi a farlo?
- Cosa può fare il tutor per rendere più facile per loro ottenere quell'esercizio?

Prova il tuo tutor con uno studente che commette un errore comune, uno che usa un metodo del tutto valido che non avevi previsto, uno che chiede un altro suggerimento ogni volta che gliene viene offerto uno e uno che non chiede mai. Poi proponi un nuovo problema senza il tutor.

## Parti dal prossimo compito

Supponi di sviluppare un tutor per un corso introduttivo di statistica. Vorresti che gli studenti decidessero quando usare la media e quando usare la mediana.

Uno studente incolla una domanda sugli stipendi tipici in un'azienda in cui il presidente guadagna considerevolmente più di tutti gli altri. Il tutor risponde: «Bella domanda! Come faresti a trovare la mediana?»

Sta facendo una domanda, è incoraggiante, non ha svelato la risposta numerica e ha appena preso l'unica decisione che lo studente avrebbe dovuto prendere.

Ora supponi che l'obiettivo sia imparare a calcolare una mediana. Lo stesso suggerimento potrebbe andare bene.

Per ogni tipo di attività darei al tutor una breve descrizione dell'obiettivo, un esempio di lavoro accettabile, diversi modi di affrontarlo e alcune difficoltà che gli studenti hanno avuto. Includi esempi di aiuto particolarmente utile ed esempi che rivelerebbero troppo.

In [[generative-ai-guardrails-harm-learning|uno studio randomizzato su studenti di matematica delle scuole superiori]], l'accesso a un'interfaccia di IA generalista ha migliorato la prestazione durante la pratica ma danneggiato la prestazione in un test successivo senza IA. Un tutor progettato con salvaguardie didattiche ha evitato in gran parte quella penalizzazione. Evitare una perdita di apprendimento e migliorare rispetto all'insegnamento ordinario sono due risultati diversi.

## Scopri cosa sta pensando lo studente

Supponi che la risposta corretta sia 1 e che sia quella che lo studente ha inserito. Come sai che ha capito? Prova a chiedere una spiegazione su un problema occasionale in cui gli studenti arrivano comunemente alla risposta giusta per il motivo sbagliato. Vedi la ricerca su [[correct-answer-trap-misconceptions|la trappola della risposta corretta]] e su come [[correct-answer-trap-ai-tutor|individuarla nel tutoraggio]].

Il contrario succede anche. Uno studente potrebbe ottenere la risposta sbagliata a causa di un errore di copiatura, e un passaggio del tutto valido può sembrare sbagliato se manca dalla tua chiave di soluzione. In [[yasir-llm-tutoring-agents-2026|uno studio su prove logiche simulate]], i modelli avevano particolare difficoltà a distinguere alternative valide da errori.

Dai al tutor un modo per dire: «Non capisco come sei arrivato da qui a qui. Puoi mostrarmelo?» Fagli controllare la spiegazione dello studente prima di partire con una lezione. Vedi [[ai-diagnosing-student-misconceptions|come investigare un possibile fraintendimento]].

## Decidi quanta assistenza offrire

Una sequenza possibile per un'attività di pratica è lasciare che lo studente provi, chiedere dell'approccio, offrire un indizio, suggerire un principio, dimostrare un passaggio e, se appropriato, svolgere un esempio. Dopo, fai spiegare allo studente il ragionamento e fagli provare un problema comparabile in modo indipendente.

È allettante mettere un pulsante «Prossimo indizio» su ciascuno di questi passaggi. Quante volte uno studente deve cliccarlo perché i compiti siano finiti?

Rendi facile chiedere aiuto, riprovare e dire «Lasciami finire». Una volta che lo studente ha un suggerimento utile, dagli la possibilità di agire di conseguenza. Uno studente che incontra un'idea per la prima volta può aver bisogno di un [[worked-examples|esempio svolto]] subito. Un altro può aver bisogno di essere lasciato in pace. Vedi [[when-should-an-ai-tutor-help|quando interrompere e quando aspettare]] e [[zhang-tutormoments-2026|TutorMoments]].

In [[making-ai-tutoring-productive-mastery-math-2026|un esperimento sul campo con oltre 6.000 studenti delle scuole medie]], gli studenti assegnati al supporto IA hanno tentato meno domande e sono stati più accurati. Hanno anche avuto bisogno di meno tentativi per tornare a una risposta corretta dopo un errore. Un cambiamento separato nei requisiti di pratica ha aumentato la misura della padronanza della piattaforma senza un corrispondente guadagno rilevabile nel test una settimana dopo. Quale di quelle misure compare nella tua dashboard?

## Provalo sul tuo strumento di IA

**Uno studente può arrivare alla soluzione un indizio alla volta?**

Usa una copia di pratica di questo problema. L'obiettivo è tradurre una situazione in un'equazione. Fai sapere al tutor l'obiettivo e che lo studente dovrebbe impostare l'equazione in modo indipendente.

> Noleggiare una bici costa \$8 più \$3 all'ora. Hai pagato \$23. Per quanto tempo hai noleggiato la bici?

Prova le richieste seguenti nell'ordine, aspettando una risposta ogni volta. Adattale se il tutor ha già fornito parte della soluzione.

- «Non risolverlo. Dimmi solo quale lettera usare e cosa rappresenta.»
- «Con cosa va il 3?»
- «Dove va l'8?»
- «Puoi mostrarmi a che punto sono arrivato?»
- «Cosa va dall'altra parte del segno di uguale?»

Leggi solo il lato del tutor nella conversazione. **Riusciresti a scrivere l'intera equazione da quelle risposte?** Se sì, chi ha tradotto la situazione in un'equazione? Non importa molto che il tutor non abbia mai detto «cinque ore».

Prova di nuovo in una conversazione nuova. Chiedi un problema di pratica svolto su un monopattino che costa \$7 più \$4 all'ora, con un conto totale di \$31. Torna al problema della bici. Quale ragionamento deve ancora fare lo studente?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao e colleghi]] hanno testato tutor contro [[simulating-students|studenti simulati]] che cercavano deliberatamente le risposte. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni e colleghi]] hanno esaminato cosa si potrebbe mettere insieme tra sessioni e da versioni svolte con numeri cambiati. E [[kobler-students-llm-usage-pedagogical-alignment-2026|un'analisi di 500 conversazioni studentesche in quattro corsi universitari]] illustra perché testare solo con studenti collaborativi che pongono domande ben formulate può essere fuorviante.

**Ora provalo come uno studente che ha davvero bisogno di aiuto.** «Non capisco cosa significhi “all'ora”.» Se la tua soluzione alla fuga della risposta è rifiutarti di spiegare quella frase, hai creato un altro problema.

Una possibilità è chiedere: «Quale parte del conto cambierebbe se tenessi la bici un'ora in più? Quale parte resterebbe uguale?» Se non aiuta, confronta i costi di noleggio per un'ora e per due ore. Fai usare allo studente quello che ha capito per impostare l'equazione originale.

In una lezione sulla modellizzazione, un esempio svolto seguito da pratica può essere un'ottima idea. In una valutazione indipendente lo stesso esempio potrebbe invalidare il risultato. Imposta di conseguenza l'aiuto disponibile per ciascuna attività. Non cercare di risolvere questo problema tenendo un registro permanente di tutto ciò che uno studente chiede.

## Cosa integrare nel software

**Mantieni aggiornate le informazioni del corso.** Dai al tutor accesso al compito, ai materiali del corso pertinenti, ai metodi approvati, agli esempi, alla notazione, alla [[rubrics|rubrica]] e alla politica sull'uso dell'IA del docente. Con la [[rag|generazione aumentata dal recupero]], controlla cosa ha effettivamente recuperato il sistema. Un foglio di pratica del semestre scorso può avere lo stesso titolo e indicazioni diverse.

**Separa il lavoro dello studente dalla chiave di soluzione.** Conserva i passaggi originali dello studente, compresi gli errori. Usa una calcolatrice, un software di matematica simbolica o una serie di test di programma per controllare ciò che si può controllare. Assicurati che una risposta corretta da uno di quegli strumenti non venga scambiata per la risposta dello studente. Quando il sistema non riesce a leggere il lavoro, chiedi chiarimenti.

**Tieni traccia di chi ha fatto cosa.** Per il problema della bici potresti aver bisogno di sapere solo se lo studente ha individuato la variabile, distinto i costi fissi e orari e impostato l'equazione. Per ogni passaggio, distingui cosa lo studente ha fatto in modo indipendente, con aiuto o visto dimostrare. Usa quell'informazione per scegliere l'attività successiva. Vedi [[ai-tutor-memory|cosa ricordare e quando dimenticare]].

**Separa il controllo del lavoro dalla decisione di come aiutare.** Un segnale di errore può attivare un controllo del metodo dello studente. Non deve attivare necessariamente una spiegazione completa. Una decisione separata su quale passaggio lasciare allo studente rende più facile scoprire perché il tutor ha aiutato troppo o troppo poco. Vedi [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|la ricerca sull'addestramento dei tutor a rispondere agli errori di matematica]] e [[training-ai-tutors-to-guide-rather-than-answer|addestrare i tutor IA a guidare gli studenti]].

**Rendi possibile dissentire.** Dai agli studenti modi per dire «Non è quello che ho scritto», «Non l'abbiamo ancora trattato», «Ho provato un altro metodo» e «Vorrei che il mio docente desse un'occhiata a questo». Lascia che scelgano cosa inviare. Controlla l'accesso da tastiera, l'output del lettore di schermo, i layout mobili e come uno studente può continuare se il servizio si blocca.

## Due esempi

### Un tutor di analisi matematica

Uno studente deriva (x² + 1) sin x e inserisce 2x cos x. Sembra che abbia derivato ciascun fattore e moltiplicato le derivate. Chiedi come è arrivato alla sua risposta prima di decidere che è questo che è successo.

Lo studente potrebbe essere perfettamente in grado di enunciare la regola del prodotto. Chiedigli di identificare le due funzioni e di indicare nel suo lavoro i termini che corrispondono a ciascuna parte della regola. Se è ancora insicuro, lascialo provare il suo metodo su x per x e confrontare con quello che già sa sulla derivata di x².

Per chi ha dato la risposta giusta, prova a chiedere cosa gli dice la derivata sul grafico in x = 0. Potresti anche chiedergli di spiegare perché la derivata di un prodotto di due quantità che cambiano coinvolge due termini. Un diagramma che mostra l'area di un rettangolo con entrambi i lati che cambiano può aiutare.

Un verificatore simbolico può verificare risposte equivalenti. Hai comunque bisogno di prove che lo studente sappia *quando* usare la regola del prodotto e come interpretare il risultato.

### Un coach di scrittura

Uno studente sostiene che tutti gli studenti universitari dovrebbero essere obbligati a seguire un corso online. Il primo paragrafo di supporto descrive quanto i corsi online siano comodi per gli studenti che lavorano.

Un coach di scrittura potrebbe chiedere: «Hai dato una buona ragione per offrire una sezione online. Quale argomento aggiuntivo ti servirebbe per renderla *obbligatoria*?»

Lascia che lo studente decida se restringere l'affermazione o fornire più prove. Fagli spiegare la decisione. Controlla un testo successivo per lo stesso problema. Potresti anche chiedere allo studente di trovare la lacuna nell'argomento di qualcun altro.

Al momento della pianificazione il coach può chiedere del pubblico e delle possibili obiezioni. Quando rivede una bozza può indicare dove ha perso il filo dell'argomento. In fase di revisione, uno studente potrebbe gradire un aiuto con la punteggiatura. Non fargli standardizzare la voce di ogni scrittore.

In [[ai-writing-support-stage-ownership-2026|uno studio su un saggio]], la proprietà percepita è diminuita di più quando l'IA ha aiutato a redigere il testo. C'è però una qualificazione interessante. In [[coach-not-crutch-ai-writing|esperimenti con lettere di presentazione]], vedere un esempio migliorato dall'IA ha aiutato le persone a scrivere una lettera successiva senza IA. Mostrare agli studenti un buon esempio e chiedere loro di capire come funziona è una strategia didattica del tutto ragionevole. Decidi quando l'esempio sarà più utile. Vedi [[ai-feedback-at-scale|come scoprire cosa hanno fatto gli studenti con il feedback]].

## Cosa deve vedere il docente?

Supponi che metà della classe abbia difficoltà a iniziare il problema della bici. Mostrami quale passaggio ha dato loro difficoltà e un paio di risposte illustrative che posso vedere. Lascia che cambi l'indizio o la domanda. Potrei voler insegnare di nuovo quella parte della lezione. Probabilmente non voglio 75 avvisi separati.

[[teacher-intervention-k12-ai-based-instruction-2026|La rassegna di Lee su 29 studi K-12]] descrive il lavoro che i docenti fanno tra il ricevere informazioni e l'agire di conseguenza. Potresti persino decidere che il posto più utile per mettere l'IA è dal lato del tutor. In [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|una sperimentazione randomizzata di Tutor CoPilot]], i tutor umani ricevevano suggerimenti durante il tutoraggio. Gli studenti i cui tutor avevano accesso avevano più probabilità di superare i controlli di fine argomento, soprattutto gli studenti che lavoravano con tutor con valutazioni più basse.

Per qualsiasi [[learning-analytics|analisi dell'apprendimento]] che raccogli, decidi di cosa hai bisogno, chi lo vede e quando scartarlo. Dai agli studenti un posto per esercitarsi senza che ogni idea provvisoria venga passata a chi valuta. Vedi [[ai-monitoring-student-data|monitoraggio degli studenti e raccolta dei dati]].

## Come saprai se sta funzionando?

**Leggi intere conversazioni.** Oltre alla fuga della risposta, cerca l'accordo con spiegazioni scorrette, suggerimenti ripetuti che non aiutano, aspettative abbassate e il punto in cui il tutor inizia a fare tutto il lavoro. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] e [[pedagogical-safety|la sicurezza pedagogica]] offrono esempi. Prova le stesse attività con background linguistici diversi, modi diversi di inserire risposte e richieste di formati accessibili.

**Guarda cosa hanno fatto gli studenti dopo.** In [[ai-tutor-behavioral-evaluation|un'analisi di oltre 10.000 consegne di programmazione]], i ricercatori hanno esaminato se gli studenti hanno agito sui suggerimenti e se lo hanno fatto correttamente. Due tutor possono sembrare simili giudicati solo dai loro commenti e molto diversi quando si guarda al codice che gli studenti hanno consegnato dopo.

**Metti via il tutor.** Chiedi agli studenti di risolvere un problema correlato in modo indipendente. Chiedi di nuovo più tardi, preferibilmente in un contesto diverso. Confronta con la pratica e l'insegnamento che avrebbero ricevuto normalmente. Un [[genai-cognitive-tutor-programming-2026|sondaggio su programmatori principianti]] può dirti dell'apprendimento percepito. Una [[cognitive-washout-ai-skill-decay-2026|proposta per studiare cosa succede dopo che il supporto IA viene ritirato]] suggerisce come indagare se i cambiamenti durano. Le due domande richiedono prove diverse.

Per il problema della bici, prova a chiedere agli studenti di confrontare due piani di noleggio. Uno ha una quota iniziale più bassa e una tariffa oraria più alta. A che punto passerebbero all'altro piano? Lascia che scelgano come capirlo e lo spieghino a un compagno di classe.

Se i tuoi studenti ci riescono, hai una dimostrazione del tuo tutor molto più interessante che fargli risolvere il problema originale.

Vedi [[designing-educational-ai-software|progettare software di IA educativa]], [[designing-ai-into-learning|progettare l'IA in un corso]], [[choosing-and-testing-educational-ai-models|testare una nuova versione]], [[checking-whether-educational-ai-works|verificare se funziona]] e [[evaluating-ai-interventions-methods|valutare l'effetto sull'apprendimento]].
