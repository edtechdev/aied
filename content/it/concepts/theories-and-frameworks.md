---
title: Teorie e quadri di riferimento
created: "2026-10-14T21:55:00-04:00"
updated: "2026-12-12T19:36:26-05:00"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
translation_of: "concepts/theories-and-frameworks"
source_updated: "2026-12-11T16:40:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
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
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Teorie e quadri di riferimento** — l'inventario operativo delle strutture esplicative e organizzative che questa knowledge base utilizza effettivamente. Le teorie spiegano perché avviene l'apprendimento ([[learning-theories|teorie dell'apprendimento]], [[self-determination-theory|teoria dell'autodeterminazione]], [[sociocultural-learning|apprendimento socioculturale]], [[activity-theory-aied|teoria dell'attività]]); i quadri di riferimento organizzano le decisioni di progettazione, insegnamento e adozione ([[tpack|conoscenza tecnologica pedagogica dei contenuti]], [[samr-model|SAMR]], [[technology-acceptance-model|modelli di adozione della tecnologia]], [[icap-framework|ICAP]], [[universal-design-for-learning|universal design for learning]]); i modelli rendono testabili e calcolabili le ipotesi sull'apprendimento ([[item-response-theory|teoria della risposta all'item]], [[assessment-validity|validità della valutazione]], [[knowledge-tracing|tracciamento delle conoscenze]]). Usa questa pagina per trovare la lente su cui poggia uno studio, o per sceglierne una per il tuo lavoro.

## Domande da considerare

- Una teoria prevede cosa accade quando qualcosa cambia; un quadro di riferimento indica a cosa prestare attenzione. Quando uno studio riporta un guadagno sotto la bandiera di un quadro di riferimento ma non avanza alcuna previsione che avrebbe potuto fallire, che cosa si è realmente appreso?
- [[tpack|TPACK]], [[samr-model|SAMR]], [[universal-design-for-learning|UDL]], i [[technology-acceptance-model|modelli di adozione]] e [[icap-framework|ICAP]] precedono tutti [[llm|i grandi modelli linguistici]]. Quali parti reggono ancora quando lo strumento può scrivere, spiegare e adattarsi da solo, e come lo si può verificare?
- Diverse delle teorie catalogate di seguito sono state coniate per l'IA negli ultimi anni. Cosa servirebbe perché una di esse sia sbagliata, e qualcuno ha tentato di dimostrarlo?
- L'adozione è spesso riportata come un movimento attraverso stadi. Se un collega riferisce che il suo corso è passato "dalla sostituzione alla ridefinizione" quest'anno, quali prove indipendenti chiederesti prima di crederci?
- Gran parte di questo campo applica teoria presa a prestito piuttosto che verificarla. Scegli un risultato su cui ti basi: potrebbe essere riformulato come un test di [[self-determination-theory|una teoria]], e quale misurazione richiederebbe?

## Introduzione

Ogni tutor di IA, sistema di feedback e dashboard incorpora ipotesi su come apprendono le persone, che i progettisti lo dichiarino o meno. Questa pagina raccoglie le teorie, i quadri di riferimento e i modelli da cui derivano tali ipotesi, ordinati approssimativamente in base a quanta parte dell'attuale letteratura di ricerca si appoggia a essi, e dice brevemente a cosa serve ciascuno. Le distinzioni tra le tre etichette sono reali ma minori, e sono riassunte verso la fine anziché trattate come il soggetto. Ciò che conta praticamente è quale lente sorregge un'affermazione, e se quella lente può sorreggerla.

## Teorie dell'apprendimento applicate dalla letteratura

Queste spiegano i meccanismi: nominano le parti che fanno il lavoro e prevedono cosa segue quando quelle parti cambiano. Nella letteratura sull'IA sono per lo più prese a prestito dalla psicologia e dalle [[learning-sciences|scienze dell'apprendimento]], e usate come cornici interpretative attorno a un nuovo strumento.

- **[[learning-theories|Teorie dell'apprendimento (ombrello)]]** — la famiglia nel suo insieme, inclusi i poli classici del [[behaviorism|comportamentismo]] e del [[constructivist|costruttivismo]] e la lacuna "costruttivismo a parole, comportamentismo nei fatti" che ricorre nelle implementazioni di IA. Anche il connettivismo e la teoria del carico cognitivo sono trattati qui.
- **[[constructivist|Costruttivismo]]** — l'apprendimento come costruzione attiva della conoscenza. Sostiene il lavoro [[project-based-learning|basato su progetti]], la [[intelligent-tutoring|tutoring di IA]] dialogica, e la critica secondo cui i sistemi di esercitazione e feedback violano la pedagogia che dichiarano.
- **[[sociocultural-learning|Teoria socioculturale]]** — l'apprendimento come mediato da strumenti e interazione sociale, ed è per questo che l'IA viene teorizzata come artefatto mediatore anziché come semplice ausilio.
- **[[mindset|Mentalità]] e [[belonging|appartenenza]]** — due convinzioni su di sé che spiegano la persistenza: se l'abilità è considerata sviluppabile e se lo studente conta come membro del gruppo di cui si offre la conoscenza. Nessuna delle due è una proprietà di uno strumento, quindi entrambe valgono qualunque tecnologia si usi.
- **[[activity-theory-aied|Teoria dell'attività]]** — assume l'intero sistema di attività, contraddizioni incluse, come unità di analisi. Comune negli studi sull'IA rivolti agli insegnanti, dove il risultato interessante è di solito la tensione tra strumenti, regole e comunità.
- **[[situated-learning|Apprendimento situato]]** e **[[embodied-learning|apprendimento incarnato]]** — l'apprendimento come legato al contesto e al corpo, il contrappeso al trattare l'IA come un mezzo puramente linguistico.
- **[[distributed-cognition|Cognizione distribuita]]** — il pensiero distribuito tra persone e artefatti, che inquadra l'assistenza dell'IA come una ridistribuzione del lavoro cognitivo anziché come una sua sostituzione.
- **[[community-of-inquiry|Community of inquiry]]** — le presenze sociale, cognitiva e didattica che fanno funzionare un'esperienza online; una teoria dell'esperienza e una cornice di progetto allo stesso tempo.
- **[[self-determination-theory|Teoria dell'autodeterminazione]]** — autonomia, competenza e relazionalità come precondizioni motivazionali. Spesso la spiegazione offerta quando l'uso dell'IA accresce il coinvolgimento senza accrescere l'apprendimento.
- **[[cognitive-psychology|Cognitivismo]]** — elaborazione dell'informazione, memoria di lavoro, e il divario tra la sensazione di apprendere e l'apprendimento effettivo.
- **Teoria della percezione sociale (calore e competenza)** — importata dalla cognizione sociale e dalla ricerca sui robot di servizio, inquadra come gli utenti giudicano la credibilità di un [[agentic-ai|agente di IA]]: la competenza percepita prediceva direttamente la credibilità del feedback di ChatGPT mentre il calore operava solo attraverso l'[[empathy|empatia]] simil-umana (SEM, 230 studenti; [[chatgpt-feedback-credibility-perceived-learning|Pérez-López et al. (2026)]]).
- **Una quarta categoria di affordance è stata proposta, non testata.** Codificando 24 studi rispetto a uno schema di affordance in tre parti, i revisori hanno trovato che coinvolgimento, sicurezza e autoefficacia non rientravano nelle categorie tecnologica, [[pedagogy|pedagogica]] o sociale, e hanno proposto affordance emotive fondate sul determinismo reciproco di Bandura ([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy (2026)]]).

## Modelli dello studente e del processo di apprendimento

- **[[self-regulated-learning|Apprendimento autoregolato]]** — pianificare, monitorare e valutare il proprio apprendimento. Il costrutto di punta per chiedersi se il supporto dell'IA raggiunga le fasi che contano o solo l'esecuzione.
- **[[metacognition|Metacognizione]]** — pensare al proprio pensiero, e il costrutto più spesso invocato quando si accusa l'IA di pensare al posto degli studenti.
- **[[motivation|Motivazione]]** — perché gli studenti si impegnano, e il costrutto che separa il coinvolgimento dall'apprendimento negli studi sull'IA.
- **[[self-efficacy|Autoefficacia]]** — la convinzione nella propria capacità, distinta dalla competenza, e un frequente mediatore tra uso dell'IA e risultati.
- **[[agency|Agentività]]** — chi dirige il lavoro: il costrutto dietro la tensione controllo-contro-autonomia del campo, e dietro il meccanismo di agentività delegata nella teoria più recente.
- **[[desirable-difficulties|Difficoltà desiderabili]]**, [[retrieval-spacing-interleaving|recupero, spaziatura e interleaving]] e **[[refutation-text|testo di confutazione]]** — risultati che rendono la frizione preziosa dal punto di vista pedagogico, applicati alle decisioni su quanto un'IA debba fare.
- **[[transfer-of-learning|Transfer dell'apprendimento]]** — se la capacità persista una volta ritirato il supporto, ciò che la teoria recente tratta come il criterio che separa l'apprendimento dall'assistenza anziché come un esito tra gli altri.

## Quadri di riferimento per insegnamento, integrazione e adozione

- **[[tpack|TPACK]]** — la conoscenza dell'insegnante che fonde tecnologia, pedagogia e contenuto; il quadro di riferimento predefinito per gli studi sull'IA rivolti agli insegnanti.
- **[[technology-acceptance-model|Modelli di adozione]]** — l'intenzione come funzione dell'utilità percepita e della facilità d'uso. Usati così ampiamente che la dipendenza del campo dall'intenzione anziché dal comportamento è una critica ricorrente. La [[theory-of-planned-behavior|teoria del comportamento pianificato]] è l'altra metà di quella famiglia: conserva l'aspettativa sociale che i modelli di adozione tralasciano e spiega i divari intenzione-comportamento che l'utilità percepita da sola non può spiegare.
- **[[bloom-taxonomy|Tassonomia di Bloom]]** — il vocabolario condiviso per la domanda cognitiva dei compiti, usato sia per codificare gli item sia per sequenziarli; nell'IA in educazione è diventata tanto un problema di misurazione quanto uno di progettazione.
- **[[icap-framework|ICAP]]** — classifica il coinvolgimento come passivo, attivo, costruttivo, interattivo; utile per chiedersi quale modalità un'[[student-ai-interaction|interazione con l'IA]] offra effettivamente.
- **[[samr-model|SAMR]]** — dalla sostituzione alla ridefinizione. Popolare come storia di maturità, debole come strumento di misurazione.
- **[[universal-design-for-learning|Universal design for learning]]**, [[inclusive-learning|apprendimento inclusivo]] e **[[accessibility|accessibilità]]** — cornici di progetto per chi viene servito, e le più spesso invocate nel lavoro su disabilità ed [[equity-in-ai-education|equità]].
- **[[learning-design|Progettazione dell'apprendimento]]**, [[curriculum-design|progettazione curricolare]] e **[[design-thinking|design thinking]]** — come sono strutturati compiti, sequenze e programmi prima che venga scelto qualsiasi strumento.
- **[[change-management|Gestione del cambiamento]]** — se un sistema viene effettivamente adottato, che è di solito una questione istituzionale anziché pedagogica.

- **Modello di conferma delle aspettative (ECM)** — la soddisfazione come conferma delle aspettative precedenti, con il prosieguo d'uso anziché l'adozione iniziale come esito. In un pilota di un semestre sui metodi della sociologia con 24 [[undergraduate-education|studenti universitari]], l'87% valutava Copilot buono o eccellente e il 91% lo raccomandava, ma solo il 57% intendeva continuare a usarlo ([[wells-genai-research-assistant-sociology-2026|Wells, 2026]]). Il divario è il punto del modello: un utente soddisfatto può comunque decidere di non tornare, quindi soddisfazione e prosieguo richiedono misure separate.

## Modelli di misurazione e computazionali

- **[[item-response-theory|Teoria della risposta all'item]]** — stima di item e abilità, e il modello che rende interpretabili i numeri di un test.
- **[[educational-measurement|Misurazione educativa]]** — il panorama degli strumenti, incluse le misure costruite specificamente per la [[ai-literacy|literacy in materia di IA]].
- **[[assessment-validity|Validità]]** — se uno strumento misuri il costrutto che dichiara, ciò che decide se un esito riportato sostiene l'affermazione teorica a esso collegata.
- **[[self-report-measures|Misure di autovalutazione]]** — la fonte di evidenza dominante e più fragile in questa letteratura; diversi costrutti sopra indicati sono noti per divergere nettamente tra autovalutazione e performance.
- **[[knowledge-tracing|Tracciamento delle conoscenze]]** e **[[student-modeling|modellazione dello studente]]** — stimare lo stato di uno studente nel tempo a partire dai dati di interazione.
- **[[cognitive-diagnosis|Diagnosi cognitiva]]** — attribuire la performance a specifiche componenti di abilità, la controparte modellistica dell'insegnamento diagnostico.
- **[[benchmark|Benchmark]]**, [[ai-ed-evaluation|valutazione dell'educazione all'IA]] e **[[psychometrically-aware-ai|consapevolezza psicometrica nella progettazione dell'IA]]** — come sistemi e interventi vengono punteggiati, confrontati e verificati.
- **[[design-based-research|Design-based research]]** — il metodo che genera teoria da interventi progettati anziché verificarla in anticipo.

## Teorie coniate per l'era dell'IA

Quattro proposte nella knowledge base costruiscono teoria anziché prenderla a prestito. Sono pagine di articoli anziché nodi concettuali, perché ciascuna è un singolo argomento:

- **[[generativism-learning-theory|Generativismo]]** — una nuova teoria dell'apprendimento che sostiene che i quattro classici mostrano limiti concettuali significativi con la proliferazione dell'[[generative-ai|IA generativa]].
- **[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|Co-agentività epistemica]]** — un modello di come studenti e sistemi di IA producono congiuntamente conoscenza e comprensione.
- **[[absent-cognitive-baseline-2026|La linea di base cognitiva assente]]** — teorizza perché gli studenti nativi digitali con l'IA sovrastimino il proprio apprendimento quando l'IA gonfia la performance.
- **[[yan-agentivism-learning-theory-ai-2026|Agentivismo]]** — una teoria di medio raggio che nomina quattro meccanismi (agentività delegata, monitoraggio e verifica epistemica, interiorizzazione ricostruttiva, e transfer con supporto ridotto) e enuncia sei proposizioni verificabili.

## Distinguere le tre etichette

Le parole sono usate liberamente nella letteratura, e la differenza merita un paragrafo più che un'intera pagina:

- **Una teoria spiega un meccanismo** e prevede cosa accade quando le sue parti cambiano. Può fallire, ed è per questo che gli studi che ne verificano una possono riportare dimensioni dell'effetto.
- **Un quadro di riferimento organizza o prescrive.** Nomina le componenti a cui prestare attenzione, di solito senza prevedere magnitudini, e non può essere falsificato.
- **Un modello è una rappresentazione formale**, per lo più di misurazione o dello stato dello studente. Può essere calibrato, confrontato e mostrato errato in un modo in cui un quadro di riferimento non può.
- **Le etichette si sovrappongono.** [[community-of-inquiry|Community of inquiry]] è insieme una teoria e una cornice di progetto; [[activity-theory-aied|la teoria dell'attività]] è esplicativa e analitica. Tratta l'etichetta come un indizio di ciò che una fonte afferma, non come una categoria di archiviazione.

## Livelli collegati

Due pagine vicine riguardano deliberatamente qualcos'altro. [[philosophy-of-ai-in-education|La filosofia dell'IA nell'educazione]] pone domande normative e concettuali — a cosa serve *l'educazione*, se una macchina può insegnare — e non prevede dimensioni dell'effetto; uno studio può essere filosoficamente ingenuo e teoricamente solido, o il contrario. [[theory-development-aied|Lo sviluppo della teoria]] è la meta-attività di costruire, prendere a prestito e rivedere teoria, inclusa la critica ricorrente che gran parte del lavoro in [[ai-education|AIED]] applica teoria esistente anziché verificarla. Questa pagina è l'inventario; lo sviluppo della teoria riguarda il produrre e rivedere l'inventario.
Gli [[learning-environments-as-systems|ambienti di apprendimento intesi come sistemi]] sono un terzo vicino. Non sono una teoria dell'apprendimento e non prevedono dimensioni dell'effetto, ma una posizione su l'unità di analisi: un ambiente di apprendimento è un sistema multi-livello le cui parti interagiscono, quindi il livello che uno studio misura è una decisione teorica, non una convenienza di campionamento.

## Scegliere una lente quando la domanda è pratica

- Gli **insegnanti** che partono da un problema possono procedere a ritroso: se gli studenti non si impegnano, [[icap-framework|ICAP]] e [[self-determination-theory|SDT]] nominano cause diverse e suggeriscono soluzioni diverse; se la domanda è se adottare uno strumento, [[technology-acceptance-model|i modelli di adozione]] e [[samr-model|SAMR]] pongono domande diverse su di esso.
- I **progettisti dell'apprendimento** traggono il massimo dalle cornici di progetto — [[universal-design-for-learning|UDL]], [[learning-design|progettazione dell'apprendimento]] e [[scaffolding]] — abbinate a una teoria che preveda cosa accade quando lo scaffolding viene rimosso.
- I **ricercatori** dovrebbero dichiarare quale nodo uno studio rivendica e se il progetto possa effettivamente verificarlo; i modelli di misurazione ([[item-response-theory|IRT]], [[assessment-validity|validità della valutazione]], [[self-report-measures|misure di autodichiarazione]]) decidono se un esito riportato sostiene quell'affermazione.
- Gli **amministratori** incontrano questi quadri di riferimento come domande di adozione e cambiamento, dove un modello a stadi è spesso usato come storia di maturità anziché come strumento.

## Cosa i quadri di riferimento non possono fare

I quadri di riferimento non sono evidenza. Sono di solito presi a prestito da contesti pre-LLM e adattati da chi li applica, possono funzionare da marchio, e i modelli a stadi invitano a un'adozione a caselle di spunta che riporta il movimento tra livelli anziché l'apprendimento. Le affermazioni che poggiano su un quadro di riferimento andrebbero lette insieme a [[limitations-in-aied-research|i limiti trasversali del campo]], alla [[assessment-validity|validità]] di qualunque strumento abbia misurato l'esito, e ai limiti noti delle [[self-report-measures|misure di autovalutazione]].

L'allineamento tra meccanismo e teoria può comunque essere decisivo: una sintesi tematica di 55 studi sull'[[game-based-learning|apprendimento basato sul gioco]] supportato dall'IA ha rilevato che l'efficacia dipendeva dal fatto che il meccanismo di IA attuasse la pedagogia che avrebbe dovuto servire, anziché dalla raffinatezza algoritmica ([[ai-game-based-learning-systematic-review-2026|Kaşarcı e Yurt (2026)]]).

Una revisione integrativa critica ordina il modo in cui i quadri educativi assorbono l'IA in cinque modalità: applicazione, specificazione contestuale, estensione di costrutto, riconfigurazione relazionale e sintesi specifica dell'IA [[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas e Kotsis]]. Il supporto si assottiglia man mano che l'affermazione cresce. Le prime due si fondano su dimostrazioni e ridefinizioni, l'estensione sullo sviluppo di scale e sul consenso degli esperti, e le ultime due solo sull'argomentazione.

## Idee sbagliate comuni

**"Applicare a uno strumento di IA una teoria presa a prestito significa usare la teoria."** Gran parte di questo campo applica teoria presa a prestito anziché verificarla, e la differenza sta nel fatto se il quadro di riferimento abbia formulato una previsione che avrebbe potuto fallire. Quando uno studio riporta un guadagno sotto la bandiera di un quadro ma non si impegna in alcuna previsione falsificabile, non si è appreso nulla su quel quadro — un esito compatibile con ogni teoria del catalogo non è evidenza per nessuna di esse.

**"Il valore di un quadro di riferimento è quanto bene descrive un sistema che hai già costruito."** Quella è etichettatura ex post. Una tassonomia che accoglie qualsiasi progetto non ha potere discriminante, ed è per questo che i quadri descrittivi vanno giudicati per ciò che escludono. La domanda valutativa non è "il mio sistema rientra in questo?", ma "quale tipo di sistema questo quadro direbbe sbagliato?".

**"Teorie dell'apprendimento, modelli dello studente e quadri di adozione sono lenti intercambiabili."** Rispondono a domande diverse — come avviene l'apprendimento, qual è lo stato dello studente, e perché una pratica si diffonde — e i loro tipi di evidenza differiscono di conseguenza. Scegliere lo strato sbagliato produce uno studio che misura la variabile giusta rispetto alla previsione sbagliata, il che si legge come un risultato nullo quando è un errore di categoria.

**"Più quadri di riferimento significa un campo più maturo."** I quadri coniati per l'era dell'IA si accumulano più in fretta di quanto vengano testati, e l'accumulo senza falsificazione è un sintomo anziché un progresso. La maturità si mostra quando previsioni concorrenti vengono risolte, non con la crescita del vocabolario.
