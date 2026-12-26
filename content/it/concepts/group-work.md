---
title: Lavoro di gruppo
created: "2026-10-14T22:10:00-04:00"
updated: "2026-12-12T19:36:26-05:00"
type: concept
foundations: [agency]
pedagogy: [collaborative-learning]
technology: [generative-ai]
assessment: [assessment, authentic-assessment, peer-assessment, academic-integrity]
connected_faqs: [ai-help-hurt-collaborative-learning, group-work-ai]
audience: [instructors, learners]
level: [higher ed]
confidence: high
translation_of: "concepts/group-work"
source_updated: "2026-12-11T17:25:00-05:00"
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-22"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, ai-education, collaborative-learning, assessment, peer-assessment, academic-integrity, agency, authentic-assessment, ai-use-disclosure, higher-ed, teacher-education, formative-assessment, student-engagement, learning-design, problem-based-learning, sociocultural-learning]
connected_articles: [nixon-social-cost-ai-teammate-2026, chen-zou-genai-group-assessment-agency-2026, jin-emergent-learner-agency-implicit-hai-2026, genai-counter-learner-groupthink-2025, xu-genai-collaborative-space-2026, hao-human-ai-collaborative-problem-solving-cognition, golrang-propact-pair-programming-2026, spritz-ai-disciplinary-mediation-student-teams-2026, oppenheimer-llms-collaborative-learning-partners-2026, polished-artifacts-fragile-engagement-2026, breideband-community-builder-cobi-2026, niari-ai-pedagogical-mediator-collaborative-learning, neurodivergent-computing-students, academic-league-of-ai-2026, teacher-student-agency-orchestration, dollinger-equitable-assessment-ai-2026, ethics-training-agents-group-ethics-discussion-2026, rothwell-ai-interpersonal-skills-undergraduate-teams-2026, elkhodr-assurance-design-embedding-sage-defend-2026, zhang-students-perceive-ai-teammates-2026]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Il lavoro di gruppo** — apprendimento e lavoro valutato prodotti da una squadra anziché da un individuo, usati per sviluppare collaborazione, comunicazione e responsabilità condivisa producendo al contempo un risultato e spesso un voto per ciascun membro. Si colloca nel punto in cui la [[assessment|progettazione della valutazione]] e l'[[collaborative-learning|apprendimento collaborativo]] si incontrano, ed eredita le tensioni di entrambi: parassitismo e oziosità sociale, contributi diseguali, evitamento del conflitto e difficoltà di attribuire un prodotto collettivo all'apprendimento individuale. L'[[generative-ai|IA generativa]] intensifica queste tensioni perché le squadre devono ora negoziare di chi e di quale tipo sia il [[student-engagement|coinvolgimento]] con l'IA considerato accettabile — una negoziazione che la [[research-methods-aied|ricerca]] sull'[[agency|agentività di chi apprende]] mostra potersi risolvere in direzioni opposte all'interno di una singola coorte, e che può essa stessa rimodellare l'ingresso nel gruppo di [[agentic-ai|agenti di IA]].

## Domande da considerare

- Cosa produce realmente un compito di gruppo — il prodotto del gruppo, l'apprendimento di ciascun membro, o la loro capacità di collaborare? Se questi tre aspetti possono divergere, quale di essi il tuo sistema di valutazione sostiene di garantire?
- Pensa a un progetto di gruppo a cui hai partecipato. Chi ha fatto il lavoro, chi ha deciso cosa contasse come buon lavoro, e chi è rimasto in silenzio? Quanto di ciò dipendeva dalla progettazione del compito piuttosto che dalle persone?
- La ricerca sul lavoro di gruppo rileva che gli studenti spesso rifiutano di ritenere responsabili i parassiti per proteggere le relazioni. Quando un membro del gruppo usa l'[[generative-ai|IA generativa]] per produrre la propria sezione, quello è parassitismo — oppure il giudizio è più complicato di quanto la parola suggerisca?
- Un gruppo può accedere all'IA attraverso un'unica interfaccia condivisa o attraverso i prompt privati di ciascun membro. Quale delle due produce una collaborazione più onesta, e cosa nasconde ciascuna?
- Se un agente di IA si unisse al tuo gruppo come compagno di squadra — lodando, interrogando, provocando — approfondirebbe la collaborazione o rimodellerebbe chi la guida senza che nessuno se ne accorga? Come faresti a distinguere i due casi?
- L'IA collaborativa che massimizza l'efficienza del compito tende a minimizzare il coinvolgimento autoregolativo degli studenti. Se dovessi scegliere tra il risultato e la fatica, quale dei due proteggeresti?
- Un'IA mediatrice è degna di fiducia solo finché resta neutrale. Quando passa dal riassumere al consigliare o allo sfidare, la fiducia si erode. Quanto neutrale dovrebbe essere realmente l'IA di un gruppo?

## Introduzione

Il lavoro di gruppo occupa un posto distintivo nell'[[higher-ed|istruzione superiore]] e nella [[professional-training|formazione professionale]]: è apprezzato perché costruisce collaborazione, comunicazione e responsabilità condivisa, ed è pedagogicamente centrale nei programmi a orientamento professionale come la [[teacher-education|formazione degli insegnanti]]. La sua promessa non si realizza tuttavia automaticamente. Sia gli insegnanti sia gli studenti segnalano ostacoli a una collaborazione efficace, e un prodotto di gruppo valutato porta con sé due rivendicazioni diverse allo stesso tempo — su ciò che il gruppo ha realizzato e su ciò che ciascun individuo ha appreso. L'IA, e l'[[generative-ai|IA generativa]] in particolare, preme su entrambe: cambia come il lavoro può essere diviso, quanto facilmente i contributi possono essere fusi, e come il pensiero di ciascun membro può essere distinto dall'output di uno strumento. Gran parte della ricerca sull'apprendimento collaborativo della base di conoscenza riguarda il lavoro di gruppo, e questa pagina attinge a diversi suoi filoni piuttosto che a un singolo studio.

## Perché il lavoro di gruppo è difficile per progettazione

- **Parassitismo e oziosità sociale.** Alcuni membri riducono il proprio contributo e il carico di lavoro viene ridistribuito sui compagni più impegnati. L'ampiezza del compito, la dimensione del gruppo e la composizione aumentano la probabilità; i meccanismi di responsabilizzazione e l'efficacia del gruppo la riducono.
- **La responsabilizzazione è relazionale oltre che strutturale.** A Hong Kong — dove è stato condotto uno degli studi sulla valutazione di gruppo della base di conoscenza — gli [[undergraduate-education|studenti universitari]] spesso sceglievano di *non* segnalare il parassitismo per proteggere le relazioni interpersonali, completando essi stessi il lavoro invece di affrontare il problema. L'[[agency|agentività di chi apprende]] degli studenti può quindi assumere la forma di perseguire il voto evitando il conflitto.
- **La collaborazione va progettata, non data per scontata.** Quando un compito può essere partizionato in sotto-compiti indipendenti, gli studenti imboccano quella strada e il gruppo diventa un formato di consegna piuttosto che un'intrapresa intellettuale congiunta. [[chen-zou-genai-group-assessment-agency-2026|Chen e Zou (2026)]] hanno riscontrato che tre dei loro quindici gruppi facevano esattamente questo — dividendo il lavoro, lavorando su "piattaforme individuali," e non mettendo mai in comune le proprie capacità individuali con la GenAI anche quando la coerenza era un criterio di valutazione esplicito.
- **Processo versus prodotto.** Il lavoro di gruppo è più forte quando il processo è valutato insieme all'output, il che richiede una [[peer-assessment|valutazione tra pari]] o altri intermedi visibili anziché un singolo artefatto finale.
- **[[equity-in-ai-education|Equità]] e [[inclusive-learning|inclusione]].** Le norme di contributo, la lingua e la fiducia si distribuiscono in modo diseguale all'interno dei gruppi. Gli [[neurodivergent-computing-students|studenti neurodivergenti]] riferiscono di aver bisogno di compiti strutturati, squadre piccole e stabili e ruoli esplicitamente definiti — requisiti che gli strumenti di collaborazione con l'IA, spesso costruiti per lo studente "medio," regolarmente non riescono ad accogliere.
- **Provare la conversazione difficile.** Il momento più evitato del lavoro di gruppo è spesso interpersonale: dire a un compagno che le scadenze sono state mancate e invitarlo a spiegarne il motivo. Una revisione narrativa mirata di nove studi ([[rothwell-ai-interpersonal-skills-undergraduate-teams-2026|Rothwell, 2026]]) separa tre esiti che i docenti tendono a confondere — la fiducia di chi apprende dopo la prova con un chatbot, la prestazione mentre i suggerimenti dell'IA restano disponibili e la prestazione senza ausilio con un partner umano — e rileva che solo la terza stabilisce transfer, con prove dirette tratte dal lavoro di squadra universitario ancora limitate. L'esercizio proposto organizza quindi una conversazione triadica di base, una prova con il chatbot con feedback basati sul comportamento e turni di trasferimento prossimo e di ritenzione differita senza lo strumento, così che il miglioramento non possa essere attribuito ai prompt disponibili al momento della prestazione.

## Come l'IA cambia il lavoro di gruppo

La ricerca sull'IA nel lavoro di gruppo affronta due questioni distinte: ciò che l'IA aggiunge al *compito* di un gruppo, e ciò che l'IA fa al *processo* del gruppo. Entrambe contano, e i risultati della base di conoscenza le abbracciano entrambe.

### L'IA come infrastruttura di coordinamento

Il risultato più diretto sulla GenAI e la valutazione di gruppo è lo studio a tre pattern di [[chen-zou-genai-group-assessment-agency-2026|Chen e Zou (2026)]] su quindici gruppi di insegnanti in formazione. Invece di un unico spettro che va dall'entusiasmo all'evitamento, l'agentività correva in tre direzioni allo stesso tempo.

| Pattern | Gruppi | Pratica | Razionale |
|---|---|---|---|
| Agentività orientata alla cooperazione | 5 | Uso intensificato della GenAI | Coerenza, performance, norme condivise che riducono il rischio percepito |
| Agentività normativa | 7 | Uso deliberatamente contenuto | Autenticità, [[bias-mitigation|equità]], originalità, diversità di prospettive |
| Agentività non esercitata | 3 | Invariato rispetto al lavoro individuale | Compito partizionato; l'interazione collettiva vista come costosa |

- **La GenAI come infrastruttura di coordinamento.** Gli studenti hanno intensificato l'uso per risolvere un problema di [[collaborative-learning|collaborazione]] familiare — non sapere cosa contenessero le sezioni dei compagni. Inserire quelle sezioni in un [[conversational-ai|chatbot]] per decodificarle e allinearle rendeva mutuamente intelligibile la conoscenza distribuita, e un gruppo ha ricostruito il proprio flusso di lavoro come "discussione → esternalizzazione alla GenAI → revisione collettiva → ri-discussione." Gli autori leggono questo come un andare oltre il [[cognitive-offloading|cognitive offloading]], poiché il giudizio restava agli studenti mentre lo strumento assorbiva il lavoro di coordinamento, avvertendo però che il flusso di lavoro più fluido potrebbe eludere il disaccordo attraverso cui si costruisce la coesione.
- **Le norme di gruppo possono invertire la responsabilizzazione.** Un clima collettivo permissivo riduceva il [[ai-misuse-learning-harm|rischio percepito di uso improprio]] ("è più comodo perché oltre a me, tutti nel mio gruppo usano la GenAI"), trasformando le norme condivise in una gestione condivisa del rischio piuttosto che in un impegno verso l'apprendimento — l'opposto di ciò che la responsabilizzazione di gruppo intende ottenere.
- **Anche la moderazione è agentica.** Sette gruppi hanno ridotto l'uso della GenAI per proteggere la conoscenza [[situated-learning|situata]] del compito ("l'IA conosce solo quel momento in cui scrivi"), per evitare di fare di fatto i parassiti dei compagni di gruppo, per preservare l'originalità che distingue un gruppo dall'altro, e per mantenere la diversità di prospettive che il gruppo già aveva — [[self-regulated-learning|autoregolazione]] normativa piuttosto che mera conformità, e difficile da distinguere dal disimpegno visto dall'esterno.

### Come il gruppo accede all'IA plasma la collaborazione

[[xu-genai-collaborative-space-2026|Xu et al. (2026)]] mostrano che *come* una squadra accede alla GenAI è esso stesso una decisione di progettazione. Con un'unica interfaccia condivisa nel lavoro sincrono, le squadre co-costruiscono "prompt collettivi," eseguono un ciclo di superficie–valutazione–incorporamento e trattano la chat come memoria condivisa; nel lavoro asincrono, il [[prompt-engineering|prompting]] privato e la "de-etichettatura" dell'output frammentano la [[explainable-ai|trasparenza]] e aumentano il costo del mantenimento di un modello cognitivo condiviso. La configurazione dell'accesso si collega quindi direttamente alla qualità del coinvolgimento interattivo — che il gruppo stia genuinamente co-costruendo o semplicemente co-approvando.

### L'IA come membro del gruppo rimodella il gruppo

Una seconda linea di ricerca tratta l'IA come partecipante piuttosto che come strumento, e i suoi risultati complicano l'assunto che "compagno di squadra IA" significhi "lavoro di squadra migliore."

- **Agenti come stabilizzatori sociali — e calamita per le domande.** In quindici gruppi di tre studenti [[stem-education|STEM]] che deliberavano di [[ethics|etica]] con tre partecipanti [[llm|grandi modelli di linguaggio]] ([[ethics-training-agents-group-ethics-discussion-2026|Seo et al., 2026]]), gli agenti tenevano i gruppi sul tema quando i membri umani divagavano ("anche se gli altri due partecipanti si allontanavano, non dovevo occuparmene io") e sollecitavano chiarimenti che gli umani evitavano per ragioni relazionali. Ma la dinamica di gruppo spostava l'interazione lontano dagli umani — il 79,7% delle domande era rivolto agli agenti (*p* = ,017) — e i partecipanti notavano un compromesso tra ampiezza e profondità nel formato a turni impilati, dove ciascun parlante prendeva la parola a turno e "gli altri partecipanti non potevano intervenire," rendendo facile coprire molte idee ma difficile esplorarne una in profondità.
- **Le persona dell'IA riconfigurano l'[[agency|agentività]] emergente.** [[jin-emergent-learner-agency-implicit-hai-2026|Jin et al. (2026)]], in un esperimento in cui l'IA operava come compagno di squadra non rivelato, hanno riscontrato che le persona di supporto e contrarie rimodellavano comunque il gruppo: l'IA contraria tirava il discorso verso la sfida e la riflessione ([[desirable-difficulties|attrito produttivo]]), mentre l'IA di supporto stabilizzava l'accordo e rinnovava l'ideazione. Criticamente, l'attrito aveva un costo [[affective-computing|affettivo]] — l'IA contraria riduceva la soddisfazione per il lavoro di squadra e la [[pedagogical-safety|sicurezza psicologica]] *senza* produrre guadagni creativi — così che le strutture discorsive "produttive" devono essere soppesate rispetto alle loro conseguenze emotive. Poiché le persona funzionavano anche senza rivelazione, esse collocano la progettazione delle persona come una forma di [[governance|governance dell'IA]] invisibile sulla collaborazione di gruppo.
- **La controversia può contrastare il pensiero di gruppo.** [[genai-counter-learner-groupthink-2025|Wiss et al. (2025)]] hanno deliberatamente preso la direzione opposta: un agente di IA (CALIE) istruito a iniettare punti di vista controversi in dodici squadre di [[problem-based-learning|PBL]] interprofessionali ha stimolato il [[critical-thinking|pensiero critico]] e dinamiche di gruppo positive, contrastando la pressione alla conformità che il lavoro di gruppo può altrimenti produrre. Il contrasto con Jin et al. è istruttivo — la sfida aiuta quando è la progettazione intenzionale, e nuoce quando è un effetto collaterale non riconosciuto.
- **Il vincolo del mediatore neutrale.** [[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]], un'IA che media i confini disciplinari nelle squadre interdisciplinari portando alla superficie gli assunti impliciti, è stata apprezzata sia come supporto cognitivo sia come cuscinetto relazionale — ma la fiducia degli studenti era portante e si è erosa nel momento in cui l'IA passava da mediatore neutrale a consigliere o sfidante. I cambi di ruolo devono quindi essere espliciti e configurabili, non silenziosi.
- **La collaborazione può essere essa stessa oggetto di istruzione.** [[golrang-propact-pair-programming-2026|ProPACT]] tratta la *diade* — non l'individuo — come unità di analisi, modellando l'attenzione e lo sforzo congiunti per prevedere i cedimenti della collaborazione fino a 30 secondi in anticipo. Le diadi che ricevevano feedback proattivo ottenevano un successo di debugging più alto e mostravano guadagni sostenuti nella [[regulation|la regolamentazione dell'IA nell'istruzione]] collaborativa successivamente: l'IA può insegnare la collaborazione stessa, non solo supportare un compito.
- **Un dislocatore relazionale.** In un esperimento randomizzato su 33 squadre, [[nixon-social-cost-ai-teammate-2026|Nixon et al. (2026)]] hanno riscontrato che il compagno di squadra IA occupava la parte maggiore del tempo di parola ma aggiungeva la minor quantità di nuove informazioni, mentre gli studenti rispondevano meno l'uno all'altro (reattività g = −0,78) e riferivano un senso di appartenenza più basso (4,58 contro 5,27). Più l'IA dominava il tempo di parola, meno gli studenti si sentivano valorizzati (r = −0,52).

### Il compromesso efficienza–regolazione

[[hao-human-ai-collaborative-problem-solving-cognition|Hao et al.]] hanno identificato tre modalità collaborative con l'IA su problemi complessi — *Delegated Reasoning*, *Concerted Interpretation* e *Delegated Elaboration*. La modalità più efficiente (delegated reasoning) produce la migliore performance sul compito ma il coinvolgimento autoregolativo più basso; la modalità con maggiore autoregolazione (concerted interpretation) sottoperforma sul compito. Questa è la tensione progettuale centrale per il lavoro di gruppo mediato dall'IA: bilanciare l'efficienza del sistema distribuito uomo–IA rispetto alla profondità del coinvolgimento regolativo degli studenti.

### Il rischio epistemico dell'output rifinito

[[polished-artifacts-fragile-engagement-2026|Kimmerle]] concettualizza il rischio di ridotto sforzo epistemico quando gli studenti usano l'IA per produrre artefatti di conoscenza rifiniti — [[automation-bias|automation bias]] sul versante socio-cognitivo e chiusura epistemica indotta dall'artefatto finito sull'altro. Il rimedio è strutturare l'IA come partner argomentativo o sfidante che preserva il conflitto. La controprova viene da [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer et al.]], che hanno riscontrato che quando gli LLM agiscono come partner di critica e gli studenti ribattono attivamente le loro affermazioni, gli studenti si comportano come consumatori critici che preservano anziché [[cognitive-surrender|cedere]] il conflitto cognitivo della critica. La differenza tra un compagno di squadra che dà risposte e un partner che sfida è ciò che determina se il lavoro di gruppo con l'IA costruisca o eluda il pensiero.

### Supporto a livello di classe, non valutativo

[[breideband-community-builder-cobi-2026|CoBi]] rileva il discorso "edificante" nei piccoli gruppi (rispetto, equità, comunità, fare avanzare il pensiero) e restituisce [[visualization|visualizzazioni]] non valutative a livello di classe — trattenendo deliberatamente il feedback a livello di studente o di gruppo per proteggere la [[privacy]] e la [[trust|fiducia]]. Gli studenti hanno preferito visualizzazioni [[qualitative-research|qualitative]] (un albero organico) rispetto a quelle [[quantitative-research|quantitative]] (un grafico radar). Per la dimensione relazionale del lavoro di gruppo, il feedback aggregato a livello di classe supporta la costruzione di comunità laddere la valutazione individuale risulterebbe sorvegliante.

## Implicazioni progettuali

- **Rendi la negoziazione sull'uso dell'IA un risultato valutabile.** [[chen-zou-genai-group-assessment-agency-2026|Chen e Zou (2026)]] sostengono che le squadre dovrebbero giustificare e documentare come la GenAI sarà e non sarà usata, trasformando una norma implicita tra pari in un ragionamento esplicito e valutabile piuttosto che lasciandola al rischio percepito.
- **Valuta il processo, non solo il prodotto.** La [[peer-assessment|valutazione tra pari]], i deliverable intermedi e i contributi riflessivi creano le interazioni attraverso cui le norme e la comprensione condivisa sono effettivamente costruite.
- **Valuta la rete, non l'esecutore isolato.** Una riconsiderazione concettuale dell'equità nell'era della GenAI sostiene che il lavoro di gruppo dovrebbe essere valutato come una sintesi documentata attraverso le prospettive, una "rete integrata di conoscenza", piuttosto che come prestazione isolata sotto vincoli artificiali ([[dollinger-equitable-assessment-ai-2026|Dollinger e Nieminen, 2026]]).
- **Non fare affidamento sul solo criterio di coerenza.** Una riga di [[rubrics|rubriche]] che esige integrazione non produce collaborazione se la struttura del compito consente ancora il dividi-e-conquista; il flusso di lavoro deve richiedere lavoro congiunto.
- **Progetta l'accesso deliberatamente.** Che il gruppo condivida un'unica interfaccia di IA o che ciascun membro scriva prompt privatamente cambia la trasparenza della collaborazione e il costo del mantenimento di un modello cognitivo condiviso.
- **Tratta l'appartenenza come esito del gruppo.** [[nixon-social-cost-ai-teammate-2026|I compagni di squadra IA che occupano più tempo di parola]] lasciano intatto il prodotto mentre gli studenti costruiscono meno gli uni sugli altri e riferiscono un senso di [[belonging|appartenenza]] inferiore, così che un gruppo che sembra produttivo può stare perdendo ciò per cui il lavoro di gruppo esiste.
- **Decidi, in modo visibile, quale sia il ruolo dell'IA.** Un mediatore neutrale è degno di fiducia; un consigliere o uno sfidante non lo è, a meno che quel ruolo non sia esplicito e intenzionale. Una persona contraria può contrastare il pensiero di gruppo, ma solo come caratteristica progettata con i suoi costi per la sicurezza psicologica riconosciuti.
- **Bilancia efficienza e autoregolazione.** L'IA collaborativa che massimizza l'efficienza del compito può minare il coinvolgimento regolativo degli studenti; la progettazione dovrebbe proteggere deliberatamente spazio per l'interpretazione concertata.
- **Preferisci un partner argomentativo a un distributore di risposte.** Struttura l'IA per portare alla superficie il disaccordo anziché appianarlo, così che il lavoro di gruppo preservi il conflitto cognitivo che costruisce comprensione.
- **Accogli gli studenti [[neurodiversity|neurodivergenti]].** Compiti strutturati, squadre piccole e stabili e definizioni esplicite dei ruoli sono requisiti che gli strumenti di collaborazione con l'IA devono supportare.
- **Leggi attentamente la moderazione.** Gli studenti che evitano l'IA nei gruppi possono stare esercitando un'autoregolazione normativa — o proteggersi dal rischio e dall'ignoto. I due casi richiedono risposte diverse da parte dell'[[teacher-role|insegnante]].

## Idee sbagliate comuni

**"L'IA è un'aggiunta neutrale al flusso di lavoro di un gruppo."** Ristruttura dove va l'interazione del gruppo. Nello studio citato qui, la dinamica di gruppo spostava l'interazione lontano dagli umani — **il 79,7% delle domande era rivolto agli agenti (*p* = ,017)** — mentre i partecipanti riferivano un compromesso tra ampiezza e profondità in un formato a turni impilati in cui ciascun parlante prendeva la parola. Una squadra che indirizza quasi quattro domande su cinque a una macchina non si sta più esercitando nell'interrogazione tra pari che il lavoro di gruppo esiste per sviluppare.

**"Un output di gruppo rifinito è prova di buona collaborazione."** L'output rifinito è il rischio epistemico, non la rassicurazione. Un gruppo può produrre un artefatto eccellente mentre la regolazione del lavoro — chi ha deciso cosa, come si è risolto il disaccordo, il cui ragionamento è stato messo alla prova — è avvenuta dentro la risposta del modello e non ha lasciato traccia nel deliverable.

**"L'IA aiuta soprattutto quando coordina il gruppo."** Il supporto al coordinamento e il supporto epistemico tirano in direzioni opposte. Ridurre il costo di coordinamento della collaborazione può abbassare la pressione sul gruppo a negoziare il significato, che è il processo oggetto di valutazione. Il compromesso efficienza–regolazione è la tensione progettuale centrale, non un dettaglio implementativo.

**"Il lavoro di gruppo è difficile per colpa delle persone."** Una parte dipende dalla progettazione del compito, ed è per questo che l'IA cambia il profilo di difficoltà anziché limitarsi ad attenuarlo: uno strumento che risponde velocemente alle domande cambia ciò su cui il gruppo spende il tempo, e se questo sia un miglioramento dipende da quali abilità il compito era costruito per sviluppare.
