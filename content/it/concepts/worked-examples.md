---
title: "Esempi svolti"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026, oatutor-open-source-adaptive-tutor-2023]
created: "2026-11-28T18:40:00-05:00"
updated: "2026-11-28T18:40:00-05:00"
translation_of: concepts/worked-examples
source_updated: "2026-11-28T16:10:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Esempi svolti** — problemi risolti in tutto o in parte che uno studente studia prima di affrontarne di simili senza aiuto. L'affermazione didattica è che i novizi spendono memoria di lavoro per tradurre l'enunciato di un problema in un percorso di soluzione, e un esempio mostra quel percorso così che lo sforzo vada a capirlo invece che a cercarlo. L'affermazione vale soprattutto per gli studenti senza le [[prior-knowledge|conoscenze pregresse]] pertinenti e soprattutto per le abilità più che per i fatti, ed è per questo che gli esempi svolti funzionano meglio come scaffolding programmato che come arredo predefinito dell'insegnamento.

## Domande da considerare

- Quando mostri una soluzione alla lavagna, che cosa dovrebbero fare gli studenti mentre la mostri? Se non sai nominare l'attività, che cosa stanno imparando?
- Gli esempi svolti aiutano i novizi e possono danneggiare gli studenti che hanno già le conoscenze pregresse. Come faresti a sapere in quale gruppo sta un dato studente prima di scegliere?
- Un esempio svolto rimuove la ricerca che rende faticosa la [[problem-solving|risoluzione dei problemi]]. Quando questa rimozione aiuta, e quando toglie l'apprendimento?
- Gli studenti spesso preferiscono l'esempio statico a una versione interattiva. Che cosa ti dice quella preferenza su che cosa ne stanno facendo?
- Se un [[intelligent-tutoring|tutor IA]] può generare un esempio su richiesta, che cosa gli impedisce di diventare la risposta predefinita a ogni difficoltà?

## Introduzione

Gli esempi svolti stanno al confine tra assistenza e istruzione. Nel resoconto classico, una soluzione viene divisa in passi e uno studente studia i passi, con l'obiettivo di indurre la regola che li collega. L'alternativa è la pratica non guidata, in cui lo studente cerca il metodo — produttiva per alcuni compiti e frustrante per altri.

La distinzione conta più nell'insegnamento supportato dall'IA di quanto contasse nei libri di testo, perché un tutor può produrre un esempio per qualsiasi problema in qualsiasi momento. Quella disponibilità trasforma uno scaffolding progettato in uno ambientale, e la differenza tra i due è dove si decidono gli esiti di apprendimento.

## Perché funzionano, e per chi

Il meccanismo riguarda l'attenzione. Quando uno studente non ha conoscenze pregresse pertinenti, un enunciato più una pagina bianca consumano l'attenzione nella scelta della procedura, e resta poco per capire la struttura. Un esempio fornisce la struttura, così la stessa attenzione può andare sul perché ogni passo segue.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Gli esperimenti di Yusuf con il supporto GenAI]] mostrano il confine chiaramente. Il supporto riduceva il carico estraneo e alzava la prestazione non supportata soprattutto per gli studenti con minore expertise, e una guida dettagliata li aiutava. Con studenti con maggiore expertise, la stessa guida alta alzava il carico estraneo e abbassava i punteggi, perché la guida era diventata materiale da elaborare più che struttura da prendere in prestito. È l'effetto di inversione dell'expertise, ed è il caveat singolo più importante per chiunque sia tentato di standardizzare gli esempi su una coorte.

[[naim-bypass-offload-scaffold-llm-learning-2026|Uno studio sui percorsi di bypass, scarico e scaffolding con gli LLM]] colloca la stessa moderazione nelle conoscenze pregresse: lo stesso supporto che fa da [[scaffolding|scaffolding]] a uno studente ne bypassa un altro. [[llm-adaptive-programming-error-explanations-2026|Il lavoro sulle spiegazioni adattive degli errori in programmazione]] rende esplicita la conseguenza di progettazione trattando l'inversione dell'expertise come una ragione per adattare la quantità di guida invece di scegliere un livello in anticipo.

## I caveat che decidono se un esempio aiuta

**Che cosa è la conoscenza decide il rapporto.** [[rachatasumrit-example-problem-ratio-2026|Un esperimento che manipolava il mix di esempi e problemi]] ha trovato che l'ottimo dipende dal contenuto: studiare esempi sosteneva l'apprendimento di abilità generalizzabili, mentre la pratica con test sosteneva l'apprendimento di fatti alla lettera, senza un rapporto esempi-problemi unico che andasse bene per entrambi. Un corso che si assesta su un solo programma ottimizza per un tipo di conoscenza e trascura l'altro.

**Il formato di erogazione compra [[usability-research|usabilità]], non apprendimento.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Un confronto tra un esempio svolto statico, un esempio svolto sceneggiato dall'IA e un esempio intelligente conversazionale]] ha trovato ogni condizione in miglioramento, senza differenze affidabili tra loro nell'apprendimento. A un follow-up di quattro settimane la condizione statica andava meglio di quella sceneggiata, e gli studenti a cui era stata data libera scelta usavano in stragrande maggioranza il materiale statico. La versione conversazionale otteneva punteggi più alti di usabilità. Un wrapper IA deve quindi giustificarsi sul coinvolgimento o sulla disponibilità, non sull'apprendimento.

**Gli esempi possono togliere spazio allo sforzo che produce comprensione.** Gli esempi svolti appartengono alla stessa famiglia delle [[desirable-difficulties|difficoltà desiderabili]], ma puntano nella direzione opposta: rimuovono deliberatamente una difficoltà. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Il lavoro sullo scaffolding percettivo in matematica]] mostra la tensione nella pratica, dove un supporto che rende leggibile un problema può anche renderlo troppo facile con cui pensare. La domanda non è se fare scaffolding ma quale elaborazione lo scaffolding lascia allo studente.

**La programmazione adattiva supera un regime fisso.** [[adaptive-scaffolding-cognitive-engagement-its|Uno studio di tutoraggio intelligente che confrontava politiche adattive]] ha trovato entrambe le politiche adattive migliori dell'istruzione non [[adaptive-learning|adattiva]], e la politica di [[reinforcement-learning|apprendimento per rinforzo]] sceglieva esempi guidati per la maggior parte delle sue assegnazioni pur superando una sequenza fissa. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] arriva alla stessa conclusione dal lato della [[help-seeking|ricerca di aiuto]]: un tempismo adattivo che scatta solo su domande vaghe evita di diventare il problema dell'inversione dell'expertise. [[oatutor-open-source-adaptive-tutor-2023|OATutor]] mostra lo stesso principio in un tutor [[open-source|open source]], dove la pratica guidata da esempi è sequenziata invece di essere offerta ovunque.

**Un esempio svolto non sostituisce il feedback sul tentativo dello studente.** La letteratura sugli esempi riguarda l'acquisizione iniziale. Una volta che uno studente produce lavoro, la domanda si sposta su che cosa dice il [[feedback|feedback]] sul suo tentativo, e un esempio di soluzione corretta risponde a una domanda diversa.

## Usare esempi con l'IA, senza troppo scaffolding

Il rischio pratico in un corso supportato dall'IA è che l'esempio diventi la prima risposta a qualsiasi difficoltà. [[ai-particle-physics-education-redesign-2026|Un ridisegno di un corso di fisica delle particelle]] ha inserito gli esempi in una sequenza di preparazione dei prerequisiti, esempi svolti, feedback e consolidamento, che è lo schema che le prove sostengono: esempi collocati prima della pratica, ritirati man mano che la competenza cresce.

Due regole di progettazione seguono dagli studi precedenti. Primo, lega l'esempio alla conoscenza che si sta imparando — esempi per le abilità, pratica e recupero per i fatti. Secondo, rendi il ritiro una regola visibile più che una valutazione discrezionale, così che uno studente che non ha più bisogno dell'esempio non continui a riceverlo.

La regola più difficile riguarda il tempismo. Uno studente che non ha ancora provato non sa che cosa cercare in un esempio, e uno che ha faticato in modo produttivo è pronto a vedere la struttura. Collocare l'esempio dopo un tentativo — anche uno fallito — preserva la [[productive-failure|fatica produttiva]] che l'esempio serve a informare.

L'accesso a un risolutore generativo è un problema di progettazione diverso dal presentare un esempio statico. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González e Dans Álvarez de Sotomayor (2026)]] propongono la *latenza cognitiva produttiva*: l'intervallo regolato in cui un'operazione formativamente preziosa deve ancora essere eseguita dallo studente prima che il sistema la risolva. Il paradosso che individuano è la stessa asimmetria che governa l'uso degli esempi: gli studenti con più conoscenza possono valutare meglio l'assistenza, quindi un accesso non regolato allarga il divario che dovrebbe chiudere. La loro regola è che l'intervallo è progettato invece di essere lasciato a un ritardo fisso.

## Indicazioni pratiche

- **Colloca gli esempi prima della pratica, non al posto della pratica.** Studia un caso svolto, poi affronta un caso simile senza aiuto, poi confronta. Nel confronto si consolida l'apprendimento.
- **Accoppia l'esempio alle conoscenze pregresse.** Gli studenti con il retroterra pertinente guadagnano meno e possono perdere terreno; lascia che provino prima e consultino l'esempio come riferimento.
- **Usa esempi per le procedure, pratica per i fatti.** Un unico rapporto esempi-problemi su tutto un corso sarà sbagliato per metà dei suoi contenuti.
- **Non aspettarti che un esempio erogato dall'IA insegni di più.** Può essere più usabile e più disponibile; le prove sull'apprendimento non mostrano che superi un esempio statico ben fatto.
- **Tieni la fatica prima della dimostrazione.** Un esempio offerto prima di qualsiasi tentativo rimuove la ricerca che rende significativa la spiegazione successiva.

## Idee sbagliate comuni

- **“Più esempi svolti significa più supporto.”** Oltre il punto in cui uno studente ha la struttura, un esempio aggiunge materiale da elaborare invece di struttura da prendere in prestito, e gli studenti con maggiore expertise fanno peggio con esso.
- **“Un esempio conversazionale deve insegnare più di uno stampato.”** Nel confronto si sono mossi usabilità e preferenza; l'apprendimento no, e gli studenti hanno scelto la versione statica quando è stata data loro la scelta.
- **“Esempi svolti e fatica produttiva sono opposti, quindi scegline uno.”** Sono sequenziati: la fatica rende leggibile l'esempio, e l'esempio rende produttiva la fatica successiva.
- **“Gli esempi sono un default sicuro perché non possono danneggiare nessuno.”** Possono, per gli studenti che hanno già la conoscenza, e possono sostituire silenziosamente la [[retrieval-spacing-interleaving|pratica di recupero]] di cui i fatti hanno bisogno.
