---
title: "Teoria del carico cognitivo"
created: "2026-12-12T19:42:00-05:00"
updated: "2026-12-13T21:13:15-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
translation_of: "concepts/cognitive-load-theory"
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Teoria del carico cognitivo** — una teoria dell'istruzione costruita su un unico vincolo: la memoria di lavoro trattiene solo pochi elementi nuovi alla volta, mentre la memoria a lungo termine trattiene schemi che permettono a un esperto di trattare molti elementi come uno solo. Un'istruzione che sovraccarica la memoria di lavoro impedisce la costruzione degli schemi che vorrebbe causare. La teoria conta nell'educazione all'IA perché separa due cose che uno strumento può fare insieme: togliere il lavoro che era d'intralcio e togliere il lavoro che era il punto.

> **Un'avvertenza sulla base di evidenza.** La teoria del carico cognitivo è stata criticata su basi concettuali e metodologiche. I suoi tre tipi di carico non si distinguono prima dell'istruzione, il che permette di spiegare qualsiasi risultato a posteriori, e i suoi assunti di additività e misurazione non sono sostenuti. La maggior parte degli studi misura il carico con un'unica autovalutazione. I compiti di laboratorio alla base della teoria sono brevi, e diversi loro risultati si riducono o si invertono in aula ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Domande da considerare

- Quando uno strumento abbassa la difficoltà di un compito, quale parte della difficoltà ha tolto: quella che era d'intralcio o quella che era l'apprendimento?
- Un esempio svolto aiuta un novizio e può danneggiare un esperto. Che cosa nel vostro corso vi dice quale dei due è un dato studente, in quel momento, per quel compito?
- Il feedback dell'IA può alzare lo sforzo sul materiale invece di abbassarlo. La vostra valutazione noterebbe la differenza o solo il punteggio di soddisfazione?
- Se il carico è tenuto congiuntamente da una persona e uno strumento, che cosa significa un punteggio individuale di memoria di lavoro?
- Quali delle valutazioni del carico nei sondaggi della vostra istituzione resisterebbero alla domanda «carico di che cosa, per chi»?

## Introduzione

La teoria di Sweller, sviluppata a partire dagli anni Ottanta, tratta l'apprendimento come costruzione di schemi nella [[cognitive-psychology|memoria a lungo termine]] sotto un collo di bottiglia stretto. La memoria di lavoro può elaborare una manciata di elementi interagenti, non di più, ma uno schema conta come un elemento una volta che esiste. Tutto ciò che la teoria prevede sull'istruzione discende da quell'asimmetria: ciò che è travolgente per un novizio è un passo unico per un esperto, e un progetto che ignora la differenza può essere troppo difficile e troppo facile nella stessa stanza.

Nell'educazione all'IA la teoria fa due lavori. Spiega perché l'assistenza può essere davvero utile — uno strumento può tenere le parti di un problema che un apprendente non riesce ancora a tenere, lasciando l'attenzione per la relazione che si sta insegnando. Spiega anche perché l'assistenza può essere inerte o dannosa: se lo strumento esegue l'elaborazione che avrebbe costruito lo schema, l'apprendente finisce con un prodotto e senza struttura. La distinzione non è retorica. Due studi recenti hanno misurato entrambi i carichi separatamente nello stesso disegno e hanno trovato lo strumento che ne alleggeriva uno mentre cambiava l'altro nella direzione opposta. Non è nemmeno la stessa affermazione dell'[[cognitive-offloading|offloading]], che descrive ciò che un apprendente consegna a uno strumento, né della [[cognitive-surrender|resa]], che chiede se l'apprendente mantiene il giudizio.

## L'architettura che la teoria presuppone

Tre assunti fanno la maggior parte del lavoro. La memoria di lavoro è limitata nel numero di elementi nuovi e interagenti che può trattenere, non nel tempo impiegato. La memoria a lungo termine è effettivamente illimitata e conserva schemi che raggruppano quegli elementi. L'expertise è dunque un cambiamento in ciò che conta come elemento, il che rende le prescrizioni didattiche condizionate alla [[prior-knowledge|conoscenza pregressa]] anziché assolute.

La quantità centrale della teoria è l'*interattività degli elementi*: quante parti di un compito devono essere tenute insieme per capirlo. Un elenco di vocaboli ha bassa interattività perché gli elementi si possono imparare uno alla volta. Un'equazione ha alta interattività perché i suoi termini hanno senso solo insieme. La difficoltà che viene dall'interattività non si può togliere senza togliere il contenuto, ed è per questo che la teoria la distingue dalla difficoltà che viene dalla presentazione.

È in questa distinzione che si incontrano [[worked-examples|esempi svolti]], [[scaffolding]], [[desirable-difficulties]] e la [[retrieval-spacing-interleaving|pratica di recupero]]. Ognuno è una risposta diversa alla stessa domanda: quale elaborazione deve fare la [[learning-design|progettazione]] e quale deve fare l'apprendente?

## Tre carichi e una revisione

La tassonomia familiare separa il carico intrinseco, fissato dall'interattività degli elementi rispetto all'apprendente; il carico estraneo, imposto da come il materiale è presentato e gestito; e il carico pertinente, lo sforzo di costruire e automatizzare gli schemi. La regola di progettazione ne segue: ridurre l'estraneo, gestire l'intrinseco, proteggere il pertinente.

Quella tassonomia è stata rivista. Una riformulazione del 2019 di Sweller e colleghi ha eliminato il carico pertinente come fonte indipendente e l'ha trattato come le risorse di memoria di lavoro che un apprendente destina all'elaborazione intrinseca. Molti articoli empirici, compresi i due sotto, riportano ancora tre misure separate, e la differenza conta quando li si legge: un aumento del «carico pertinente» può significare che l'apprendente sta lavorando di più sul materiale, non che sia comparsa una terza specie di carico.

La previsione più netta della teoria è l'effetto di inversione dell'expertise: una guida che aiuta un novizio può ostacolare chi ha già lo schema, perché la guida è ormai ridondante e va comunque elaborata. È una previsione sull'istruzione, non sugli apprendenti, ed è verificabile con uno strumento nel circuito.

## Che cosa l'IA generativa fa a ciascun carico

[[wu-genai-use-patterns-knowledge-organization-2026|Wu e colleghi (2026)]] hanno chiesto a 1.157 studenti universitari cinesi di un compito recente di un corso e hanno diviso la divisione del lavoro in due modi. L'uso sostitutivo affidava allo strumento l'analisi centrale, il ragionamento o la generazione di contenuti; l'uso aumentativo si serviva di spiegazioni, suggerimenti e feedback mentre lo studente continuava il compito. Entrambi abbassavano il sovraccarico percepito (β = −0,159 e −0,252) e il carico estraneo (β = −0,223 e −0,227). Oltre quel punto divergevano nettamente.

La sostituzione prediceva *meno* sforzo speso a capire e integrare il materiale (β = −0,228); l'aumento ne prediceva di più (β = 0,303). Quello sforzo era il predittore più forte di quanto organizzata gli studenti trovassero la propria conoscenza in seguito (β = 0,533, con il 38,9% della varianza spiegata), e i percorsi mediati seguivano la stessa divisione: −0,121 attraverso l'investimento per la sostituzione contro 0,162 per l'aumento. Alleggerire il carico e fare il lavoro cognitivo sono due esiti, e uno strumento può produrre il primo togliendo il secondo.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger e Liening (2026)]] hanno separato l'accesso dall'uso in una simulazione aziendale di cinque settimane con 234 studenti e 1.147 osservazioni settimanali. Il solo fatto di fornire un feedback conversazionale con l'IA non spostava né il carico estraneo (β = 0,071, p = 0,481) né il carico pertinente (β = 0,019, p = 0,807). Gli studenti che lo usavano regolarmente riportavano un carico pertinente più alto dei non utenti (β = −0,468, p < 0,001) e dei controlli (β = −0,253, p = 0,028), mentre il carico estraneo non è mai stato ridotto né dall'accesso né dall'uso.

Il quadro dentro quello studio è quello teoricamente interessante. Il carico intrinseco guidava il carico estraneo (β = 0,647), l'[[metacognition|autoregolazione metacognitiva]] guidava il carico pertinente (β = 0,363), e il carico estraneo era associato negativamente al carico pertinente (β = −0,178), che è quanto la teoria specifica. Entrambi i carichi sono anche calati nell'arco delle cinque settimane (estraneo β = −0,388), un effetto di novità visibile su una misura cognitiva anziché su una di coinvolgimento.

## Quando l'aiuto diventa il carico

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf e colleghi (2026)]] hanno condotto quattro esperimenti di otto settimane con studenti di terzo anno di [[cs-education|informatica]] in Arabia Saudita (88, 158, 172 e 165 studenti), misurando il carico ogni settimana e verificando la performance dopo la rimozione del supporto. Il secondo esperimento ha prodotto l'incrocio che la teoria prevede: una guida dettagliata riduceva il carico estraneo e alzava i punteggi non assistiti per gli apprendenti con meno expertise, ma alzava il carico estraneo e abbassava i punteggi per quelli con più expertise.

Gli altri esperimenti delimitano l'effetto. Compiti più difficili alzavano il carico intrinseco e penalizzavano i novizi circa il doppio, senza da soli invertire il valore del supporto. L'accesso personalizzato all'account aiutava gli apprendenti più deboli e non danneggiava i più forti. Un beneficio che diminuisce con la crescita dell'expertise non è la stessa cosa di un'inversione, e solo la condizione con la guida arrivava al secondo caso.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn e colleghi (2026)]] hanno verificato direttamente la questione dell'erogazione. Ottantasei studenti universitari in nove gruppi di esercitazioni hanno affrontato un problema sulla legge di Gauss con un esempio svolto intelligente erogato da un chatbot, un esempio svolto statico appaiato o uno script di lezione. Tutti e tre miglioravano e le condizioni non si separavano. Quattro settimane dopo, in un campione ridotto e selezionato autonomamente, l'esempio statico superava lo script e le due condizioni di esempio svolto non differivano ancora. Nei compiti a scelta libera, il 62-71% degli studenti usava solo l'esempio statico e al massimo l'8% usava solo il chatbot.

Un quasi-esperimento con 86 studenti dell'ultimo anno di [[secondary-education|scuola superiore]] in Ghana si adatta allo stesso quadro: uno scaffold generativo costruito per sollecitare e interrogare anziché risolvere ha alzato i punteggi nelle dimostrazioni geometriche rispetto a un controllo, e il guadagno reggeva dopo l'aggiustamento per la baseline ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et al., 2026]]). La sola [[visualization|visualizzazione]] non costruiva la capacità dimostrativa, quindi lo scaffold forniva guida anziché rappresentazione.

Progettare per il carico, in altre parole, non richiede il meccanismo di erogazione più recente. L'esempio svolto statico implementa già la prescrizione della teoria, e la versione conversazionale non ha aggiunto apprendimento misurabile.

## Progettare per il carico con l'IA

Il caso positivo più chiaro è uno strumento costruito per sollecitare anziché risolvere. In uno studio quasi sperimentale su 86 studenti ghanesi di scuola superiore, uno scaffold di IA generativa che produceva rappresentazioni e poneva domande di giustificazione ha alzato i punteggi di ragionamento geometrico e di dimostrazione da 12,37 a 21,74, contro un guadagno del controllo molto più piccolo, e il vantaggio reggeva all'ANCOVA. Lo strumento portava il carico rappresentazionale lasciando l'argomentazione allo studente.

La regola di progettazione che ne segue è stretta e verificabile. Togliere il carico estraneo — istruzioni poco chiare, attenzione divisa, spiegazioni ridondanti, la ricerca di un file perduto. Proteggere l'elaborazione che costruisce lo schema, anche quando uno strumento potrebbe farla più in fretta. Calibrare sull'expertise, perché la stessa guida è uno scaffold per uno studente e una tassa per un altro.

La trattazione di [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] degli ambienti di IA autoregolati aggiunge la versione regolativa dello stesso punto: gli apprendenti che faticano nei formati autoregolati differiscono nella [[self-regulated-learning|pianificazione e nel monitoraggio]], non solo nella motivazione, quindi lo scaffolding deve mirare alla regolazione anziché all'erogazione dei contenuti.

## Dove la teoria è contestata

**Misurazione.** Il carico è di norma autodichiarato, e le tre categorie sono difficili da separare in pratica. Gli autori di Yusuf sostengono di misurarle separatamente proprio perché si comportavano diversamente: il carico estraneo seguiva il fatto che il supporto fosse diventato ridondante, mentre il carico intrinseco seguiva le richieste del compito. Un'unica valutazione della «difficoltà» avrebbe confuso le due.

**Statuto del costrutto.** La retrocessione del carico pertinente nel 2019 ha rimosso una delle tre categorie principali della teoria dall'architettura. Gli studi che lo riportano ancora non sono necessariamente sbagliati, ma un lettore dovrebbe controllare quale versione della teoria usa un articolo prima di confrontare i coefficienti.

**Falsificabilità.** Le spiegazioni del carico vengono spesso offerte dopo il risultato: si dice che un compito andato bene ha gestito il carico e che uno fallito lo ha sovraccaricato. La teoria è verificabile quando fa una previsione direzionale in anticipo, come fa l'inversione dell'expertise, ed è più debole quando serve a ridescrivere un esito.

**Unità di analisi.** La [[distributed-cognition|cognizione distribuita]] e la [[sidorkin-extended-executive-cognition-2025|cognizione esecutiva estesa di Sidorkin (2025)]] sostengono che nel lavoro ricco di strumenti il carico è tenuto congiuntamente da persona e sistema. La teoria del carico cognitivo modella una memoria di lavoro; un apprendente più un agente non sono una memoria di lavoro, e la teoria non ha una trattazione consolidata della coppia.

**Tempo.** [[critical-thinking-paradox-genai-learning-2026|Lin e Al-Hada (2026)]] nominano il *debito cognitivo*: una possibile riduzione cumulativa della performance non assistita che sopravvive all'episodio assistito. Le misure del carico su una singola sessione non possono vederlo, e il costrutto è la ragione principale per trattare una sessione comoda come una prova debole di apprendimento.

**Uno studio randomizzato trova la riduzione del carico quando l'aiuto è facoltativo e ancorato al testo assegnato.** [[cognitive-load-genai-reading-rct-2027|Veng e Rutherford (2026)]] hanno dato a 92 apprendenti di inglese l'accesso facoltativo a un chatbot mentre leggevano testi di statistica, contro un controllo attivo che rispondeva agli stessi sondaggi pop-up sul carico e un gruppo business-as-usual. La comprensione è salita rispetto a entrambi, e solo il percorso del carico estraneo portava un effetto indiretto significativo: il carico estraneo è calato, il carico pertinente è salito e il carico intrinseco non si è mosso. Il disegno è la differenza: l'accesso era facoltativo e ancorato al testo assegnato, quindi l'aiuto arrivava dove la lettura si bloccava anziché sostituire la lettura stessa.

## Implicazioni per la pratica

- **Scrivete il budget di carico prima di scegliere lo strumento.** Nominate quale elaborazione il compito deve costruire, poi decidete che cosa può fare lo strumento. Se il compito è costruire un'argomentazione, uno strumento che la produce ha tolto il compito.
- **Riducete prima il carico estraneo, e verificate che sia calato.** Entrambi gli studi che lo hanno misurato hanno trovato che lo strumento non abbassava il carico estraneo da solo. L'accesso non è il trattamento: l'effetto è comparso solo per gli studenti che usavano regolarmente il feedback.
- **Calibrate la guida sull'expertise, e aspettatevi un incrocio.** Una guida alta aiutava i novizi e alzava il carico estraneo per gli studenti più preparati nello stesso esperimento. Un'unica impostazione predefinita sarà sbagliata per uno di quei gruppi.
- **Preferite l'erogazione più semplice che implementa il progetto.** Un esempio svolto statico è stato pari a uno erogato da un chatbot, e gli studenti lo sceglievano quando potevano.
- **Misurate la performance non assistita, non il comfort della sessione.** Il carico che conta è quello che persiste quando il supporto viene ritirato.
- **Non trattate una difficoltà più bassa come successo.** L'uso sostitutivo abbassava entrambe le misure di carico e prediceva meno investimento; l'uso aumentativo le abbassava e prediceva più investimento.

## Idee sbagliate comuni

- **«La teoria del carico cognitivo dice di rendere facile l'apprendimento.»** Dice di togliere il carico che non serve all'apprendimento e di proteggere quello che serve. Le [[desirable-difficulties|difficoltà desiderabili]] sono la violazione deliberata della versione facile, e la teoria le sostiene.
- **«Se l'IA riduce il carico, migliora l'apprendimento.»** L'uso sostitutivo riduceva il sovraccarico e il carico estraneo e prediceva meno sforzo sul materiale, che a sua volta prediceva una conoscenza meno organizzata.
- **«Più guida è sempre più sicuro.»** Una guida ridondante per un esperto diventa carico nuovo, che è l'incrocio osservato da Yusuf e colleghi con un tutor di GenAI.
- **«Il carico si legge da un sondaggio di soddisfazione.»** I due sono separabili: nello studio sulla simulazione i carichi sono calati in cinque settimane mentre la storia di coinvolgimento dell'intervento non cambiava, e il solo accesso non ha mosso alcuna misura del carico.
- **«La teoria del carico cognitivo riguarda la memoria di lavoro individuale, quindi non può descrivere l'uso dell'IA.»** Descrive bene la metà individuale; la coppia è un problema teorico aperto, ed è ciò su cui discutono le teorie della cognizione distribuita ed estesa.
