---
title: Ricerca longitudinale
created: "2026-11-22T11:00:00-05:00"
updated: "2026-12-10T20:02:04-05:00"
type: concept
research_method: [literature review]
confidence: high
methods: [longitudinal-research, research-methods-aied, quantitative-research]
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-22"
    agent: hermes-agent
translation_of: concepts/longitudinal-research
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua."
connected_concepts: [research-methods-aied, quantitative-research, qualitative-research, mixed-methods-research, rct, design-based-research, learning-analytics, self-report-measures, limitations-in-aied-research, interpreting-and-applying-aied-research, developmental-psychology, self-regulated-learning, student-engagement]
connected_articles: [ai-feedback-literacy-agentic-engagement-panel-2026, zhang-tang-ai-music-classroom-engagement-longitudinal-2026, longitudinal-ai-usage-ethics-policy-teacher-education-2026, song-genai-learning-partner-srl-over-time-2026, melanou-genai-learning-dynamics-longitudinal-2026, ai-lms-middle-school-longitudinal, ribeiro-da-silva-junior-physioexercise-gpt-2026]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Ricerca longitudinale** — disegni che misurano ripetutamente le stesse unità nel tempo, così che il cambiamento *entro* una persona, una classe o un'istituzione possa essere separato dalle differenze *tra* di loro. Nell'[[ai-education|IA nell'educazione]], il lavoro longitudinale è ciò che trasforma le affermazioni su adozione, crescita delle competenze e coinvolgimento da fotografie in traiettorie: quattro semestri di indagini sulla formazione degli insegnanti mostranti in salita l'uso della [[generative-ai|GenAI]], un semestre di dati sull'autoregolazione mostranti in calo la conoscenza [[metacognition|metacognitiva]] sotto la pressione della valutazione, cinque ondate di dati sul coinvolgimento i cui pendi si muovono insieme. Il suo valore non è che misura di più, ma che può porre una domanda a cui una singola misurazione non può rispondere: che cosa sta cambiando, per chi e a quale ritmo.

## Domande da considerare

- Un'indagine cross-sectional trova che gli studenti che usano di più l'IA riportano una self-efficacia più alta. Che altro potrebbe spiegarlo, e quale disegno separerebbe le spiegazioni?
- "Longitudinale" è spesso usato per qualsiasi studio con due punti temporali. Cosa stabilisce una coppia pre/post, e cosa lascia aperto?
- Il modello panel di Xu separa un tratto stabile da una fluttuazione legata all'occasione. Perché conta per un'affermazione che la feedback literacy causa il coinvolgimento?
- Gli strumenti di IA cambiano durante uno studio: i modelli si aggiornano, compaiono funzioni, le licenze scadono. Cosa fa questo a un disegno che presuppone un trattamento costante?
- L'abbandono non è casuale. Come dovrebbe riportare uno studio un trimestre in cui un quinto del campione è uscito?
- Un semestre è lungo per un corso e breve per uno sviluppo. Quali affermazioni sull'IA richiedono anni e quali sono risposte di settimane?

## Introduzione

La ricerca longitudinale è una famiglia di disegni prima che un metodo: indagini ripetute della stessa cohort, studi panel, modelli di curva di crescita, confronti di cohort, experience sampling e analisi dei log che si accumulano su un periodo. Ciò che li unisce è l'unità di analisi (lo stesso apprendente, la stessa classe o la stessa istituzione osservati più di una volta) e il guadagno inferenziale che ne deriva.

Quel guadagno è spesso sopravvalutato. Una centinaia di articoli circa si descrivono come longitudinali, e vanno da analisi di tendenza di quattro semestri a un singolo confronto pre/post. L'etichetta è diventata un segnale di qualità, il che rende utile essere precisi su ciò che ogni disegno sostiene. Un'indagine ripetuta può mostrare che una distribuzione si è mossa. Un modello panel può mostrare che una persona si è mossa rispetto alla propria baseline. Un modello di crescita può mostrare che il ritmo del movimento differisce fra persone e che due processi si muovono insieme. Solo alcuni disegni con una misura dell'esito a entrambe le estremità possono cominciare ad affrontare se lo strumento ha causato il cambiamento.

Gli studi più forti stabiliscono meno di quanto le loro etichette suggeriscano, e le famiglie di disegno differiscono in ciò che ciascuna può sostenere.

## Cambiamento within-person contro differenza between-person

La distinzione che lavora di più è fra un tratto stabile e uno stato legato all'occasione. Xu (2026) ha misurato la [[feedback-literacy|feedback literacy]] sull'IA e il [[student-engagement|coinvolgimento agentico]] in 480 [[undergraduate-education|studenti universitari]] cinesi tre volte a intervalli di sei settimane, e ha usato un modello panel cross-lagged a intercept casuali per separare i due livelli. La correlazione del tratto stabile era r = 0,315 (p < 0,001); i percorsi cross-lagged within-person raccontavano una storia diversa su quale costrutto si fosse mosso per primo. Senza quella separazione, una correlazione cross-sectional tra i due sarebbe stata riportata come evidenza di una relazione, e sarebbe stata ambigua: persone generalmente più alfabetizzate in fatto di feedback possono anche essere generalmente più coinvolte, senza che l'una cambi l'altra.

Questo è il contributo centrale del disegno. La maggior parte delle domande in questa letteratura (il feedback dell'IA costruisce coinvolgimento, la dipendenza erode l'autoregolazione, l'uso predice benessere) sono domande sul cambiamento, e una singola misurazione non può rispondere a una domanda sul cambiamento per quanto grande sia il campione.

## Traiettorie e ciò che covaria con esse

La modellizzazione della crescita pone una domanda diversa: non se una persona differisce dal suo livello abituale, ma che forma prende il cambiamento e se due processi di cambiamento sono legati. Zhang e Tang hanno somministrato a 850 studenti universitari di musica in quattro università cinesi cinque ondate su un semestre, misurando il coinvolgimento d'aula, il flow e l'intelligenza emotiva musicale autopercepita nelle classi con assistenza dell'IA. Tutti e tre sono saliti lungo le cinque ondate, e i pendi si sono mossi insieme: il pendio del coinvolgimento correlava 0,39 con quello del flow e 0,22 con quello dell'intelligenza emotiva.

Il riscontro è correlazionale sui pendi, non causale sugli strumenti, e gli autori lo presentano così. Il suo valore è che localizza il cambiamento in un ritmo prima che in un livello, che è il tipo di affermazione su cui un progettista di curriculum può agire: se il coinvoglimento sale più in fretta lì dove il flow sale più in fretta, la domanda di progettazione diventa cosa produca prima il flow.

## Adozione e trend di atteggiamento

Una terza famiglia segue una popolazione prima che un processo di crescita. Parker, Loper, Carter, Hayes e Karakas hanno analizzato quattro semestri di dati di indagine da più di 300 studenti di un programma di [[teacher-education|formazione degli insegnanti]] del Midwest statunitense, tracciando uso della GenAI e percezioni etiche dopo il lancio di ChatGPT. L'uso è cresciuto sostanzialmente: preparazione delle valutazioni dal 57% all'83%, studio dal 44% al 76%, mentre le posizioni etiche sono diventate più incerte piuttosto che risolvendosi, e le percezioni differivano per sottogruppo.

Questo è un disegno cross-sectional ripetuto: lo stesso programma, non necessariamente i stessi studenti. Stabilisce una tendenza in una popolazione, che è esattamente ciò di cui ha bisogno una domanda di politica, e non può stabilire un cambiamento individuale. La distinzione conta quando la tendenza viene letta come sviluppo: un aumento dell'uso riportato fra semestri può riflettere nuove cohort entranti con norme diverse quanto gli stessi studenti che cambiano.

## Stato, tratto e la forma di un semestre

Lo studio di Song e colleghi su un semestre con 75 studenti universitari del primo anno mostra perché la domanda within-person vale la pena esser posta su costrutti di solito trattati come attitudini. I baseline individuali degli studenti per l'[[self-regulated-learning|apprendimento autoregolato]] erano stabili, ma la loro conoscenza metacognitiva e il loro [[well-being|benessere]] declinavano sistematicamente nel corso del semestre, seguendo le richieste del curriculum come le scadenze dei compiti principali. Una prova di concetto ha mostrato che un [[llm|LLM]] poteva ricevere il contesto per studente per sostenere la regolazione nel momento in cui serviva.

La lettura pratica è che un tratto misurato una volta avrebbe nascosto il declino. La lettura metodologica è che "stabile" e "immutato" sono affermazioni diverse, e solo la misurazione ripetuta le distingue.

## Le famiglie di disegni e quanto ciascuna costa

- **Indagine ripetuta di una cohort.** Stessi studenti, diverse ondate. Stabilisce il cambiamento individuale; vulnerabile ad abbandono ed effetti di test.
- **Sezione trasversale ripetuta (tendenza).** Stessa popolazione, nuovo campione a ogni ondata. Stabilisce il cambiamento della popolazione; non può seguire gli individui.
- **Modello panel con effetti ritardati.** Ondate distanziate per modellare l'ordine, con tratto e stato separati. Stabilisce la precedenza temporale; richiede spaziatura e dimensione campionaria adeguate.
- **Modello di curva di crescita.** Tre o più ondate che modellano intercept e pendio. Stabilisce forma e ritmo del cambiamento, e covarianza fra processi.
- **Quasi-esperimento longitudinale.** Condizioni confrontate su misure ripetute, come nello studio di nove settimane di Melanou e colleghi su 87 studenti in tre condizioni di IA, dove la conoscenza è salita in tutti i gruppi (F(1, 50) = 29,8) e il rendimento precedente moderava il beneficio. Stabilisce se una condizione cambia una traiettoria; resta senza assegnazione casuale.
- **Experience sampling e pannelli di log.** Misure in situ frequenti o dati di traccia. Stabiliscono dinamiche a grana fine; deboli sui costrutti che richiedono riflessione.
- **Pannello di interviste ripetute, stratificato per cambiamento misurato.** Tre interviste semi-strutturate con gli stessi 74 [[k-12|insegnanti K-12]] nell'arco di due anni, con il 93% di ritenzione, e la qualità dell'integrazione classificata a ogni tornata, hanno indirizzato le 104 interviste di docenti il cui livello di pratica era cambiato all'analisi dei bisogni soddisfatti e le 44 di docenti il cui livello non era cambiato a quella dei bisogni frustrati. Il discorso sui bisogni è indicizzato a un cambiamento nella pratica misurata anziché trattato come atteggiamento stabile, sebbene il confronto sia tra due insiemi di interviste, non un test di ciò che ha causato cosa. L'autodichiarazione classifica il campione anziché fungere da esito, ed è questo che rende fattibile a questa scala un pannello biennale a livello di scuola ([[chiu-k12-sdt-longitudinal-2026|Chiu, 2026]]).
- La spaziatura deve essere simmetrica oltre che adeguata. Uno studio a tre ondate su 54 studenti del Foundation Year ha valutato l'argomentazione orale alla settimana 1, alla settimana 4 e alla fine di un intervento di quindici settimane, quindi la prima finestra dura tre settimane e la seconda la maggior parte del semestre. Un dominio che si muove solo tra la valutazione intermedia e quella finale — la qualità della confutazione lo ha fatto, da 2,25 a 2,58 — non può essere attribuito alla finestra più lunga che copre; il disegno non può separare un'abilità che emerge tardi da una misurazione presa tardi. Un punto medio nominale nel primo quarto di un semestre costruisce quell'ambiguità ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

## Minacce che mordono negli studi sull'IA

Quattro problemi ricorrono, e gli ultimi due sono specifici di questo campo.

**L'abbandono.** Gli studenti che si distaccano escono dallo studio, quindi le ondate successive sovrarappresentano i coinvolti. Una traiettoria stimata sui sopravvissuti può pendere verso l'alto mentre la cohort nel suo insieme no.

**Effetti di test e di strumentazione.** L'esposizione ripetuta allo stesso strumento cambia le risposte, in particolare per misure autovalutate di atteggiamenti e uso.

**Deriva dello strumento.** Uno strumento di IA non è un trattamento fisso. I modelli si aggiornano, le interfacce cambiano, le licenze istituzionali vengono revocate a metà del periodo. Uno studio che copre un semestre misura un oggetto in movimento, e pochi lavori riportano i cambiamenti di versione.

**Prestazione assistita scambiata per apprendimento.** Un guadagno misurato con lo strumento disponibile può mostrare ciò che l'apprendente può fare con sostegno, non ciò che ha interiorizzato. La distinzione è la stessa che separa lo [[scaffolding|scaffolding]] dallo sviluppo, e i disegni longitudinali non la risolvono a meno che le ondate successive non includano una misura senza assistenza.

## Implicazioni per la pratica

I docenti possono smettere di leggere una singola indagine di fine periodo come evidenza che un cambiamento ha funzionato. Una distribuzione che si è mossa fra due periodi può riflettere una nuova cohort, un nuovo regime di valutazione o uno strumento che ha perso novità. Un confronto degli stessi studenti con i propri punteggi precedenti risponde a una domanda più stretta e più utile.

I direttori di programma possono pianificare la valutazione a ondate. Tre o più misurazioni attraverso un programma permettono a un dipartimento di stimare un pendio piuttosto che confrontare due punti, e riportare l'abbandono a ogni ondata evita che una media in salita nasconda gli studenti che sono usciti.

Chi sviluppa i docenti può valutare la formazione continua allo stesso modo, con misure ripetute e almeno un compito completato senza lo strumento. Una serie di workshop che alza fiducia e uso lasciando piatta la prestazione senza assistenza ha mostrato qualcosa sugli atteggiamenti, e la distinzione vale la pena essere riportata a chi finanzia la serie successiva.

Gli amministratori possono registrare che cosa è cambiato durante uno studio o un pilota: versioni dei modelli, cambi di licenza, aggiornamenti di interfaccia. Un semestre è abbastanza lungo perché lo strumento diventi un trattamento diverso, e la documentazione costa poco rispetto a spiegare un salto non spiegato.

I ricercatori possono tenere separati due affermazioni nel proprio scrivere. L'ordine temporale sostiene la precedenza, non la causalità, e una coppia pre/post è un disegno a misure ripetute prima che una traiettoria.

## Cosa non possono fare i disegni longitudinali

Non stabiliscono la causalità da soli. L'ordine temporale è necessario ma non sufficiente: una variabile non misurata che cambia sullo stesso calendario (un nuovo regime di valutazione, una riforma del curriculum, un effetto di cohort) può produrre lo stesso schema. Sono costosi in tempo dei partecipanti, il che fissa un tetto alle dimensioni campionarie e spinge spesso verso l'autovalutazione. E un trimestre è breve: le domande evolutive, nel senso in cui la [[developmental-psychology|psicologia dello sviluppo]] usa il termine, richiedono anni, e quasi nulla in questa letteratura li copre.

## Come appare nella ricerca

Gli esempi più forti si concentrano nell'istruzione superiore, dove un semestre fornisce una cornice naturale: il pannello a tre ondate di Xu, il modello di crescita a cinque ondate di Zhang e Tang, il semestre di dati sull'autoregolazione di Song, il quasi-esperimento di nove settimane di Melanou. La formazione degli insegnanti contribuisce lo studio di tendenza. Il lavoro longitudinale a livello scolastico è più sottile, e il lavoro sui LMS della scuola media che porta "longitudinal" nello slug è una proposta di disegno prima che uno studio longitudinale — un promemoria che l'etichetta in un titolo non è il disegno.

## Relazione con altri metodi

I disegni longitudinali si collocano dentro la [[quantitative-research|ricerca quantitativa]] e ne condividono i problemi di misurazione. Sono spesso accoppiati ai [[mixed-methods-research|metodi misti]] quando la domanda è perché una traiettoria si sia piegata. Differiscono dagli [[rct|esperimenti randomizzati]] in quanto osservano variazione naturalmente occorrente nel tempo piuttosto che assegnarla, e dalla [[design-based-research|ricerca basata sul progetto]] in quanto non iterano su un intervento. La DBR spiega come far funzionare qualcosa in un contesto, mentre il lavoro longitudinale spiega che cosa è cambiato e quando. Gli [[learning-analytics|learning analytics]] forniscono i dati di traccia che rendono possibile un'analisi longitudinale a grana fine senza indagini ripetute.

## Idee sbagliate comuni

- **"Due punti temporali rendono uno studio longitudinale."** Una coppia pre/post è un disegno a misure ripetute; non può stimare una traiettoria, e di solito non può separare il cambiamento dagli effetti di test.
- **"Longitudinale significa causale."** L'ordine nel tempo è necessario ma non sufficiente; effetti di cohort, riforme concorrenti e aggiornamenti dello strumento producono tutti cambiamento senza che il trattamento lo causi.
- **"Un campione grande sistema una finestra corta."** La dimensione campionaria riguarda la precisione, non il tempo necessario a un processo evolutivo o istituzionale per dispiegarsi.
- **"Stesso programma significa stesse persone."** Le sezioni trasversali ripetute seguono una popolazione, non gli individui; le due cose sostengono affermazioni diverse.
- **"I trend dell'autovalutazione sono trend di atteggiamento."** Uso riportato e posizione riportata si spostano con le norme e con lo strumento oltre che con il comportamento.
