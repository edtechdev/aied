---
title: Apprendimento situato
created: "2026-10-14T21:55:00-04:00"
type: concept
foundations: [ai-education, learning-design]
pedagogy: [constructivist, experiential-learning, learning-theories, situated-learning, sociocultural-learning]
confidence: high
translation_of: "concepts/situated-learning"
updated: "2026-12-10T20:39:56-05:00"
source_updated: "2026-12-09T12:30:00-05:00"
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
connected_concepts: [learner-identity, learning-theories, constructivist, experiential-learning, embodied-learning, distributed-cognition, collaborative-learning, adaptive-learning, personalized-learning, teacher-role, learning-design, ai-education, virtual-and-augmented-reality]
connected_articles: [ai-cosmos-agentic-infrastructure-situated-learning-2026, vargas-situated-learning-ai-review-2024, genai-educational-outcomes-meta-analysis, li-ai-science-situated-learning-teachers-2025, raffaghelli-situated-ai-ethics-2026, vargas-ai-catalyst-situated-learning-2026, panciroli-ai-literacy-episodes-situated-learning, yasar-llms-iterative-pedagogical-design-2026, yan-domain-grounded-heritage-chatbot-2026, sun-responsibility-orientations-professional-judgment-2026]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Apprendimento situato** — la teoria, che affonda le radici nel lavoro di Lave e Wenger (1991) dei primi anni Novanta, secondo cui l'apprendimento non è un atto isolato e decontestualizzato, ma si verifica attraverso la partecipazione ad attività, contesti e culture autentici. La conoscenza è co-costruita da chi apprende e dai pari all'interno delle [[collaborative-learning|comunità di pratica]], e i novizi apprendono attraverso la partecipazione periferica legittima — assimilando la cultura, il linguaggio e le pratiche dei membri esperti mentre si spostano dalla periferia al centro di una comunità. L'accento cade sull'imparare facendo in situazioni reali, dove la [[assessment|valutazione]] emerge dal compito stesso anziché esserne separata.

## Domande da considerare

- Pensa a qualcosa che sai fare davvero bene — un'abilità, un mestiere, un'arte. L'hai imparata soprattutto da istruzioni astratte o partecipando a una comunità reale che faceva quella cosa? Cosa suggerisce questo riguardo a dove risiede effettivamente la conoscenza?
- Lave e Wenger descrivono i novizi che apprendono attraverso la "partecipazione periferica legittima" — partendo dal margine di una comunità di pratica e muovendosi verso l'interno. Dove hai osservato (o sei stato) un tale nuovo arrivato, e cosa gli ha permesso di passare dalla periferia al centro?
- Se la conoscenza è "situata" in contesti autentici, cosa implica per l'aula tradizionale, che separa deliberatamente l'apprendimento dalle situazioni reali — e per gli strumenti di IA progettati per erogare contenuti decontestualizzati?
- La pagina tratta l'apprendimento situato come una lente progettuale per l'IA. In che modo un sistema adattivo o una simulazione potrebbero ancorare l'apprendimento nella pratica autentica anziché estrarlo dal contesto?
- Quali ostacoli la [[research-methods-aied|ricerca]] indica frapporsi alla collocazione dell'apprendimento guidato dall'IA in contesti reali, e quali di essi hai visto nella tua istituzione?

## Introduzione

L'apprendimento situato è una delle teorie dell'attività e del contesto all'interno del filone delle [[learning-theories|teorie dell'apprendimento]] della knowledge base. Raccoglie temi vygotskijani della costruzione sociale, ma aggiunge una forte enfasi sull'integrazione intima del "fare" e dell'"imparare" e sull'importanza delle comunità di pratica. Come posizione educativa, si confronta con la scuola tradizionale e standardizzata mettendo in primo piano il contesto [[sociocultural-learning|socioculturale]] di chi apprende come elemento chiave per acquisire competenze e appropriarsi di conoscenze rilevanti per la propria realtà.

Nella letteratura sull'[[ai-education|IA nell'educazione]], l'apprendimento situato conta perché fornisce una lente progettuale per l'IA: i [[adaptive-learning|sistemi adattivi]], i [[intelligent-tutoring|tutor intelligenti]] in scenari autentici e le [[virtual-and-augmented-reality|immersive]] [[simulation|simulazioni]] possono ancorare l'educazione guidata dall'IA in contesti reali, mentre a sua volta l'apprendimento situato offre all'IA un ancoraggio significativo nella pratica autentica e nella complessità. I due sono ampiamente trattati come complementari, con la guida umana che resta essenziale per il fondamento [[ethics|etico]].

- **Contestualizzare il materiale stesso è una mossa di apprendimento situato.** DagFlow-AI genera un dataset statistico costruito attorno a un interesse dichiarato dallo studente — un caso di studio usava la preoccupazione di uno studente per il cambiamento climatico e la salute — mentre mantiene fissi gli obiettivi di apprendimento e il livello di abilità ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]). Far corrispondere i *dati* a chi apprende, anziché far corrispondere la spiegazione, tratta il contesto della pratica come la cosa che va situata. Gli autori ammettono il limite: i dati sintetici non possono insegnare la raccolta dei dati, la misurazione o il disegno dello studio, quindi il contesto è reale per chi apprende ma non per il mondo.

## L'apprendimento situato come lente progettuale per l'IA

La ricerca della knowledge base tratta l'apprendimento situato non semplicemente come una teoria astratta, ma come un quadro concreto di progettazione e valutazione dell'IA nell'educazione:

- **Opportunità e ostacoli.** Una [[meta-analysis-systematic-review|revisione sistematica]] PRISMA di 60 articoli (tre decenni) rileva che l'IA può potenziare l'apprendimento situato — attraverso sistemi adattivi calibrati sui bisogni evolutivi degli studenti, tutoraggio intelligente situato in scenari autentici, automazione dei compiti amministrativi e supporto agli insegnanti basato sui dati — mentre i principali ostacoli sono l'apprendimento passivo unidirezionale della scuola tradizionale, un'eccessiva enfasi su esiti predefiniti e la limitata conoscenza contestuale degli insegnanti. La guida umana resta essenziale per il fondamento etico.([[vargas-situated-learning-ai-review-2024|Vargas, 2024]])
- **L'IA come catalizzatore del collegamento fra educazione e realtà.** L'IA può agire come *catalizzatore* dell'apprendimento situato collegando l'educazione alla realtà e a contesti autentici, consentendo un apprendimento ancorato in scenari reali.([[vargas-ai-catalyst-situated-learning-2026|Vargas and Chiappe, 2026]])
- **Artefatti mediali nell'indagine autentica.** Nell'[[science-education|apprendimento delle scienze]], gli strumenti di IA ([[virtual-labs|laboratori virtuali]], simulazioni, tutoraggio intelligente) funzionano come "artefatti mediali" che estendono l'apprendimento situato consentendo comunità di pratica digitali e l'attraversamento di confini fra scuola, mondo reale e contesti interdisciplinari — trasformando gli studenti da "fruitori di conoscenza" in "praticanti della scienza."([[li-ai-science-situated-learning-teachers-2025|Li, 2025]])
- **Dispositivi curricolari [[curriculum-design|curricolari]] situati.** L'[[ai-literacy|alfabetizzazione sull'IA]] può essere sviluppata attraverso *Episodes of Situated Learning* — strumenti attivi di [[teacher-role|insegnamento]] (anticipare, produrre, riflettere) che costruiscono competenze sull'IA attraverso il [[problem-solving|problem-solving]] reale anziché l'istruzione astratta.([[panciroli-ai-literacy-episodes-situated-learning|Panciroli, 2023]])
- **Valutazione situata nell'apprendimento [[design-based-research|basato sulla progettazione]].** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar et al. (2026)]] hanno fondato il loro studio sulla teoria dell'apprendimento situato e su una [[pedagogy|pedagogia]] progettuale iterativa, valutando 80 poster progettuali di studenti nei ruoli di docente, revisore tra pari e revisore di sovvenzioni. Il [[prompt-engineering|prompting]] consapevole del ruolo ha prodotto feedback valutativi qualitativamente differenti — i docenti incoraggianti e orientati al processo, i pari di supporto e conversazionali, i revisori di sovvenzioni formali e orientati agli esiti — differenze epistemiche, non meramente stilistiche, che mettevano in primo piano aspetti diversi della pratica progettuale. Questo mostra come la valutazione situata e specifica per ruolo possa essere emulata da un [[llm|LLM]] quando è sostenuta da una [[rubrics|rubrica]] semanticamente precisa, e come la valutazione nell'apprendimento basato sulla progettazione emerga dal compito autentico e dai suoi ruoli anziché esserne separata.
- **Etica dell'IA situata.** Il ragionamento etico sull'IA è esso stesso trattato al meglio come *situato* — ancorato nel contesto storico-culturale ed ecologico anziché in principi astratti.([[raffaghelli-situated-ai-ethics-2026|Raffaghelli, 2026]])
- **Il giudizio professionale si comporta come un atto situato anziché come un tratto stabile.** Sun (2026) ha chiesto a 487 insegnanti K-12 di giudicare quattro vignette didattiche GenAI per appropriatezza professionale, e poi per intenzione ad agire, producendo 1.948 osservazioni appaiate. In quel campione 453 insegnanti (93,0 per cento) hanno cambiato giudizio almeno una volta, con varianza di 0,693 tra gli insegnanti e 0,628 dentro di essi ([[sun-responsibility-orientations-professional-judgment-2026|Sun, 2026]]). Un orientamento generale alla responsabilità non prediceva il giudizio a livello di caso (b = −0,033) mentre l'integrità professionale lo prediceva (b = 0,289), il che sostiene un giudizio didattico insegnato attraverso i casi anziché attraverso le disposizioni.

L'apprendimento situato si collega strettamente all'[[embodied-learning|apprendimento incarnato]] (entrambi sottolineano l'ancoraggio della cognizione nel contesto e nell'azione), alla [[distributed-cognition|cognizione distribuita]] (apprendimento distribuito fra persone, strumenti e contesti), all'[[experiential-learning|apprendimento esperienziale]] e alla teoria [[constructivist|costruttivista]]. Nell'educazione all'IA fonda la critica all'apprendimento decontestualizzato e disincarnato: una progettazione dell'IA che mantiene chi apprende ancorato nella pratica autentica preserva la situatezza che l'apprendimento durevole richiede.

- **Scenari e asset riutilizzabili come infrastruttura.** [[ai-cosmos-agentic-infrastructure-situated-learning-2026|AI Cosmos (2026)]] operazionalizza l'apprendimento situato come uno scenario — obiettivo, agenti specializzati per ruolo, conoscenza interrogabile e una workbench con stato — più una memoria di asset che conserva registrazioni di processo e tracce di esperienza con la loro provenienza, così che scenari successivi possano recuperare la pratica precedente. Due prove randomizzate preregistrate a tre bracci hanno trovato un vantaggio di 7,0 punti nei guadagni di apprendimento rispetto a un assistente generico nel ragionamento giuridico (d = 0,56) e una quota maggiore che raggiungeva la padronanza criteriale nella programmazione competitiva (68% contro 45%), mentre chiedere allo stesso modello di agire come insegnante non produceva alcun beneficio rilevabile. È un raro test dell'affermazione che la situazione e il workspace portano più apprendimento di quanto faccia la spiegazione conversazionale.

- **Collocare la conoscenza come strato situato di una guida conversazionale.** Un chatbot GPT-4o ancorato a un database curato del patrimonio industriale di Huwei Sugar Town — elementi caratteristici, sintesi storiche e materiale di interviste — è stato valutato al di sopra dell'app ChatGPT per mobile da 186 studenti universitari. Ha superato il sistema generalista nell'ancoraggio culturale e nella credibilità (ΔM = 0,65, dz = 0,78), nell'interpretazione locale (ΔM = 0,56, dz = 0,77) e nell'apprendimento percepito del patrimonio (ΔM = 0,51, dz = 0,66), senza differenze significative di usabilità ([[yan-domain-grounded-heritage-chatbot-2026|Yan, 2026]]). Ciò che lo strato situato ha aggiunto è la connessione interpretativa in un luogo il cui significato vive nelle relazioni tra una fabbrica, la sua ferrovia a scartamento ridotto e i quartieri residenziali della città. Lo studio ha però misurato la percezione anziché l'apprendimento, e ha confrontato due applicazioni in esercizio anziché isolare l'ancoraggio stesso.

## Idee sbagliate comuni

- **"L'apprendimento situato significa aggiungere uno scenario realistico a una lezione astratta."** L'affermazione della teoria è più forte del vestire il contesto: l'apprendimento è costituito dalla partecipazione a una comunità di pratica, e ciò che si impara è ciò che quella partecipazione rende possibile. Un esempio svolto con una cornice da luogo di lavoro attaccata sopra insegna ancora l'esempio, non la pratica.
- **"L'autenticità è una proprietà del compito."** L'autenticità è una relazione tra l'attività e il lavoro legittimo di una comunità reale. Un compito può essere elaborato e restare di forma scolastica — valutato da un insegnante, per un voto, senza conseguenze nel mondo che dichiara di rappresentare.
- **"La valutazione che emerge dal compito significa nessuna valutazione."** Significa che il criterio è quello della comunità, non quello dell'aula: se il lavoro è accettabile per chi fa quel lavoro. È uno standard diverso e di solito più severo di una rubrica.
- **"L'apprendistato richiede un contesto fisico."** Il meccanismo è la partecipazione periferica legittima — spostarsi dal margine di una pratica verso il suo centro con responsabilità reale. Contesti online e simulati possono sostenerla o possono simulare la periferia senza mai concedere la partecipazione, e la differenza sta nel fatto che il contributo di chi apprende sia effettivamente usato.
