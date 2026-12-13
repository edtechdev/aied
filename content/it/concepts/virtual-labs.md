---
connected_resources: [edrys-lite, liascript]
title: "Laboratori virtuali e remoti"
created: "2026-12-12T19:42:33-05:00"
updated: "2026-12-12T19:42:33-05:00"
type: concept
pedagogy: [experiential-learning, active-learning]
technology: [simulation, virtual-and-augmented-reality, llm]
foundations: [learning-design]
audience: [instructors, curriculum designers]
level: [k 12, higher ed]
confidence: medium
translation_of: "concepts/virtual-labs"
source_updated: "2026-12-08T18:32:58-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
connected_concepts: [simulation, virtual-and-augmented-reality, experiential-learning, stem-education, science-education, chemistry-education, biology-education, physics-education, engineering-education, medical-education, nursing-education, assessment-validity, transfer-of-learning, student-modeling, simulating-students, accessibility, learning-design, generative-ai, llm]
connected_articles: [lizano-sanchez-remote-laboratories-scoping-review-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, benzion-ai-physics-simulations-virtual-lab, chatgpt-virtual-lab-teaching-assistant-biology-2026, ai-multifactorial-virology-lab-teaching-2026, caee-digital-twins-stem-education-systematic-review-2026, xu-simulation-adaptive-tutoring-digital-twins-2026]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Laboratori virtuali e remoti** — il lavoro di laboratorio svolto senza un banco nella stanza: un **laboratorio remoto** permette a uno studente di azionare apparecchiature reali attraverso un browser, mentre un **laboratorio virtuale** sostituisce le apparecchiature con un modello. Nell'[[ai-education|IA nell'educazione]] i due vengono di solito contati come un unico trattamento, «il laboratorio online», ed è così che una decisione curricolare va storta. Uno conserva la misurazione reale, la contaminazione e il fallimento; l'altro conserva la portata, la ripetibilità e i posti quasi gratuiti. L'[[generative-ai|IA generativa]] oggi compare su entrambi i lati di quella linea: come [[intelligent-tutoring|tutor]], come strato di authoring e come la cosa studiata.

## Domande da considerare

- Quando uno studente non può raggiungere un laboratorio fisico, che cosa va preservato perché l'esperienza sia ancora un esperimento: l'attrezzatura, la misurazione, l'incertezza, il fallimento?
- Un laboratorio remoto fa funzionare attrezzature reali che uno studente non tocca mai; un laboratorio virtuale fa funzionare un modello. Quale dei due insegna una competenza scientifica e quale insegna una procedura?
- Che cosa accade a un corso di laboratorio quando le apparecchiature sono simulate così bene che nulla può rompersi inaspettatamente?
- Se una scuola potesse permettersi un'unica apparecchiatura remota condivisa o trenta posti virtuali, che cosa dovrebbe comprare, e per quale fascia d'età?

## Introduzione

Il lavoro di laboratorio è dove l'educazione scientifica mantiene la propria pretesa di parlare del mondo e non di simboli. È anche la parte più costosa del curricolo, la più difficile da programmare e la prima vittima della distanza, della scarsità e delle norme di sicurezza. Tre assetti competono oggi per quello spazio: il banco fisico, il **laboratorio remoto** in cui uno studente aziona apparecchiature reali attraverso un browser e il **laboratorio virtuale** in cui le apparecchiature sono un modello. L'IA è entrata in tutti e tre, a volte come la cosa studiata e a volte come un tutor che le sta accanto.

La distinzione non è pedante. In un laboratorio remoto la misurazione è reale, il campione viene consumato e l'apparecchiatura può incepparsi; ciò che manca allo studente è la presenza fisica. In un laboratorio virtuale nulla può incepparsi, il che toglie insieme la frustrazione e la lezione. Leggere l'evidenza come se «laboratorio online» fosse un unico trattamento è il modo in cui una decisione curricolare va storta.

## Tre assetti, due varianti e dove si collocano i gemelli digitali

Il laboratorio fisico dà un contatto non mediato con il materiale, e il suo valore didattico è legato a quel contatto: calibrazione, contaminazione, una lettura che non si stabilizza. Il laboratorio remoto conserva le apparecchiature e toglie la stanza, ed è per questo che la stessa apparecchiatura può servire una scuola rurale, un secondo campus e uno studente che non può spostarsi. Il laboratorio virtuale non conserva nessuno dei due e in cambio diventa infinitamente ripetibile, ispezionabile ed economico.

Due varianti ulteriori sfumano la linea. La **virtualizzazione** esegue il software del laboratorio stesso su una macchina condivisa o cloud — un laboratorio desktop-as-a-service disponibile 24 ore su 24 — il che cambia il costo di hosting più che la pedagogia. La **realtà estesa e aumentata** sovrappone a uno dei due assetti un'interfaccia spaziale, così che uno studente possa girare attorno alle apparecchiature o manipolare un banco fantasma.

I **gemelli digitali** sono il caso più interessante e il termine più confuso della letteratura. In un contesto di laboratorio un gemello digitale è una controparte computazionale viva di un'apparecchiatura fisica, alimentata da sensori, che rispecchia la cosa reale e può essere interrogata accanto a essa. Una [[meta-analysis-systematic-review|rassegna sistematica]] sui gemelli digitali nell'istruzione superiore STEM ha trovato solo undici studi in cinque anni, dominati da architetture a tre e cinque strati e convergenti su hardware aperto ed economico ([[caee-digital-twins-stem-education-systematic-review-2026|CAEE, 2026]]). Una rassegna separata di 145 unità chiede se le prove che il gemello produce sull'apparecchiatura o sull'apprendente cambino mai ciò che un tutor IA fa dopo, e trova la maggior parte dei sistemi all'estremo basso di quell'accoppiamento ([[xu-simulation-adaptive-tutoring-digital-twins-2026|Xu et al., 2026]]). Quello è uno strumento per insegnare la relazione tra un sistema e il suo modello: manutenzione predittiva, rilevamento delle anomalie, lo scarto tra ciò che ci si aspettava e ciò che è accaduto. La stessa espressione è usata anche per una controparte di un **apprendente**: un modello derivato dai dati del sapere, del comportamento e della traiettoria di uno studente. Sono oggetti diversi che servono scopi diversi, e il secondo appartiene alla [[student-modeling|modellazione dello studente]] e alla [[simulating-students|simulazione degli studenti]], non alle apparecchiature. Mescolarli produce nonsensi in cui il gemello di un laboratorio viene verificato per fedeltà a una persona.

## Che cosa mostra davvero l'evidenza

Il quadro più ampio viene da una rassegna di scoping su 470 articoli pubblicati tra il 2021 e il 2026 ([[lizano-sanchez-remote-laboratories-scoping-review-2026|Lizano-Sánchez et al., 2026]]). Il suo risultato è strutturale più che un effetto di apprendimento: la ricerca si concentra sull'ingegneria universitaria, la fisica compare a volume intermedio, la chimica in una minoranza costante e la biologia quasi per nulla, e lo squilibrio si ripete in chi costruisce la tecnologia e in chi la studia dopo. Gran parte del lavoro ingegneristico, osservano gli autori, tratta l'apprendimento degli studenti come validazione secondaria del funzionamento di una piattaforma. Solo una minoranza misura il ragionamento scientifico, la competenza sperimentale o il [[critical-thinking|pensiero critico]], e ancora meno collocano il laboratorio dentro una sequenza didattica progettata.

Dove uno studio confronta direttamente le modalità, il risultato va detto con precisione. In un'unità di fisica capovolta di nona classe sulla legge di Ohm, 90 studenti in tre classi integre hanno usato un laboratorio virtuale assistito dall'IA, lo stesso laboratorio virtuale senza IA o un laboratorio fisico ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li e Ahmad, 2026]]). Il rendimento è risultato rispettivamente di 23,45, 20,51 e 16,57 su 30, e il carico cognitivo intrinseco è calato nello stesso ordine mentre il carico pertinente cresceva. Il laboratorio fisico era la condizione più debole — un risultato che dovrebbe fermare un comitato curricolare, e che si regge su tre classi in una sola scuola.

Il confronto che decide più spesso l'adozione non è virtuale contro fisico ma IA contro nessuna IA. Aggiungere un [[conversational-ai|agente conversazionale]] a un laboratorio virtuale ha alzato il rendimento e la [[motivation|motivazione intrinseca]] rispetto allo stesso laboratorio senza di esso ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li e Ahmad, 2026]]); un [[knowledge-graph|grafo di conoscenza]], un assistente di recupero fondato sul grafo, l'instradamento adattivo tra livelli di pratica e simulazione virtuale, insieme, hanno prodotto punteggi migliori di teoria e di operatività di laboratorio rispetto a un modulo di virologia invariato ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]). Costruire la simulazione stessa ormai costa poco: un LLM può generare una simulazione fisica interattiva per una specifica esigenza didattica nel tempo che prima richiedeva un'applet su misura ([[benzion-ai-physics-simulations-virtual-lab|Ben-Zion et al., 2025]]).

Un risultato inverte l'entusiasmo. Sperimentato come **assistente didattico virtuale** in un laboratorio di biologia per [[undergraduate-education|studenti universitari]], ChatGPT è stato giudicato meno accurato e meno efficace sul piano pedagogico degli assistenti didattici umani sulle domande generate dagli studenti su un esercizio di attività enzimatica ([[chatgpt-virtual-lab-teaching-assistant-biology-2026|Doğru e Faulconer, 2026]]). Un tutor accanto al banco non è automaticamente un miglioramento rispetto a una persona accanto al banco.

Una realizzazione aperta rende concreto quell'assetto. [[edrys-lite|edrys-Lite]] è un laboratorio remoto basato sul browser: il docente scrive una classe in un `lab.yml` che nomina stanze e stazioni, gli studenti si uniscono tramite link e chi tiene una stazione condivide apparecchiature reali con la stanza tramite una connessione peer-to-peer. Le apparecchiature restano reali, ed è ciò che la separa dalla letteratura sulla simulazione sopra.

Il suo strato di IA, aggiunto alla fine del 2026, divide due compiti che la discussione di solito confonde. Un agente docente gira nel server di sviluppo locale, modifica il file della classe e i moduli e legge la classe dal vivo, così un controllo collegato a nulla appare come un messaggio che non è mai arrivato anziché come una congettura. Un agente tutor siede dentro la sessione, dà suggerimenti anziché risposte, segue una scheda di lavoro che gli studenti non vedono e risponde a ogni domanda in un processo isolato senza strumenti. Nessuno dei due è uno studio: questo è il profilo di un progetto, e la divisione è la parte che vale la pena copiare.

Ciò che manca è un corpo di evidenza sul **trasferimento**. Quasi nulla misura se la competenza acquisita su un'apparecchiatura remota o su una simulazione sopravviva al contatto successivo con le apparecchiature fisiche, che è una domanda per il [[transfer-of-learning|trasferimento dell'apprendimento]] e per la [[assessment-validity|validità della valutazione]] più che per il confronto tra piattaforme.

## Le discipline che possiedono la questione

Il lavoro di laboratorio è concentrato nelle materie che lo richiedono, e la mappa concettuale dovrebbe seguire le apparecchiature più che la tecnologia. L'[[stem-education|educazione STEM]] è l'ombrello; [[chemistry-education|chimica]], [[biology-education|biologia]] e [[physics-education|fisica]] sono dove vivono la titolazione, la micropipetta e il circuito. L'[[engineering-education|ingegneria]] fornisce la maggior parte della ricerca infrastrutturale — elettronica, robotica, controllo, manifattura e sistemi energetici — ed è dove la letteratura sui gemelli digitali è più densa. Nelle professioni, l'[[medical-education|educazione medica]] e l'[[nursing-education|formazione infermieristica]] conducono la propria versione della domanda attraverso pazienti simulati e competenze cliniche, dove un errore costa caro e una ripetizione è normale.

L'asimmetria disciplinare conta per chiunque pianifichi l'offerta: un programma che presume l'esistenza di un laboratorio remoto per la chimica o la biologia, o per studenti preuniversitari, presume qualcosa che la letteratura non sostiene.

## Accesso, costo e sicurezza

L'argomento più forte a favore dei laboratori remoti non è il rendimento ma la portata. La sotto-categoria sull'[[equity-in-ai-education|equità]] della rassegna documenta progetti in scuole rurali, condivisione di infrastrutture panafricane e accesso per le disabilità, e il caso è semplice: un'apparecchiatura condivisa tra istituzioni costa meno per studente delle apparecchiature in ogni aula. Un laboratorio virtuale va oltre, dato che il posto marginale è quasi gratuito. La sicurezza argomenta allo stesso modo: un'apparecchiatura remota non può ferire uno studente, e a una simulata si può permettere di fallire pericolosamente di proposito.

Il contro-argomento riguarda ciò che scompare. Maneggiare le apparecchiature insegna la calibrazione, la cura e il riconoscimento che la misurazione è un atto fisico con un costo, e nessuna sessione nel browser lo riproduce. La posizione onesta è che questi assetti sostituiscono parti diverse del lavoro di laboratorio: il remoto per l'accesso alla misurazione reale, il virtuale per la prova, la variazione e la ripetibilità, il fisico per il mestiere dell'esperimento.

## Connessioni

I laboratori virtuali e remoti stanno dentro la [[simulation|simulazione]] come caso speciale con apparecchiature reali da un lato, e dentro la [[virtual-and-augmented-reality|realtà virtuale e aumentata]] quando l'interfaccia diventa spaziale. Sono una via di erogazione per l'[[experiential-learning|apprendimento esperienziale]] e dipendono dalla [[learning-design|progettazione dell'apprendimento]] per qualunque sequenza didattica li circondi. I gemelli digitali degli apprendenti si collegano alla [[student-modeling|modellazione dello studente]] e alla [[simulating-students|simulazione degli studenti]]; i gemelli delle apparecchiature si collegano qui. L'[[accessibility|accessibilità]] e il costo guidano il caso di adozione, e l'[[generative-ai|IA generativa]] e gli [[llm|LLM]] sono lo strato più recente: tutor, generatore e, ogni tanto, oggetto di studio.

## Implicazioni per la pratica

**Per i docenti**

- Scegliete l'assetto in base a ciò che dovete preservare, non in base a ciò che l'istituzione può ospitare. Il remoto si adatta a un corso il cui punto è la misurazione reale — calibrazione, una lettura che non si stabilizza, un campione che si comporta male; il virtuale si adatta alla prova, alla variazione e alla ripetizione, dove la stessa esecuzione può essere ripetuta cento volte senza costo.
- Sperimentate un laboratorio virtuale invece di presumere che sia l'opzione inferiore. L'unico confronto diretto di questa letteratura ha visto un laboratorio virtuale di nona classe superare quello fisico nel rendimento (23,45 contro 16,57 su 30) e abbassare il carico cognitivo intrinseco — in tre classi integre di una scuola, il che è una ragione per provare, non per sostituire.
- Trattate l'IA come un acquisto separato dalla simulazione. Aggiungere un agente conversazionale allo stesso laboratorio virtuale ha alzato rendimento e motivazione intrinseca; aggiungere un assistente ChatGPT a un laboratorio di biologia ha prodotto un tutor che gli studenti hanno giudicato meno accurato e meno efficace sul piano pedagogico degli assistenti didattici umani presenti accanto.
- Progettate il corso attorno al laboratorio e non il contrario. La lamentela della rassegna di scoping è che si misura il funzionamento della piattaforma mentre la sequenza circostante resta inesaminata, ed è la sequenza a trasformare una simulazione in un corso di laboratorio.

**Per i progettisti di curricoli e programmi**

- Prezzate onestamente la sostituzione prima di promettere copertura. Le apparecchiature remote sono dense in ingegneria, intermedie in fisica, una minoranza costante in chimica e quasi assenti in biologia, e l'offerta preuniversitaria è più sottile del caso universitario che domina la ricerca.
- Dite che cosa state rinunciando con il banco. Un'apparecchiatura simulata prova la procedura ma non il mestiere: contaminazione, una lettura che non si stabilizza e il costo di rompere qualcosa si imparano maneggiando la cosa reale, e sono esattamente ciò che la sostituzione lascia cadere.
- Mettete a budget l'apparecchiatura condivisa rispetto al posto marginale. Un'apparecchiatura condivisa tra istituzioni costa meno per studente delle apparecchiature in ogni aula, e un posto virtuale costa quasi nulla: è per questo che la portata, non il rendimento, è l'argomento forte per adottare l'uno o l'altro.

**Per gli sviluppatori**

- Riportate su che cosa è stata validata la vostra piattaforma: il funzionamento della piattaforma, un punteggio di operatività di laboratorio o il ragionamento scientifico. La lamentela della rassegna è che il primo viene sistematicamente riportato come il terzo.
- Accoppiate le prove del gemello alla prossima azione didattica. La rassegna di 145 unità di gemelli digitali ha trovato la maggior parte dei sistemi all'estremo basso di quell'accoppiamento, il che lascia il gemello un display anziché un input per il tutoraggio.
- Tenete la parola «gemello» per le apparecchiature. Un modello del sapere di un apprendente appartiene alla [[student-modeling|modellazione dello studente]]; chiamarlo gemello digitale invita a un audit di fedeltà rispetto a una persona.

## Idee sbagliate comuni

- **«Laboratori remoti e virtuali sono lo stesso trattamento, uno con hardware reale.»** Non lo sono: uno preserva misurazione, contaminazione e fallimento, mentre l'altro preserva ripetibilità e accesso.
- **«I laboratori remoti sono peggiori di quelli pratici, quindi sono un compromesso.»** L'unico confronto diretto ha trovato il laboratorio virtuale superiore a quello fisico nel rendimento e nel carico cognitivo. È un solo studio, ma non è prova di inferiorità.
- **«Un gemello digitale è un modello dello studente con un nome più bello.»** Il gemello di un'apparecchiatura rispecchia gli stati dell'attrezzatura; il gemello di un apprendente modella conoscenza e comportamento. Condividono una metafora, non un metodo.
- **«Se la simulazione è fedele, l'apprendimento segue.»** La fedeltà è una proprietà dell'artefatto. L'apprendimento dipende da ciò che si chiede allo studente di farne, ed è per questo che il divario centrale della rassegna è pedagogico più che tecnico.
- **«L'IA nel laboratorio è sempre un assistente.»** A volte è la guardia — il riconoscimento facciale conferma quale studente ha eseguito un esperimento remoto — e a volte è il soggetto dell'esperimento stesso.
