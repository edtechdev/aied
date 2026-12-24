---
title: Apprendimento basato sui progetti
created: "2026-10-14T22:35:00-04:00"
updated: "2026-12-10T19:30:30-05:00"
type: concept
pedagogy: [active-learning, collaborative-learning, project-based-learning]
technology: [educational-robotics]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/project-based-learning
source_updated: "2026-12-04T10:35:49-05:00"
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
    date: "2026-11-22"
    agent: hermes-agent
connected_concepts: [problem-based-learning, active-learning, experiential-learning, collaborative-learning, educational-robotics, game-based-learning, computational-thinking, higher-ed, pedagogy, arts-and-media-education]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, genai-counter-learner-groupthink-2025, bots-blocks-project-based-robotics-education-2026, game-based-gamified-robotics-education-review-2026, genai-literacy-training-teacher-education-dbr-2026, roboblockly-conversational-block-robotics-ct-2026, white-wu-robotics-ai-education-2026, educational-robotics-pathways-2026, tsingidou-ct-robotics-kindergarten-2026, creative-project-approach-ai-early-childhood-2025, spec-driven-development-ai-agents-sdpbl-2026, ai-ive-pbl-vocational-design-creativity-2026, alvarado-mendoza-project-learning-pathway-writing-autonomy-2026, li-genai-project-based-learning-ai-literacy-scoping-review-2027]
connected_faqs: [ai-help-hurt-collaborative-learning]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **L'apprendimento basato sui progetti (Project-Based Learning, PBL)** — una [[pedagogy|pedagogia]] attiva e centrata sullo studente, in cui gli studenti imparano impegnandosi in progetti reali di ampio respiro che richiedono indagine, risoluzione di problemi e applicazione delle conoscenze per produrre risultati tangibili. Il PBL enfatizza l'[[agency|autonomia]] dello studente, la collaborazione e i [[authentic-assessment|compiti autentici]], ed è ampiamente utilizzato con la tecnologia — compresa la [[educational-robotics|robotica educativa]] e l'IA — per offrire agli studenti progetti pratici e significativi. Si contrappone a un'istruzione puramente teorica o basata sulla lezione frontale.

## Domande da considerare

- Pensi all'ultima volta che ha davvero "imparato facendo" — costruendo, progettando o creando qualcosa di reale. Che cosa ha reso memorabile quell'esperienza rispetto a una lezione che ha seguito nella stessa settimana? In che modo quella differenza potrebbe trasferirsi al modo in cui gli studenti imparano l'IA o la robotica?
- Il PBL e l'apprendimento basato sui problemi vengono frequentemente confusi, eppure differiscono: uno è centrato sulla produzione di un progetto tangibile, l'altro sulla risoluzione di un problema mal strutturato. Prima di proseguire nella lettura, come distinguerebbe i due — e la sua risposta conta per il modo in cui un corso dovrebbe essere progettato?
- Uno studio sulla robotica ha affrontato un "divario teoria-pratica" con un progetto agile che abbracciava un intero semestre. Se pensa al suo ambito, dove tende ad aprirsi il divario tra ciò che viene insegnato agli studenti e ciò che sanno effettivamente fare — e di che cosa avrebbe bisogno un approccio basato sui progetti per colmarlo?
- Il PBL enfatizza l'autonomia dello studente, la collaborazione e i compiti autentici. Ma gli studenti differiscono nella loro prontezza a dirigere sé stessi. Che cosa potrebbe andare storto se si introducessero progetti di ampio respiro in una classe senza un supporto all'autodirezione, e chi ne risentirebbe di più?
- Il PBL è ampiamente abbinato, nella ricerca, alla gamification e alla robotica educativa. Dalla sua esperienza, il divertimento e il [[student-engagement|coinvolgimento]] sono sempre un proxy affidabile dell'apprendimento profondo, o un "gioco" ben punteggiato può mascherare una comprensione superficiale?
- Prima di proseguire, si chieda: quali evidenze concrete la convincerebbero che l'apprendimento basato sui progetti batta realmente l'istruzione frontale per uno specifico esito di apprendimento — e quanto è difficile raccogliere quelle evidenze in un corso reale?

## Introduzione

Il PBL è strettamente correlato alle pedagogie dell'[[active-learning|apprendimento attivo]], dell'[[experiential-learning|apprendimento esperienziale]], dell'[[collaborative-learning|apprendimento collaborativo]] e al [[constructivist|costruttivismo]]. È particolarmente prezioso per l'educazione all'IA e alla robotica, perché questi ambiti sono intrinsecamente applicati: gli studenti comprendono meglio i robot, gli algoritmi e i sistemi costruendoli e testandoli in contesti di progetto. Il PBL favorisce inoltre il [[computational-thinking|pensiero computazionale]], la risoluzione di problemi e l'[[self-regulated-learning|autodirezione]].

L'apprendimento basato sui progetti è strettamente correlato a — ma distinto da — l'[[problem-based-learning|apprendimento basato sui problemi]]: entrambi sono centrati sullo studente e guidati dal contesto, ma l'apprendimento basato sui problemi è incentrato su un *problema* mal strutturato la cui soluzione richiede indagine e costruzione di conoscenza, mentre l'apprendimento basato sui progetti è incentrato sulla produzione di un *progetto* o manufatto tangibile. I due vengono frequentemente confusi, e molti framework sull'IA nell'istruzione attingono a entrambi (si veda la pagina sull'[[problem-based-learning|apprendimento basato sui problemi]] per il trattamento dell'era dell'IA).

### Come appare il PBL nella ricerca della knowledge base

- **Progetti di robotica:** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]] presenta un approccio agile e articolato sull'intero semestre all'insegnamento della robotica in un programma di [[cs-education|informatica]] applicata, affrontando il divario teoria-pratica.
- **Il Project Approach nella prima infanzia con agenti di IA:** [[creative-project-approach-ai-early-childhood-2025|Yang, Li e Lee (2025)]] estendono la forma fondativa del PBL — il Project Approach (Katz & Chard), un'indagine collaborativa estesa su un tema del mondo reale — alla [[early-childhood-elementary-ai-education|prima infanzia]], proponendo un **Creative Project Approach** in cinque fasi che integra [[agentic-ai|agenti di IA]] e [[educational-robotics|robot]] (robot programmabili e robot sociali generativi) nei progetti, per favorire l'[[creativity|apprendimento creativo]] dei bambini più piccoli. Le cinque fasi — identificare i bisogni di apprendimento, facilitare l'interazione bambino-robot guidata dall'[[teacher-role|insegnante]], situare l'IA nei contesti, calibrare il bilanciamento tra automazione e creatività, e valutare gli esiti — mantengono l'insegnante nel ruolo di facilitatore che guida l'indagine, collocando il PBL come il veicolo naturale per un uso dell'IA adeguato allo sviluppo con gli studenti più giovani.
- **Abbinamento con la gamification:** [[game-based-gamified-robotics-education-review-2026|Una revisione sistematica]] ha rilevato che la [[game-based-learning|gamification]] nell'educazione robotica favorisce fortemente l'apprendimento basato sui progetti (p = 0,009).

L'unica [[meta-analysis-systematic-review|meta-analisi]] a tre livelli di questo abbinamento raggruppa 22 studi controllati (66 dimensioni dell'effetto, da gennaio 2023 ad aprile 2026) e stima un effetto ampio per il PBL/PjBL supportato dall'IA generativa, g = 0,819, IC al 95% [0,655, 0,983], anche se l'analisi di sensibilità PET-PEESE degli autori riduce la stima a g = 0,378, per cui la cifra principale dovrebbe essere letta come potenzialmente sovrastimata ([[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]). Il tipo di strumento moderava l'effetto in modo significativo (QM = 14,301, p < 0,001): un chatbot generico usato direttamente otteneva un valore aggregato più alto (g = 0,970) rispetto a sistemi personalizzati e integrati nelle piattaforme dei corsi, pazienti virtuali o agenti (g = 0,455), il che suggerisce che il modo in cui uno strumento è integrato conta più del modello scelto.
- **Alfabetizzazione sull'IA e co-progettazione:** il PBL è alla base di molti interventi di [[ai-literacy|alfabetizzazione sull'IA]] e di [[teacher-education|formazione degli insegnanti]], in cui gli studenti co-creano strumenti o risorse basati sull'IA.
- **Gli studenti come progettisti di agenti su larga scala:** [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] hanno chiesto a 345 [[undergraduate-education|studenti universitari]] di un corso di progettazione software con 700 iscritti di costruire ciascuno un [[conversational-ai|agente conversazionale]] in grado di spiegare tre pattern di progettazione a un compagno — la Parte A un tutorial guidato su Dialogflow CX, la Parte B un compito di progettazione aperto. L'apertura era il tema positivo principale (22,3%), mentre istruzioni poco chiare primeggiavano tra gli aspetti negativi (23,7%), e l'apprendimento percepito correlava con i punteggi dei quiz solo modestamente (r = 0,161–0,315). La lezione progettuale per il PBL: i manufatti creati dagli studenti possono portare i benefici di coinvolgimento delle classi capovolte (self-flipped) nei contesti degli strumenti di IA, ma le evidenze esplorative, senza gruppo di controllo, supportano le affermazioni sul coinvolgimento, non una superiorità causale.
- **PBL software supportato da agenti di IA:** [[spec-driven-development-ai-agents-sdpbl-2026|Tanaka et al. (2026)]] hanno integrato lo Spec-Driven Development con [[agentic-ai|agenti di IA]] in un corso universitario di PBL software basato sul team, strutturando i progetti in fasi di indagine, pianificazione, implementazione e revisione, abbinate a verifiche di comprensione gestite dal docente.
- **Studi immersivi in VR con un agente didattico integrato:** [[ai-ive-pbl-vocational-design-creativity-2026|Jin et al. (2026)]] specificano il modello **AI-IVE-PBL** per la formazione professionale in [[design-education|design]], abbinando il PBL a un ambiente virtuale immersivo abilitato dall'IA (visori [[virtual-and-augmented-reality|VR]] più un assistente didattico basato su [[llm|grandi modelli di linguaggio]]). I consueti vincoli del PBL per gli studenti della formazione professionale — attrezzature limitate, scenari difficili da replicare, [[scaffolding|scaffolding]] ritardato da parte del docente — vengono assorbiti dall'immersione più un agente in sessione, e il modello è presentato come un ciclo in cinque fasi (scoperta, visione, modellazione, comunicazione, rifinitura) con un attore e un manufatto denominati per ciascuna fase, guidato da un discorso sostenuto di sviluppo delle idee. In un quasi-esperimento di 12 settimane (n = 63) la condizione ha aumentato la capacità di design e la capacità creativa e ha elevato il [[student-engagement|coinvolgimento]] cognitivo e comportamentale, lasciando immutate la novità ideativa (pensiero innovativo) e il coinvolgimento affettivo — un promemoria del fatto che le parti specifiche del design e quelle ideative del valore di un progetto non si muovono insieme.

- **Perturbare il piano per verificare la comprensione.** In un corso di gestione dello sviluppo software di 96 ore, lo staff introduce un requisito non annunciato a ogni demo di sprint, sul ragionamento che una squadra incapace di assorbire un cambio di rotta negli sprint rimanenti non ha compreso l'architettura che il suo [[agentic-ai|agente]] ha costruito. Gli autori chiamano la richiesta di modifica uno dei loro strumenti più efficaci: generare un sistema funzionante è facile, rifattorizzarlo attorno a un cambio improvviso di portata no. La verifica è portata dal ritmo stesso dello sprint anziché aggiunta a manufatto finito, così una squadra la incontra sette volte prima della difesa finale ([[fontela-schenone-ai-tools-software-development-management-2026|Fontela e Schenone, 2026]]).

Il PBL si collega all'[[active-learning|apprendimento attivo]], all'[[experiential-learning|apprendimento esperienziale]], all'[[collaborative-learning|apprendimento collaborativo]], alla [[educational-robotics|robotica educativa]], all'[[game-based-learning|apprendimento basato sul gioco]], al [[computational-thinking|pensiero computazionale]] e alle pedagogie dell'[[higher-ed|istruzione superiore]] e del [[k-12|K-12]].

- **Il PBL supporta l'apprendimento della robotica potenziata dall'IA.** La [[educational-robotics-pathways-2026|ricerca Pathways]] mostra che i curricoli di robotica e IA basati sui progetti consentono agli studenti delle scuole superiori di imparare attraverso l'impegno in pratiche reali, nella progettazione e nell'espressione creativa ludica.

## Il PBL nei corsi di alfabetizzazione sull'IA

- **Misurare il PBL nei corsi di alfabetizzazione sull'IA.** Zhu e Kong (2026) hanno sviluppato e validato una scala di apprendimento basato sui progetti in ambito IA (AI-PBLS) fondata sulle esperienze di studenti di scuola secondaria e universitari di Hong Kong, e l'hanno usata per mostrare che il PBL percepito favorisce la soddisfazione nei corsi di alfabetizzazione sull'IA attraverso i meccanismi di mediazione dell'empowerment nella [[problem-solving|risoluzione di problemi]] con l'IA e della consapevolezza [[ethics|etica]] rispetto all'IA. La scala offre ai [[research-methods-aied|ricercatori]] uno strumento validato, e l'esito sulla mediazione rafforza il caso del PBL come veicolo che costruisce fiducia e ragionamento etico — non solo contenuti — nell'[[ai-education|istruzione sull'IA]].

### Il PBL con la narrazione digitale nell'era dell'IA

- L'apprendimento basato sui progetti abbinato alla [[storytelling-in-education|narrazione digitale]] offre una risposta pedagogica all'[[generative-ai|IA generativa]] nell'educazione all'arte e al design. Uno studio di caso integrato di 15 settimane con 426 studenti universitari ha implementato un framework PBL-DS in cui la narrazione digitale fungeva da metodologia primaria per tradurre il patrimonio culturale locale in narrazioni [[multimodal|multimodali]] dal forte impatto emotivo, coltivando le capacità creative che l'IA non possiede.

## Implicazioni per la pratica

**Per i docenti**

- Scrivere l'inquadramento del compito prima della scelta dello strumento. L'apertura era il tema positivo principale (22,3%) e le istruzioni poco chiare il negativo principale (23,7%), quindi l'ambiguità è dove il PBL con l'IA fallisce davvero.
- Valutare l'apprendimento separatamente dalla soddisfazione. L'apprendimento percepito correlava con i punteggi dei quiz solo a r = 0,161-0,315, quindi una coorte felice non è un esito misurato.
- Considerare il chatbot generico prima della piattaforma personalizzata. Un chatbot generico usato direttamente otteneva un valore aggregato più alto (g = 0,970) rispetto a sistemi personalizzati e integrati nelle piattaforme dei corsi, pazienti virtuali o agenti (g = 0,455).
- Trattare g = 0,819 come limite superiore. Una correzione PET-PEESE lo riduce, e 22 studi con 66 dimensioni dell'effetto sono una base stretta per un'affermazione di design.

**Per gli sviluppatori**

- Il risultato sulla moderazione è un avvertimento di prodotto: ingegnerizzare un chatbot dentro un ambiente su misura coincideva con un effetto aggregato *più piccolo*. Verificare che la personalizzazione aggiunga valore di apprendimento anziché comodità presunta.
- Se distribuite un modulo PBL, il livello di istruzione è la caratteristica che guadagna l'esito, non il modello.

## Idee sbagliate comuni

- **"L'effetto del PBL è ampio, quindi il PBL con l'IA è affidabilmente ampio."** L'unica meta-analisi a tre livelli di questo abbinamento raggruppa **22 studi controllati (66 dimensioni dell'effetto)** e stima un effetto ampio, **g = 0,819, IC al 95% [0,655, 0,983]** — ma una correzione PET-PEESE lo riduce, e la stima descrive gli studi raggruppati, non il design in generale.
- **"Personalizzare lo strumento migliora l'esito."** Il tipo di strumento moderava l'effetto in modo significativo (**QM = 14,301, p < 0,001**), e la direzione è controintuitiva: un **chatbot generico usato direttamente otteneva un valore aggregato più alto (g = 0,970)** rispetto a sistemi **personalizzati e integrati nelle piattaforme dei corsi, pazienti virtuali o agenti (g = 0,455)**. Lo strumento nudo superava quello ingegnerizzato, il che depone contro l'assunzione che i prodotti costruiti per lo scopo siano l'acquisto migliore.
- **"Gli studenti trovano l'apertura la parte difficile."** Nei dati sulla percezione degli studenti, **l'apertura era il tema positivo principale (22,3%)** mentre **le istruzioni poco chiare primeggiavano tra i negativi (23,7%)**. Gli studenti accoglievano la libertà e contestavano l'ambiguità — una distinzione che conta perché la soluzione è diversa: inquadramento del compito più chiaro, non meno lavoro aperto.
- **"Gli studenti a cui è piaciuto hanno imparato di più."** L'apprendimento percepito correlava con i punteggi dei quiz solo **modestamente (r = 0,161-0,315)**. Soddisfazione e apprendimento misurato sono qui debolmente legati, quindi una valutazione positiva del PBL non è di per sé prova che gli obiettivi di apprendimento siano stati raggiunti.

