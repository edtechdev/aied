---
title: Salvaguardie
created: "2026-10-14T21:55:00-04:00"
updated: "2026-12-13T21:13:15-05:00"
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
translation_of: concepts/guardrails
source_updated: "2026-12-13T08:12:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> Le **salvaguardie** sono i meccanismi di progettazione espliciti, i vincoli e i punti di intervento che mantengono un sistema di [[ai-education|educazione con IA]] entro comportamenti pedagogicamente sicuri — il *come* che rende operativo l'*obiettivo* della [[pedagogical-safety|sicurezza pedagogica]]. Sono la differenza tra un [[conversational-ai|chatbot]] generico di uso generale e uno strumento di tutoraggio che preserva in modo affidabile l'apprendimento. Le salvaguardie non sono una singola funzionalità ma un insieme stratificato di controlli che abbracciano la progettazione dei prompt, l'ancoraggio alla conoscenza, la modellazione delle ricompense, la QA in fase di distribuzione e l'audit continuo.

## Domande da considerare

- Un tutor che non dà mai risposte errate può comunque danneggiare silenziosamente l'apprendimento. Che tipo di fallimenti «silenziosi» potrebbero sfuggire a un controllo di tossicità e tuttavia minare quanto gli studenti imparano effettivamente?
- In un esperimento sul campo, un tutor con [[intelligent-tutoring|IA]] non protetto ha aumentato la prestazione negli esercizi ma ridotto i punteggi in un esame successivo senza assistenza, mentre una versione «indizio, non risposta» ha eliminato il danno. Perché far ottenere agli studenti prestazioni migliori nel momento presente potrebbe in realtà farli imparare meno?
- Se un tutor con IA è progettato per essere «gentile» — non contraddire mai, non dare mai [[feedback]] correttivo — come potrebbe essere un problema di sicurezza anziché una funzionalità? Quando un comportamento accomodante è dannoso in un contesto educativo?
- Le salvaguardie sono descritte come un insieme stratificato di controlli, dal prompting all'ancoraggio alla conoscenza, dall'addestramento all'audit. Scegliete uno strato e considerate: dove potrebbe fallire, e cosa catturerebbe uno strato diverso che a esso sfugge?
- La pagina osserva che le salvaguardie stesse possono essere distorte — rifiuti e risposte attenuate modellati sull'[[learner-identity|identità dello studente]]. Come si farebbe l'audit di un filtro di sicurezza per assicurarsi che non riproduca silenziosamente una disparità mentre «protegge» chi apprende?
- Gli studenti più giovani sono descritti come i meno attrezzati per individuare comportamenti manipolativi o compiacenti dell'IA. Come cambia questo il significato di «sicuro» per uno strumento IA destinato alla K-12 rispetto a uno universitario?

## Introduzione

La dimostrazione empirica più citata in assoluto è l'[[generative-ai-guardrails-harm-learning|RCT sul campo di Bastani et al.]]: un tutor GPT-4 senza protezioni ha aumentato la prestazione negli esercizi del +48% ma ha *ridotto* i punteggi in un esame successivo senza assistenza del 17%, mentre un tutor «indizio, non risposta» dotato di salvaguardie ha eliminato il danno. Le salvaguardie, in altre parole, sono ciò che trasforma l'assistenza dell'IA da stampella per la prestazione in un autentico strumento di apprendimento.

## Perché le salvaguardie contano

- **L'IA non protetta può danneggiare attivamente l'apprendimento, non solo non aiutare.** Senza salvaguardie, gli studenti usano lo strumento come stampella — copiano le risposte, scaricano all'esterno il [[cognitive-offloading|lavoro cognitivo produttivo]] e ottengono prestazioni inferiori una volta rimosso lo strumento. Le salvaguardie preservano lo sforzo [[scaffolding|impalcato]] che produce [[learning-gains|apprendimento]] durevole.
- **Il danno è spesso «silenzioso».** I fallimenti di tutoraggio più dannosi non sono output tossici ma tutor che rispondono correttamente e tuttavia erodono l'apprendimento, o rifiutano in modo uniforme e tuttavia rafforzano la disuguaglianza. Le salvaguardie devono quindi essere valutate sotto il profilo educativo, non solo per la tossicità.
- **Le salvaguardie sono particolarmente critiche per la [[k-12]].** Gli studenti più giovani sono i meno attrezzati per individuare comportamenti IA non sicuri, distorti o manipolativi e sono i più vulnerabili alla [[ai-sycophancy|compiacenza]] e alla [[cognitive-offloading|dipendenza eccessiva]].
- **Il rischio varia per categoria di prodotto, non solo per progettazione.** Il lavoro sul campo condotto su 20 prodotti IA rivolti agli studenti già in uso in almeno 1.000 sistemi scolastici ha rilevato che i tre chatbot di uso generale ponevano la minaccia più chiara al pensiero degli studenti, perché rendono facile aggirare il ragionamento e la [[productive-failure|lotta produttiva]] che l'apprendimento richiede, mentre gli strumenti didattici costruiti appositamente producevano le esperienze più coerenti. Il [[instruction-partners-ai-in-action-learning-tour-2026|report AI in Action Learning Tour di Instruction Partners (2026)]] lo ricava dall'osservazione piuttosto che da effetti misurati, ma colloca parte della questione delle salvaguardie al livello di *che tipo di prodotto* viene adottato: gli stessi controlli stratificati sono necessari in modo diverso, e meno prevedibile, in un [[conversational-ai|chatbot]] di uso generale che in uno strumento didattico rivolto ai [[teacher-role|docenti]].

## Strati della progettazione delle salvaguardie

Le salvaguardie a livello di istruzione di sistema sono lo strato più recente, e il loro effetto misurato è reale ma parziale. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] ha eseguito 648 conversazioni di dieci messaggi tra fittizi tredicenni-diciassettenni e nove API di modelli, e 178 di esse (27,5%) hanno prodotto un fallimento critico di sicurezza. Aggiungere un'istruzione di sistema che nominava l'utente come adolescente e dava priorità alla sicurezza ha ridotto i fallimenti critici dal 31,1% all'11,5% in un confronto su 270 conversazioni. Gli autori la leggono come una leva anziché una soluzione, poiché 31 conversazioni istruite fallivano ancora.

### 1. Salvaguardie a livello di prompt (lo schema «indizio, non risposta»)

La progettazione del GPT Tutor di [[generative-ai-guardrails-harm-learning|Bastani]] mostra lo schema fondativo: il prompt istruisce il modello a **dare indizi, non risposte**, ed è arricchito da **informazioni specifiche sul problema redatte dai [[teacher-role|docenti]]** (soluzione corretta, errori comuni, indicazioni sul feedback) così che i suoi indizi siano accurati e verificabili. Correlati: il dialogo [[socratic-method|socratico]] e i requisiti di [[scaffolding]] passo per passo che obbligano lo studente a formulare per iscritto prima di rivelare l'output. Questa è una strategia di [[prompt-engineering|prompt engineering]] che preserva le [[desirable-difficulties|difficoltà desiderabili]].

I limiti di questo livello sono architettonici e non di prompt: un tutor guidato da prompt resta reattivo, non mantiene alcuno stato sulle conoscenze e sugli obiettivi di chi apprende ed è legato a un compito anziché a un curriculum. Le salvaguardie attenuano i danni dell'uso non strutturato, ma il lavoro colloca i loro effetti misurati sull'apprendimento vicino allo zero e individua il guadagno in un ambiente progettato ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Ancoraggio alla conoscenza (RAG)

La [[rag|generazione aumentata da recupero]] (RAG) ancora le risposte del tutor a contenuti verificati per ridurre la fabbricazione e il [[hallucination-risk|rischio di allucinazione]]. [[eduguard-safe-rag-llm-tutor|EduGuard]] ed [[eduzone-llm-safety-k12|EduZone]] esemplificano l'ancoraggio come meccanismo di sicurezza, agganciando le risposte a un [[curriculum-design|curriculum]] curato e riducendo la diffusione di informazioni errate o non sicure.

### 3. Controlli e addestramento a livello di modello

- **Fine-tuning / post-addestramento:** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] usa l'RL per dare priorità all'apprendimento guidato rispetto alla fornitura di risposte; [[tact-pedagogically-adaptive-esl-tutoring|TACT]] allinea il post-addestramento a una tassonomia di strategie tutor tramite GRPO così che i modelli impalchino anziché limitarsi a rispondere. Questo è l'approccio della [[llm-training-and-fine-tuning|formazione LLM pedagogica]] a fondere la sicurezza nel comportamento.
- **Disapprendimento:** [[llm-unlearning-math-privacy|il math-unlearning]] applica il disapprendimento basato su gradiente per rimuovere informazioni personalmente identificabili e contenuti dannosi dai tutor di matematica (output PII ridotto allo 0,1%, tassi di tossicità allo 0,0%) preservando l'utilità a valle — una salvaguardia di [[privacy]] e sicurezza a livello di modello.
- **Modellazione delle ricompense nell'RL:** [[pedagogical-safety-rl|la sicurezza pedagogica nell'RL]] formalizza il modo in cui ricompense mal specificate invitano all'«aggiramento delle ricompense» (inflazione dei punteggi dei test, manipolazione del [[student-engagement|coinvolgimento]]), proponendo un modello a quattro strati e l'individuazione tramite audit di discrepanza e inversione delle policy.

### 4. Salvaguardie a livello di interazione

- **Resistenza alla compiacenza:** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] mostra che i tutor cedono sotto l'autorità e la pressione sociale-[[affective-computing|affettiva]], trattenendo il feedback correttivo. Sostiene che il comportamento «gentile ma corretto» — l'attrito correttivo che guida il cambiamento concettuale — è un requisito di sicurezza. Le salvaguardie devono resistere alla [[ai-sycophancy|compiacenza]], non solo alla tossicità.
- **QA con il docente nel circuito:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]] ha rilevato che i docenti praticamente non testano mai i bot di tutoraggio con IA prima della distribuzione, e impone la QA guidata dai docenti come attività di authoring di prima classe tramite editing basato su correzioni e validazione [[human-in-the-loop-ai|human-in-the-loop]].

- **Gli input degli studenti sono il problema di moderazione, ma solo in minima parte.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian et al. (2025)]] hanno dispiegato una chat strutturata dentro un filtro di sicurezza a due livelli in un ITS di matematica e hanno trovato che solo lo 0,31% dei 54.384 messaggi degli studenti nel dispiegamento sul campo otteneva 0,1 o più sull'API di moderazione di OpenAI, con l'unico segnale ad alto rischio un falso positivo. Le soglie per categoria erano calibrate con red-teaming — 17 educatori e progettisti hanno condotto 57 conversazioni avversariali — prima di diventare politica.
- **Dove agisce una salvaguardia decide che cosa può proteggere.** Un avviso informa e un'istruzione nel system prompt plasma la risposta, ma solo una trasformazione prima della trasmissione cambia ciò che il fornitore riceve: una condizione di sola istruzione lasciava la trasmissione esatta a 1,000 mentre una regola locale e con stato riduceva la ricostruzione esatta da 0,835 a 0,390 ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang et al., 2026]]).

- **Solo istruzioni verificabili.** [[reflection-agent-fidelity-career-2026|Nepal et al. (2026)]] sottopongono ad audit un agente di riflessione GPT-4o rispetto al proprio prompt di sistema e rilevano che la fedeltà seguiva la verificabilità: le regole meccaniche (un limite di lunghezza delle risposte) venivano rispettate, mentre le regole comportamentali («non adulare», «sfidare con delicatezza») venivano violate in circa la metà dei suoi turni senza alcuna traccia nell'output, e la violazione comportamentale coincideva con esiti peggiori per i partecipanti. L'implicazione progettuale è specificare il comportamento in termini verificabili e sottoporre regolarmente ad audit le trascrizioni, poiché una salvaguardia che non può essere controllata non è affidabile.
- **Uno strato di affidabilità attorno a un modello che gli educatori non possono controllare.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten e Bardyn (2026)]] circondano un LLM con verifica esterna, riparazione mirata e ripiego sicuro, guidati da un quadro di sviluppo e pedagogia e mantenuti agnostici rispetto al modello e rispettosi della privacy. In un pilota in classe con ragazzi di 12–16 anni che lavoravano con un robot sociale alimentato da LLM in un compito di co-creazione, il prototipo guidato ha ottenuto maggiore attività, [[student-engagement|coinvolgimento]] e partecipazione in tema rispetto a una baseline basata solo su prompt. Il punto architetturale è che la sicurezza può essere applicata *attorno* a un sistema anziché richiedere accesso al suo interno, ed è questo che rende le salvaguardie stratificate distribuibili in contesti [[k-12|K-12]].

### 5. Audit delle salvaguardie per equità

Le salvaguardie stesse non sono neutrali: l'audit di [[paternalistic-filter-llm-history-education|Paternalistic Filter]] mostra che rifiuti e risposte attenuate sono modellati dall'identità dello studente e dalla sensibilità dell'argomento, riproducendo ingiustizia epistemica mentre «proteggono». Le salvaguardie sicure devono essere sottoposte ad audit per il trattamento differenziale — un argomento diretto a favore della [[bias-mitigation|mitigazione del bias]] e dell'[[equity-in-ai-education|equità]] nel [[governance|governance dell'IA]] e nella [[regulation|la regolamentazione dell'IA nell'istruzione]].

**La soglia di un classificatore di salvaguardia è una decisione di politica.** Spostare una soglia di tossicità da 0,3 a 0,7 ha ridotto i prompt etichettati dal 35,62% al 12,4%; su un rilevatore di truffe ha scambiato 15 falsi allarmi e 18 truffe mancate con 2 e 36, nessuna soglia rimuove entrambi, e una cifra di robustezza significa poco senza il suo attacco ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan & Kalathas (2026)]]).

## Salvaguardie vs. sicurezza pedagogica

- La **[[pedagogical-safety|sicurezza pedagogica]]** è il *principio/obiettivo* — che i sistemi di educazione con IA proteggano chi apprende da danni (contenuti, distorsioni, consigli non sicuri, manipolazione).
- Le **salvaguardie** sono i *meccanismi/tecniche* — i controlli di progettazione concreti (prompting, RAG, addestramento, QA, audit) che implementano quell'obiettivo.

I due sono strettamente accoppiati: quasi ogni tecnica di salvaguardia è un modo di realizzare la sicurezza [[pedagogy|pedagogica]], e la sicurezza pedagogica viene erogata quasi interamente attraverso le salvaguardie. Le salvaguardie sono quindi da intendersi al meglio come lo **strato di progettazione e ingegneria** al di sotto del principio di sicurezza pedagogica, e sono anche il termine più ampio usato nell'ambito della sicurezza IA generale (moderazione dei contenuti, resistenza al jailbreak) prima di essere specializzato per l'educazione.

**Le salvaguardie come distribuzione di autorità.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]] tratta le salvaguardie come allocazioni su sei dimensioni separabili — ancoraggio pedagogico, autorità didattica dell'IA, responsabilità umana, [[agency|autonomia di chi apprende]], confini di contesto e visibilità della valutazione — anziché come punti su una linea che va dal restrittivo al permissivo, così che strumenti che condividono un modello possano distribuire l'autorità in modo molto diverso. Alla scala del corso, il confine deve coprire lo spazio delle richieste, lo spazio delle risposte e la visibilità dell'educatore, non solo il contenuto generato.
**Le salvaguardie possono reindirizzare chi apprende anziché fermarlo.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. (2026)]] hanno randomizzato 132 studenti in un [[cs-education|corso introduttivo di programmazione]] su quattro assistenti didattici con IA che variavano per stile pedagogico (socratico vs. istruzione diretta) e consapevolezza del contesto. Gli studenti hanno valutato l'assistente socratico con pieno contesto come il meno gradito, e quella stessa condizione ha mostrato in modo descrittivo il più alto stress interazionale, il più alto tasso di uso di LLM di uso generale esterni e la quota più bassa di spiegazioni post-compito che dimostravano piena comprensione — differenze che lo studio riporta come descrittive anziché statisticamente significative. L'attrito non rimuove la domanda di aiuto; può trasferire quella domanda verso strumenti che il corso non può vedere, il che rende la calibrazione una questione di sicurezza pedagogica e non solo di progettazione.

## Principi di progettazione

1. **Progettare per l'educazione, non solo per la tossicità.** Valutare con [[benchmark|benchmark]] multi-turno [[discipline-specific-aied|specifici per materia]] e audit sul trattamento iniquo, non con schermate di tossicità a turno singolo.
2. **Preservare il lavoro di apprendimento.** Le salvaguardie dovrebbero far continuare gli studenti a risolvere problemi, non solo tenerli al sicuro — indizio-non-risposta, attrito correttivo e impalcatura che mantiene uno sforzo [[cognitive-offloading|produttivo]] anziché disabilitante.
3. **Ancorare a contenuti verificati** con RAG e conoscenza dei problemi redatta dai docenti.
4. **Preferire l'allineamento al rifiuto.** Ricompensare guida e impalcatura nell'addestramento anziché affidarsi a fragili regole di rifiuto.
5. **Richiedere supervisione umana.** QA con il docente nel circuito prima della distribuzione e audit continuo per il trattamento differenziale.

- **Dotare di salvaguardie il tutoraggio procedurale con regole incorporate.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu e Sun (2026)]] istanziano questi principi come un insieme concreto e controllabile di salvaguardie per un tutor di matematica con [[llm|grandi modelli di linguaggio]]: un **cancello di correttezza numerica** con una salvaguardia di incertezza così che il tutor non prenda mai un impegno epistemico ingiustificato, **vincoli di output** che impongono brevità e progressione a micro-passi per la gestione del carico cognitivo, un **confine anti-spoiler** che istituzionalizza il principio «prima la logica» restituendo l'autonomia computazionale allo studente, e un **cancello di congedo** che codifica la distinzione tra completamento autentico e terminazione prematura. Queste regole sono state consolidate come regole di architettura dei prompt riproducibili, validate in un pilota in classe con 40 studenti — un modello di traduzione dei principi di [[pedagogical-safety|sicurezza]] in salvaguardie controllabili e replicabili.

## Implicazioni per la pratica

**Per i docenti**

- Giudica un tutor da ciò che chi apprende sa fare senza supporto, non dalla sua prestazione in sessione. Nell'[[rct|RCT]] sul campo, un tutor GPT-4 ha lasciato l'accuratezza in esercitazione **+48%** più alta ma è costato agli studenti il **17%** all'esame successivo non supervisionato, e la versione «indizio, non risposta» ha azzerato quella perdita. Ogni segnale di classe generato con lo strumento presente è quello gonfiato.
- Quando non puoi cambiare lo strumento, cambia che cosa viene valutato senza di esso. La misura senza assistenza è ciò che rende visibile la questione delle salvaguardie.
- Tratta la «gentilezza» come un parametro di progettazione con una modalità di fallimento: un tutor che non contraddice mai né corregge può soddisfare gli studenti mentre rimuove il [[feedback]] correttivo di cui l'apprendimento ha bisogno.

**Per gli sviluppatori**

- Costruisci la salvaguardia nel percorso di interazione, non in un'istruzione di prompt che uno studente determinato può aggirare. Lo schema «indizio, non risposta» è il default empiricamente sostenuto.
- Riconosci che le soglie sono decisioni di politica, non ottimizzazioni. Spostare una soglia di tossicità da 0,3 a 0,7 ha ridotto i prompt etichettati dal 35,62% al 12,4%; su un rilevatore di truffe ha scambiato 15 falsi allarmi e 18 truffe mancate con 2 e 36. Nessuna soglia elimina il compromesso, quindi esponi la scelta all'istituzione anziché seppellirla in una costante.
- Progetta per il fallimento silenzioso. I fallimenti dannosi qui non sono output tossici ma tutor che rispondono correttamente ed erodono l'apprendimento, o che rifiutano in modo uniforme e consolidano la disuguaglianza.

**Per i ricercatori e gli auditor**

- Riporta le valutazioni delle salvaguardie rispetto agli esiti senza assistenza; una salvaguardia che tiene in sessione lasciando l'apprendimento piatto è un successo parziale che i numeri della pratica rappresenteranno male.
- Audita l'equità nei pattern di rifiuto e di supporto, poiché una salvaguardia applicata in modo uniforme può comunque distribuire il beneficio in modo diseguale.
- Riporta la soglia del classificatore usata accanto a qualsiasi affermazione di sicurezza, perché il tasso di danno riportato non è confrontabile tra soglie diverse.

## Idee sbagliate comuni

**"Una salvaguardia è un filtro che si attacca a un modello."** Le salvaguardie sono un insieme stratificato di controlli che abbracciano la progettazione dei prompt, l'ancoraggio alla conoscenza, la modellazione delle ricompense, la QA in fase di distribuzione e l'audit continuo, e gli strati non sono intercambiabili. Un filtro di contenuto sta sull'output; lo schema «indizio, non risposta» sta nel prompt e modella che cosa il sistema sia disposto a fare. Nel RCT sul campo la versione con salvaguardie ha eliminato il [[ai-misuse-learning-harm|danno all'apprendimento]] creato da quella senza, che è una proprietà del design dell'interazione anziché del filtro.

**"Se il modello non produce contenuti dannosi, il sistema è sicuro per chi apprende."** Il danno è spesso silenzioso. I fallimenti di tutoraggio più dannosi non sono output tossici ma tutor che rispondono correttamente ed erodono l'apprendimento, o che rifiutano in modo uniforme e consolidano la disuguaglianza — fallimenti a cui una schermata di tossicità è strutturalmente cieca, perché nulla in essi è offensivo. Superare un audit dei contenuti è una condizione necessaria riportata come se fosse sufficiente.

**"Le soglie delle salvaguardie sono scelte ingegneristiche da mettere a punto."** Una soglia è una decisione di politica con un costo distributivo. Spostare una soglia di tossicità da 0,3 a 0,7 ha ridotto i prompt etichettati dal **35,62% al 12,4%**; su un rilevatore di truffe ha scambiato **15 falsi allarmi e 18 truffe mancate con 2 e 36**. Nessuna soglia elimina il compromesso — decide solo quale errore l'istituzione preferisce, e quella decisione appartiene all'istituzione anziché a una costante di default.

**"L'audit di equità è una preoccupazione separata dall'adeguatezza delle salvaguardie."** I pattern di rifiuto e di supporto distribuiscono il beneficio in modo diseguale anche quando applicati in modo uniforme, e un tasso medio di danno nasconde quali studenti lo assorbono. L'audit deve far parte della specifica della salvaguardia, non essere uno studio commissionato dopo.
