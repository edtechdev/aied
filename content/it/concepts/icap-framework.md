---
title: Framework ICAP
created: "2026-10-14T21:58:00-04:00"
type: concept
connected_faqs: [designing-ai-into-learning]
foundations: [learning-design]
pedagogy: [active-learning, cognitive-psychology, collaborative-learning, learning-theories]
technology: [educational-nlp, learning-analytics]
confidence: high
translation_of: concepts/icap-framework
updated: "2026-12-10T18:25:54-05:00"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
connected_concepts: [active-learning, collaborative-learning, student-engagement, learning-analytics, constructivist, learning-design, metacognition, ai-literacy, human-in-the-loop-ai, limitations-in-aied-research]
connected_articles: [icap-cognitive-engagement-llm-agents, hingle-collaborative-ai-literacy-2025, interactive-learning-dashboards-engagement, multimodal-learning-genai, llm-facilitation-timing-online-discussions, adaptive-scaffolding-cognitive-engagement-its, cogevolution-student-cognitive-evolution-agent-2026, assessing-student-drive-framework-2025, tian-coders-disagree-icap-feedback-2026, krukowski-llm-cognitive-engagement-online-communities-2026, ding-learning-large-language-beyond-prompt-2026, gokcearslan-plagiarism-genai-icap-profiles-2026]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> Il **Framework ICAP** (Interactive–Constructive–Active–Passive) — una tassonomia del coinvolgimento cognitivo sviluppata da Michelene Chi che classifica il comportamento dello studente in quattro modalità di cambiamento della conoscenza, ordinate dalla meno alla più cognitivamente impegnata: *passiva*, *attiva*, *costruttiva* e *interattiva*. Nell'[[ai-education|IA nell'istruzione]], ICAP fornisce sia un obiettivo progettuale (costruire strumenti che suscitino coinvolgimento costruttivo e interattivo piuttosto che consumo passivo) sia una lente valutativa (misurare se studenti e sistemi di IA siano effettivamente impegnati nelle modalità superiori). ([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])([[icap-cognitive-engagement-llm-agents|Do, 2026]])

## Domande da considerare

- Pensa all'ultima volta che hai "imparato" qualcosa guardando un video o leggendo. Il framework ICAP lo definirebbe passivo. Cosa trattieni effettivamente dall'esposizione passiva rispetto allo spiegarlo a qualcun altro?
- ICAP ordina il coinvolgimento da passivo ad attivo a costruttivo a interattivo. Dove tendono a mantenere gli studenti gli strumenti di IA che hai usato — e cliccare attraverso una pratica adattiva conta come coinvolgimento reale o solo come attività?
- Lo spostamento più consequenziale è da Attivo a Costruttivo: generare spiegazioni o nuovi artefatti piuttosto che limitarsi ad applicare la conoscenza. Perché produrre qualcosa di nuovo potrebbe essere il passo che cambia davvero la comprensione?
- Uno studio ha rilevato che esperti umani superano di gran lunga i modelli di IA nell'etichettare i livelli di coinvolgimento. Se i sistemi automatizzati sottostimano sistematicamente il coinvolgimento, come dovremmo trattare le metriche di "coinvolgimento" generate dall'IA?
- ICAP mostra che uno strumento che risponde al posto tuo ti mantiene passivo, mentre uno che stimola e interroga ti spinge verso il coinvolgimento costruttivo e interattivo. Quale scelta progettuale faresti per i tuoi studenti?
- Il framework è usato sia come obiettivo progettuale sia come lente valutativa. Come potresti usare ICAP nel tuo insegnamento o nella tua progettazione per capire se gli studenti sono genuinamente coinvolti piuttosto che semplicemente attivi?

## Introduzione

ICAP si fonda sull'assunzione che *ciò che gli studenti fanno* determina quanto e cosa imparano. Il framework di Chi postula che, man mano che il coinvolgimento si sposta da passivo ad attivo a costruttivo a interattivo, la natura del cambiamento della conoscenza si approfondisce — dal conservare, all'attenzione, all'integrare nuove conoscenze con le [[prior-knowledge|conoscenze pregresse]], al co-creare conoscenza attraverso il dialogo. Questo rende ICAP un potente strumento analitico per l'IA nell'istruzione, dove la domanda progettuale centrale è se l'assistenza dell'IA supporti o soppianti il coinvolgimento cognitivo degli studenti.

## Le quattro modalità

| Modalità | Comportamento dello studente | Natura del cambiamento della conoscenza |
|----------|------------------------------|------------------------------------------|
| **Interattiva** | Dialogo con un altro studente o agente, co-costruendo significato; es. difendere una posizione, la [[collaborative-learning|risoluzione collaborativa di problemi]] | Co-creazione di nuova conoscenza attraverso un'attività congiunta e reciproca |
| **Costruttiva** | Generare un nuovo output oltre ciò che è dato; es. auto-spiegarsi, confrontare, riflettere, disegnare | Integrazione di nuove informazioni con le conoscenze pregresse per produrre una comprensione nuova |
| **Attiva** | Manipolare o agire sul materiale; es. prendere appunti, sottolineare, fermarsi a pensare | Attenzione e conservazione dell'informazione, talvolta senza profonda integrazione |
| **Passiva** | Ricevere informazioni senza azione manifesta; es. ascoltare una lezione, leggere | Conservazione dell'informazione, con ulteriore elaborazione limitata |

## ICAP nell'IA nell'istruzione

### Un obiettivo progettuale per gli strumenti di IA

ICAP riformula la domanda progettuale centrale per l'IA nell'istruzione: uno strumento di IA che *risponde al posto dello* studente lo mantiene nelle modalità passiva/attiva, mentre uno strumento che *stimola, interroga e [[scaffolding|fornisce impalcatura]]* può spingere gli studenti verso il coinvolgimento costruttivo e interattivo. Questo allinea ICAP alla [[pedagogy|pedagogia]] [[constructivist|costruttivista]] e alla ricerca sull'[[active-learning|apprendimento attivo]]. ([[multimodal-learning-genai|Varga-Atkins et al., 2026]])([[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]])

### Una lente valutativa per gli agenti di IA

ICAP serve anche come framework di misurazione. In uno studio, i ricercatori hanno esteso ICAP a una scala a 7 punti per caratterizzare il coinvolgimento cognitivo nel dialogo collaborativo, poi hanno confrontato annotatori umani addestrati con l'etichettatura basata su [[llm|LLM]] (in-context learning, [[prompt-engineering|prompting]] zero-shot e agenti riflessivi). L'affidabilità inter-valutatori umana (kappa = 0,906–0,998) superava di gran lunga l'annotazione LLM (kappa = 0,541–0,609), evidenziando il ruolo — e gli attuali limiti — di ICAP nella misurazione automatizzata del coinvolgimento per le pipeline di [[learning-analytics|learning analytics]]. ([[icap-cognitive-engagement-llm-agents|Do et al., 2026]])

### Guidare la facilitazione del dialogo collaborativo

Poiché il coinvolgimento interattivo è la modalità ICAP più alta, il framework aiuta a localizzare il valore della facilitazione da parte dell'IA nella [[collaborative-learning|discussione collaborativa online]]. La [[llm-facilitation-timing-online-discussions|ricerca sulla tempistica della facilitazione tramite LLM]] mostra che *quando* un'IA interviene in una discussione plasma se questa supporti o interrompa la co-costruzione interattiva della conoscenza — un'avvertenza informata da ICAP sul fatto che gli agenti di moderazione autonoma necessitino di una calibrazione verso una moderazione simile a quella umana piuttosto che verso una facilitazione troppo sollecita.

### ICAP e la progettazione della learning analytics

ICAP è alla base delle critiche alle metriche superficiali di "coinvolgimento": interagire con una dashboard cliccando i filtri è un coinvolgimento *attivo*, non *interattivo*. Le progettazioni di learning analytics efficaci suscitano [[self-assessment|auto-valutazione]] e dialogo bidirezionale piuttosto che limitarsi a mostrare dati — un'implicazione tratta direttamente dal framework di Chi. ([[interactive-learning-dashboards-engagement|Graf et al., 2026]])

### La transizione Attivo→Costruttivo come passaggio cruciale

Sebbene ICAP descriva una gerarchia, lo spostamento più consequenziale per l'apprendimento è il salto dalle modalità *Attiva* a quella *Costruttiva* (Chi & Boucher, 2023). Il coinvolgimento attivo (applicare la conoscenza a scenari simili ma non identici) prepara gli studenti, ma è il coinvolgimento costruttivo — generare spiegazioni, riassunti o nuovi artefatti — che li mette in grado di creare nuova conoscenza. Questo è il cuore del problema per l'IA nell'istruzione: uno strumento che mantiene gli studenti nella modalità Attiva (es. cliccare attraverso una pratica adattiva) può sembrare produttivo ma non li spinge mai verso la generazione costruttiva che produce una comprensione durevole. Gli interventi collaborativi e focalizzati sull'alfabetizzazione che costruiscono deliberatamente il balzo Attivo→Costruttivo tendono a mostrare i guadagni maggiori. ([[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]])

La parte "guadagni maggiori" di quell'affermazione è un'inferenza dal framework, non un confronto eseguito dalla rassegna. La revisione di nove studi che la sostiene (2015–2023) conta quante volte gli interventi *includevano* ciascuna modalità (9 passiva, 5 attiva, 7 costruttiva, 8 interattiva), non riporta alcuna dimensione dell'effetto per modalità, e nota che nessuno studio incluso si basava su una sola modalità, quindi nulla in essa isola il salto Attivo→Costruttivo ([[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]]). L'ordinamento è di Chi; ciò che la revisione aggiunge è che i professionisti combinano le modalità anziché sceglierne una.

Uno studio di 24 settimane su 347 candidati IELTS su una piattaforma di scrittura GenAI ha codificato 2.077 episodi di revisione del feedback e ha trovato una soglia in cui la gerarchia predice un gradiente. La modalità passiva era quella modale al 48,68% e l'interattiva la più rara al 4,62%, eppure i profili che contenevano una costruzione generata da chi apprende crescevano di 0,107 punti di band a settimana contro 0,02 del riferimento dominato dalla passività, mentre l'Alta Interattività (0,152) e l'Attivo-Costruttivo (0,131) erano statisticamente indistinguibili (Δ = 0,021, p aggiustato con Holm = ,85). Oltre il Costruttivo la modalità smetteva di predire la crescita: ciò che separava i profili era chi produceva il nuovo argomento ([[zhang-genai-feedback-l2-writing-icap-2027|Zhang et al., 2027]]).

### ICAP come segnale di impalcatura adattiva negli ITS

Le modalità di ICAP possono essere operazionalizzate come *stati obiettivo* tra cui un [[intelligent-tutoring|tutor adattivo]] sceglie per fornire impalcatura al coinvolgimento cognitivo sulla base di un [[student-modeling|modello dello studente]] in evoluzione. In un ITS logico, [[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi et al.]] sceglievano dinamicamente tra una modalità *Attiva* di esempi svolti "Guidati" e una modalità *Costruttiva* di esempi "Errati". Confrontando il Bayesian Knowledge Tracing (BKT) con il Deep [[reinforcement-learning|Reinforcement Learning]] (DRL) e una linea di base non adattiva su 113 studenti, entrambe le politiche adattive miglioravano la prestazione al post-test — ma in modo differenziato: il BKT dava i guadagni maggiori agli studenti con conoscenze pregresse basse (aiutandoli a recuperare), mentre il DRL produceva i punteggi post-test più alti tra gli studenti con conoscenze pregresse alte. Questa è una dimostrazione concreta del fatto che *personalizzare* efficacemente la modalità ICAP di un tutor intelligente dipende dalla modellazione della conoscenza attuale dello studente — e che nessuna singola modalità o metodo adattivo si adatta a ogni studente. Questo collega la gerarchia ICAP direttamente alla progettazione dell'[[adaptive-learning|apprendimento adattivo]] e del [[knowledge-tracing|knowledge tracing]].

### ICAP come modello dello stato cognitivo per generare agenti simili all'umano

Oltre a selezionare le modalità del compito, ICAP è stato incorporato direttamente nel *modello cognitivo* di un agente educativo generativo. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] costruisce un "percettrone di profondità cognitiva" basato su ICAP che mappa gli input a una distribuzione di probabilità sui quattro livelli ICAP, fondendola con aggiornamenti di stato ispirati all'evoluzione e recupero mnemonico basato sulla [[item-response-theory|teoria della risposta all'item]] per simulare l'evoluzione cognitiva di uno studente (incluse transizioni come confusione → intuizione). Le ablazioni mostrano che rimuovere il modulo di percezione ICAP fa collassare la capacità dell'agente di distinguere apprendimento superficiale da apprendimento profondo — evidenza che la tassonomia ICAP può servire come misura interna fine del coinvolgimento cognitivo per la [[simulating-students|simulazione degli studenti]], non solo come lente valutativa esterna.

### ICAP come ancoraggio della valutazione dell'interazione riflessiva con la GenAI

L'enfasi di ICAP sul coinvolgimento generativo e a livello di processo è stata adottata dai framework di valutazione che valutano *come* gli studenti imparano con l'IA generativa. [[assessing-student-drive-framework-2025|Il framework DRIVE]] allinea esplicitamente il suo costrutto centrale — l'interazione riflessiva profonda con l'output della GenAI — al tipo di coinvolgimento generativo che ICAP identifica come conducente a un apprendimento più profondo, e lo usa per distinguere il consumo superficiale dalla rielaborazione laboriosa e riflessiva dei contenuti generati dall'IA. Questo posiziona ICAP come ancoraggio teorico per progettare e misurare interazioni di apprendimento significative con la [[generative-ai|GenAI]] piuttosto che limitarsi a tracciare l'uso.

### ICAP come menù ordinato di opzioni didattiche

ICAP può anche ordinare l'*istruzione* anziché l'attività di apprendimento. In una sperimentazione randomizzata di un semestre in un corso di programmazione del primo anno, quattro approcci per insegnare il prompting GenAI orientato all'apprendimento sono stati costruiti a livelli ICAP ascendenti: un promemoria passivo di due frasi, letture passive di scenari con [[worked-examples|esempi svolti]], selezione attiva di ciascun componente del prompt tra tre opzioni, e scrittura costruttiva seleziona-poi-scrivi con feedback automatizzato. I 1.024 studenti distribuiti tra essi mostravano guadagni immediati di qualità del prompt che crescevano monotonicamente con il livello progettato, da 8 punti percentuali dopo il promemoria a 39, 45 e 51. Lo stesso ordinamento reggeva a un post-test di fine semestre sei settimane dopo (6, 15, 17 e 24 punti) ([[xiao-brief-instruction-prompting-skills-2026|Xiao et al., 2026]]). Le condizioni 3 e 4 non differivano, quindi il passo costruttivo comprava durabilità anziché un guadagno immediato maggiore.

Gli autori sono cauti con l'inferenza, e la cautela è la parte utile. Le condizioni differivano anche per durata, da una mediana di 0,89 a 36,92 minuti, e per quanto del framework a sei componenti gli studenti vedessero; controllare per il tempo sul compito lasciava le differenze essenzialmente invariate e il tempo non prediceva i guadagni ritardati, ma non è stato raccolto alcun controllo diretto della manipolazione. Le quattro condizioni vanno quindi lette come opzioni didattiche complete a costi realistici — la scelta che un docente affronta davvero — anziché come quattro livelli isolati di un'unica variabile psicologica. È un'affermazione più stretta dell'ipotesi di ordinamento di ICAP e più utilizzabile.

## Implicazioni per la progettazione e la ricerca

1. **Progettare per le modalità superiori.** Gli strumenti di IA dovrebbero spingere gli studenti a generare, spiegare e dialogare — attività costruttiva e interattiva — piuttosto che erogare contenuti passivi o agire come macchine delle risposte. ([[multimodal-learning-genai|Varga-Atkins et al., 2026]])
2. **Coinvolgere gli studenti attraverso le modalità.** L'istruzione efficace sull'[[ai-literacy|alfabetizzazione in IA]] coinvolge gli studenti a livelli ICAP multipli — esposizione passiva, manipolazione attiva, generazione costruttiva e dialogo interattivo — selezionando la modalità che si adatta all'obiettivo di apprendimento. ([[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]])
3. **Misurare il coinvolgimento onestamente.** ICAP offre a ricercatori e progettisti un vocabolario comune per distinguere il coinvolgimento cognitivo genuino dalla mera attività — un correttivo al superficiale [[student-engagement|coinvolgimento dello studente]]. ([[icap-cognitive-engagement-llm-agents|Do et al., 2026]])
4. **Attenzione al divario di annotazione umano-LLM.** Se i sistemi automatizzati sono usati per codificare il coinvolgimento, il loro scarto sistematico rispetto agli umani addestrati deve essere tenuto in conto. ([[icap-cognitive-engagement-llm-agents|Do et al., 2026]])

È la progettazione del compito, non solo quella dello strumento, a fissare il tetto. Su 829 thread codificati in 40 corsi universitari, gli artefatti prodotti dove il dialogo era Costruttivo o Interattivo ricevevano valutazioni dei pari sulla qualità finale leggermente più alte ([[zhuang-dialogue-to-task-cognitive-engagement-2026|Zhuang et al. (2026)]]).

## Idee sbagliate comuni

**"L'ICAP è una tassonomia per etichettare le attività."** È una lente di progettazione e valutazione con un'affermazione di ordinamento: l'impegno passivo, attivo, costruttivo e interattivo differiscono nell'apprendimento che producono, quindi "costruisci strumenti che elicitano impegno costruttivo e interattivo anziché consumo passivo" è un bersaglio di progettazione anziché un esercizio di classificazione. Etichettare una lezione con una modalità senza cambiare ciò che gli studenti fanno non ha applicato il framework.

**"Il tempo sul compito o il volume di interazione indicizzano il livello di impegno."** Il volume conta l'attività, non la modalità. Scorrere è attivo e passivo in sensi diversi nello stesso momento, e uno studente che genera molti clic può comunque stare ricevendo anziché costruendo. Il valore del framework è precisamente che distingue tipi di impegno che le metriche di attività confondono.

**"Un tutor IA produce automaticamente impegno interattivo perché conversa."** La conversazione è il mezzo, non la modalità. Un dialogo in cui il sistema fornisce ogni contributo sostanziale è passivo per il discente che indossa un'interfaccia interattiva, che è la stessa confusione che la [[student-engagement|letteratura sull'impegno]] documenta tra attività comportamentale e investimento cognitivo.

**"Le modalità ICAP più alte sono sempre migliori."** Costano di più, e l'ordinamento riguarda l'apprendimento per unità di elaborazione rilevante, non ciò a cui una lezione dovrebbe sempre puntare. La fluenza fondativa può richiedere ripetizione attiva prima che il lavoro costruttivo sia possibile; l'errore è fermarsi lì, non passarvi attraverso.
