---
title: "Livelli di istruzione"
created: "2026-10-14T21:55:00-04:00"
updated: "2026-12-12T19:43:46-05:00"
type: concept
foundations: [ai-education, learner-identity]
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
technology: [adaptive-learning, personalized-learning]
assessment: [assessment, learning-gains]
methods: [meta-analysis-systematic-review]
audience: [learners, parents and families]
institutions: [educational-policy-ai, governance]
ethics: [differential-effects-across-learner-groups, equity-in-ai-education, privacy, pedagogical-safety]
discipline: [teacher education]
level: [preschool, primary education, middle school, secondary, k 12, higher ed, undergraduate, graduate, adult learning, special education]
confidence: medium
translation_of: "concepts/education-levels"
source_updated: "2026-12-11T21:48:23-05:00"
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
    date: "2026-10-31"
    agent: hermes-agent
connected_concepts: [primary-education, secondary-education, undergraduate-education, graduate-education, k-12, early-childhood-elementary-ai-education, higher-ed, adult-learning, special-education, teacher-education, vocational-education, learners, parents-and-families, differential-effects-across-learner-groups]
connected_articles: [adaptive-intelligent-tutoring-primary-mathematics-2026, dai-chatbots-problem-posing-primary-2026, chatgpt-music-education-junior-high-2026, ai-lms-middle-school-longitudinal, stromberg-generative-ai-learning-penalty-secondary-2026, llm-reliance-types-undergrad, ai-assisted-seminar-learning-information-literacy-2026, ai-mediated-research-agency-formation-2026, data-privacy-ai-african-higher-education-2026, ai-adoption-readiness-ukraine-education-managers-2026, ai-ive-pbl-vocational-design-creativity-2026, preschool-teachers-ai-behavioral-intention-2026, vahedian-children-attitudes-ai-chatbot-2026, yim-ai-literacy-primary-schools-review-2025, perez-montesdeoca-genai-secondary-systematic-review-2026, torres-peralta-perceived-learning-engagement-homework-2026, kumar-chatgpt-academic-assignments-2025, zaripova-genai-self-regulation-neuroai-competence-2026, zhi-modeling-measuring-graduate-genai-literacy-2026]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Livelli di istruzione** — le fasce che organizzano il campo metadati `level` di questa base di conoscenza: **scuola dell'infanzia**, **scuola primaria**, **scuola secondaria di primo grado**, **scuola secondaria di secondo grado**, **K-12**, **università**, **triennio**, **magistrale e dottorato**, **apprendimento in età adulta**, **istruzione speciale** e **formazione degli [[teacher-role|insegnanti]]**. Questa pagina è l'ombrello di quel campo, non un duplicato di alcuna pagina di fascia: spiega cosa cambia tra le fasce, perché la rottura scuola/università conta più della materia insegnata, e dove le evidenze sull'IA sono dense o esigue.

## Domande da considerare

- Un seminario di laurea magistrale e una lezione di matematica di seconda elementare sono entrambi "istruzione", eppure uno strumento che aiuta l'uno può danneggiare l'altra. Cos'è che, nella fascia — non nella materia — cambia l'aspetto di un buon uso dell'IA?
- Una sperimentazione con 132 alunni di seconda elementare ha rilevato che un tutor adattivo di matematica non era migliore di una sequenza fissa. Ti aspetteresti lo stesso risultato nullo per uno studente universitario, e quale capacità dello studente l'adattamento dà per scontata?
- "K-12" e "istruzione superiore" comprimono ciascuno in un'unica etichetta diversi contesti distinti. Quali confronti nascondono queste etichette?
- Se la base di evidenze di una fascia è esigua, la risposta onesta è non dire nulla, prendere in prestito da una fascia adiacente, o progettare uno studio?

## Introduzione

Il campo metadati `level` nomina la fascia di istruzione di cui tratta una fonte — fasce, non età: **scuola dell'infanzia**, **scuola primaria**, **scuola secondaria di primo grado**, **scuola secondaria di secondo grado**, **K-12**, **università**, **triennio**, **magistrale e dottorato**, **apprendimento in età adulta**, **istruzione speciale**. Alcune nominano una fase della scolarizzazione, due nominano le metà molto diverse del percorso universitario e due nominano una [[learners|popolazione di studenti]] anziché una fase. Una fonte può riportare contemporaneamente più fasce. La formazione degli insegnanti non è una fascia: è un campo professionale, etichettato sotto la [[discipline-specific-aied|disciplina]] perché attraversa il triennio e la magistrale (formazione iniziale) e la K-12 e l'apprendimento in età adulta (formazione in servizio).

Le pagine delle singole fasce fanno il lavoro di approfondimento e vanno lette insieme a qualsiasi lettura del campo. Dentro gli anni della scuola: l'[[early-childhood-elementary-ai-education|educazione della prima infanzia]] (la scuola dell'infanzia e i primi anni), l'[[primary-education|istruzione primaria]] (all'incirca dai 5 agli 11 anni) e l'[[secondary-education|istruzione secondaria]] (scuola secondaria di primo e di secondo grado insieme), con [[k-12]] che raccoglie i risultati trasversali. Dentro il percorso universitario: l'[[higher-ed|istruzione superiore]] come ombrello, gli [[undergraduate-education|studi di primo ciclo]] per il lavoro di corso sotto giudizio esterno e l'[[graduate-education|istruzione di livello magistrale e dottorale]] per supervisione, formazione alla ricerca e [[professions-education|programmi professionali]]. Fuori dalle due scale: l'[[adult-learning|apprendimento in età adulta]], l'[[vocational-education|istruzione e formazione professionale]], l'[[special-education|istruzione speciale]] e la [[teacher-education|formazione degli insegnanti]].

## Cosa distingue una fascia dall'altra

Le fasce differiscono lungo diversi assi contemporaneamente, e la ricerca sull'IA di solito ne fa variare uno solo.

- **Capacità di autoregolazione.** Due versioni dello stesso tutor di matematica per la seconda elementare — contenuto, interfaccia, feedback e suggerimenti parlati identici, differenti solo nel fatto che la selezione dei compiti seguisse o meno una stima di padronanza basata sul [[knowledge-tracing|Bayesian Knowledge Tracing]] — non hanno prodotto differenze nel post-test tra 132 bambini di sette anni (F(1, 124) = 0,32, p = ,574). La prima spiegazione degli autori è evolutiva: i [[adaptive-learning|sistemi adattivi]] presuppongono studenti capaci di recepire il feedback, regolare lo sforzo e mantenere la concentrazione, e i bambini piccoli hanno una [[self-regulated-learning|autoregolazione]] limitata ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, 2026]]).
- **Chi media l'interazione.** Nelle fasce scolastiche un adulto si frappone tra studente e strumento. Un'indagine su 270 insegnanti della scuola dell'infanzia ha rilevato che l'intenzione di adozione era guidata dall'[[technology-acceptance-model|utilità percepita]], dalla facilità d'uso, dall'[[self-efficacy|autoefficacia]] rispetto all'IA e dall'[[anxiety-and-stress|ansia verso l'IA]] — e lo studio ha deliberatamente escluso l'IA rivolta ai bambini ([[preschool-teachers-ai-behavioral-intention-2026|Duan, 2026]]).
- **A cosa serve la valutazione.** Nella secondaria la valutazione alimenta poste in gioco esterne; all'università la valutazione è il lavoro del corso e il titolo di studio; nella magistrale e nel dottorato la valutazione è la formazione di un ricercatore.
- **[[prior-knowledge|Conoscenza pregressa]].** La conoscenza pregressa ha dominato la performance al post-test di quella sperimentazione (F(1, 124) = 206,99, p < ,001, η²p = ,63), quindi un'etichetta di fascia correla con, ma non equivale a, un livello di conoscenza.

## Gli anni della scuola e gli anni dell'università

La frattura più consequenziale è la rottura tra scuola e università, e le due etichette più comuni la nascondono o la attraversano.

All'interno degli anni della scuola, l'esito misurato cambia nettamente da fascia a fascia. Nella primaria è l'apprendimento disciplinare: 97 alunni cinesi di terza elementare che usavano [[conversational-ai|chatbot GenAI]] nell'[[science-education|indagine scientifica]] hanno formulato problemi migliori rispetto a un gruppo di controllo con motore di ricerca (t = 2,47, p = 0,015) ([[dai-chatbots-problem-posing-primary-2026|Dai, 2026]]). Nella secondaria diventa spesso l'atteggiamento anziché il rendimento: un'indagine su 508 studenti taiwanesi della secondaria di primo grado ha rilevato che l'attrattiva esperienziale agisce attraverso il piacere nel plasmare l'intenzione di usare [[generative-ai|ChatGPT]] per l'apprendimento dei testi musicali (XM → PEOU β = 0,630; PE → ATU β = 0,369), con l'81,5% sul piano gratuito — un dato di accesso-[[equity-in-ai-education|equità]] travestito da risultato sull'accettazione della tecnologia ([[chatgpt-music-education-junior-high-2026|Weng and Chiang, 2026]]). La secondaria ospita anche il monito più grande del corpus sui danni all'apprendimento: su 26.811 studenti cinesi dalla settima alla dodicesima classe, i punteggi dei compiti a casa sono saliti del 18% e il tempo di completamento è sceso del 30%, mentre i punteggi degli esami [[summative-assessment|a libro chiuso]] sono calati di circa il 20% nel giro di sei mesi, concentrati tra il ~81% i cui comportamenti indicavano un esternalizzazione dei compiti ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg, 2026*]]).

Gli anni dell'università si dividono a loro volta. Il triennio è lavoro di corso sotto giudizio esterno: tra studenti universitari che scrivono in un'università R1 al servizio delle minoranze, la [[ai-literacy|alfabetizzazione sull'IA]] prediceva *quale tipo* di ricorso al [[llm|LLM]] uno studente assumesse, piuttosto che quanto lo usasse ([[llm-reliance-types-undergrad|Hossain, 2026]]). La magistrale e il dottorato sono formazione alla ricerca, dove l'esito si sposta dalla performance alla formazione della persona. Tra 420 ricercatori dottorandi e post-dottorandi in astronomia, la dipendenza dall'IA era associata negativamente all'[[agency|autonomia]] della ricerca (r = −,355) e all'[[self-efficacy|autoefficacia]] (r = −,321), e il cammino indiretto verso il comportamento innovativo passava soprattutto per l'autonomia (−,115) piuttosto che per l'autoefficacia (−,069); il supporto del supervisor attenuava il legame negativo con l'autonomia (B = ,077, p = ,020) ([[ai-mediated-research-agency-formation-2026|Han and Liu, 2026]]). Uno studente di dottorato è giudicato sul giudizio che la dipendenza dall'IA sembra erodere; uno studente del triennio no. Accorpare entrambi sotto l'etichetta "istruzione superiore" lo nasconde.

## L'alfabetizzazione sull'IA come sequenza evolutiva

Le quattro componenti dell'alfabetizzazione sull'IA nella primaria includono già ciò che i quadri per la magistrale e il dottorato trattano come avanzato. Su 25 studi empirici, [[yim-ai-literacy-primary-schools-review-2025|Yim e Su (2025)]] hanno rilevato l'alfabetizzazione digitale per interagire con l'IA in 19, il [[computational-thinking|pensiero computazionale]] in 10, l'[[ethics|etica dell'IA]] in 10 e l'[[statistics-and-data-science-education|alfabetizzazione critica ai dati]] in 5. Gli agenti intelligenti comparivano in 15 studi e le attività unplugged in 3, quindi la fascia più precoce insegna l'IA costruendo e ispezionando un modello anziché usandolo.

Nella secondaria il costrutto diventa giudizio sotto pressione temporale. Su 33 studi, ogni strumento testato scendeva sotto il 20% sugli item di [[biology-education|biologia]] di ordine superiore, mentre BingChat e Bard raggiungevano il 92,11% su quelli di base ([[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca et al. (2026)]]). I guadagni comparivano dove gli studenti confrontavano e rifiutavano l'output e svanivano dove lo strumento produceva il lavoro. Ciò che gli studenti dicono di imparare segue a malapena ciò che fanno con l'output: in uno studio su 1477 rispondenti, l'apprendimento percepito e un indice di coinvolgimento correlavano a 0,052 ([[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta et al. (2026)]]).

Al livello del primo ciclo il cardine è l'alfabetizzazione più che l'etica. Tra 304 studenti di primo e di secondo ciclo, l'alfabetizzazione digitale prediceva la performance autodichiarata nei compiti (β = 0,393) mentre la consapevolezza etica no (β = −0,006) ([[kumar-chatgpt-academic-assignments-2025|Kumar et al. (2025)]]). Nella formazione dottorale il divario è di giudizio: gli studenti di dottorato superavano quelli del primo ciclo di d = 1,47 su etica e autonomia accademica, e la frequenza d'uso prediceva la competenza a β = 0,030 una volta che etica e autoregolazione entravano nel modello ([[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova et al. (2026)]]). Il quadro per la magistrale e il dottorato aggiunge la riflessione [[metacognition|metacognitiva]], la dimensione che le quattro componenti della primaria non hanno ([[zhi-modeling-measuring-graduate-genai-literacy-2026|Zhi et al. (2026)]]).

Letto come sequenza, il continuum cambia ciò che ogni fascia dovrebbe valutare anziché ciò che dovrebbe insegnare. Il lavoro della primaria chiede un artefatto che un bambino sappia spiegare, quello della secondaria un confronto che uno studente sappia difendere, e quello del dottorato un resoconto di quali affermazioni siano proprie del candidato ([[academic-integrity|integrità accademica]]). Uno strumento adeguato a un estremo non è evidenza all'altro.

## Dove le evidenze si concentrano, e dove sono esigue

Le evidenze sono distribuite in modo disomogeneo, e il campo level rende visibile lo squilibrio.

**Denso.** L'istruzione superiore è la fascia più coperta: le pagine consultate qui includono una sperimentazione di otto settimane su piattaforma con 60 studenti di ingegneria ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]), un'indagine su 395 dirigenti dell'istruzione ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen, 2026]]), una meta-sintesi di 18 studi sull'istruzione superiore africana ([[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]) e uno studio su 420 ricercatori sulla formazione dottorale ([[ai-mediated-research-agency-formation-2026|Han and Liu, 2026]]). Anche la primaria e la secondaria portano evidenze di esito.

**Esiguo, e in alcuni punti assente.** Le pagine consultate qui non riportano affatto uno studio sugli esiti dei bambini nella fascia della scuola dell'infanzia; l'evidenza più vicina è un'indagine sulle intenzioni degli insegnanti che escludeva gli strumenti rivolti ai bambini ([[preschool-teachers-ai-behavioral-intention-2026|Duan, 2026]]). La secondaria di primo grado compare principalmente come progetto *proposto* e [[longitudinal-research|studio longitudinale]], più che come esiti riportati ([[ai-lms-middle-school-longitudinal|Etchie and Olutosin, 2026]]). L'evidenza più forte della fascia professionale è costituita da 63 risposte di [[self-report-measures|autovalutazione]] provenienti da un unico corso, che i suoi autori dicono richiedere replicazione ([[ai-ive-pbl-vocational-design-creativity-2026|Jin, 2027]]). L'evidenza sul livello magistrale e dottorale è trasversale, con un modello a percorso inverso che si adatta leggermente meglio di quello evolutivo, quindi la direzione dalla dipendenza alla riduzione dell'autonomia è inferita piuttosto che confermata ([[ai-mediated-research-agency-formation-2026|Han and Liu, 2026]]). Nulla di quanto consultato qui riporta evidenze di esito dell'IA per l'**apprendimento in età adulta** o l'**istruzione speciale** in quanto fasce; queste hanno una loro copertura su [[adult-learning|adulti che apprendono]] e [[special-education|istruzione speciale]], e questa pagina non generalizza a partire dai risultati in età scolare per colmare la lacuna.

Ora esistono esiti per la scuola secondaria di primo grado: tra 178 studenti indonesiani di quella fascia, compiti diagnostici culturalmente incorporati predicevano la performance simbolica (β = 0,42) e il coinvolgimento (β = 0,37), e i profili diagnostici dell'IA coincidevano con i giudizi degli esperti (ICC = 0,81) ([[culturally-embedded-ai-diagnostic-assessment-2026|Anggara et al. (2026)]]).

Un pattern regge a ogni livello esaminato: lo strato umano assorbe i casi più difficili. Un esperto umano è rimasto al punto della decisione di credibilità per gli studenti di ingegneria anche quando la raccomandazione algoritmica raggiungeva F1 = 0,64 ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]); il supporto del supervisor è stata l'unica condizione che ha attenuato i legami negativi della dipendenza dall'IA nella formazione dottorale ([[ai-mediated-research-agency-formation-2026|Han and Liu, 2026]]); e sono gli insegnanti della scuola dell'infanzia, non i bambini, a essere gli adottanti ([[preschool-teachers-ai-behavioral-intention-2026|Duan, 2026]]).

## Cosa cambia concretamente una progettazione adeguata al livello

- **Autonomia e supporto.** Con gli studenti più giovani, adatta il *livello di supporto* — più [[scaffolding]], guida o suggerimenti — piuttosto che la difficoltà dei compiti; l'adattamento della difficoltà non ha portato nulla nella prima fascia della primaria, mentre il filtro di padronanza potrebbe aver trattenuto indietro gli studenti adattivi ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, 2026]]).
- **Livello di lettura.** Un chatbot tarato sull'età ha usato variabili di prompt per le età 7–9, 9–11 e 12–14, e 63 bambini dalla prima all'ottava classe lo hanno trattato come una fonte di informazione credibile ([[vahedian-children-attitudes-ai-chatbot-2026|Martin, 2025]]).
- **Mediazione.** [[parents-and-families|Genitori]] e insegnanti mediano negli anni della scuola, [[librarians|bibliotecari]] e supervisor negli anni dell'università — e la controparte universitaria è competenza più che tutela: la piattaforma di ingegneria manteneva un umano dove l'algoritmo era meno fiducioso ([[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]).
- **Poste in gioco della valutazione.** La progettazione di LMS per la secondaria di primo grado condiziona l'IA all'attività, mantenendo suggerimenti limitati nella modalità di pratica e spegnendo l'IA sulle prove valutate ([[ai-lms-middle-school-longitudinal|Etchie and Olutosin, 2026]]) — una precauzione che l'evidenza secondaria sulla penalizzazione dell'apprendimento rende concreta ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg, 2026*]]).
- **Doveri di protezione dei dati per i minori.** Gli obblighi crescono con l'età: per i minori le proposte del corpus sono strutturali — minimizzazione dei dati, vincoli di risposta adeguati all'età, controllo degli accessi basato sui ruoli, log verificabili ([[ai-lms-middle-school-longitudinal|Etchie and Olutosin, 2026]]) — e la consapevolezza dei bambini sulla sicurezza digitale non si può dare per scontata, poiché alcuni erano disposti a confidare segreti a un chatbot ([[vahedian-children-attitudes-ai-chatbot-2026|Martin, 2025]]). Per gli adulti i doveri si spostano verso consenso, controllo e flussi transfrontalieri di dati ([[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]).
- **Governance adeguata alla fascia.** La prontezza è specifica per strato: 395 dirigenti ucraini hanno assegnato alla prontezza personale un punteggio superiore di 0,68 punti a quella di sistema (d = 0,73), hanno citato l'assenza di regolamentazione più spesso di ogni altra cosa (58,5%) e hanno valutato la [[personalized-learning|personalizzazione]] — il beneficio che i produttori promettono di più — la più bassa di tutte le applicazioni (29,4%) ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen, 2026]]).

## Implicazioni per l'IA nell'istruzione

- **Leggi il campo level prima del campo dell'argomento.** Un risultato di una fascia è un'ipotesi per un'altra, non un risultato trasferibile.
- **Per le fasce più giovani, adatta il supporto, non la difficoltà dei compiti** ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, 2026]]).
- **Non trasportare uno strumento oltre la rottura scuola/università senza ridefinire chi detiene l'autorità epistemica.** Una dipendenza che abbassa l'autonomia nella formazione dottorale è un rischio per la formazione del ricercatore ([[ai-mediated-research-agency-formation-2026|Han and Liu, 2026]]).
- **Condiziona l'IA all'attività, non all'entusiasmo**, e scala i doveri di privacy con l'età ([[ai-lms-middle-school-longitudinal|Etchie and Olutosin, 2026]], [[data-privacy-ai-african-higher-education-2026|Duncan (2026)]]).
- **Progetta per l'adulto mediatore di quella fascia** — genitore, insegnante, bibliotecario o supervisor — e misura la sua prontezza separatamente da quella dell'istituzione ([[ai-adoption-readiness-ukraine-education-managers-2026|Kremen, 2026]], [[ai-assisted-seminar-learning-information-literacy-2026|Huang (2026)]]).
- **Dichiara apertamente quando una fascia non ha evidenze**, e **non scambiare l'intenzione per il risultato**: diversi studi specifici di livello riportano esiti di atteggiamento o di [[self-report-measures|autovalutazione]] piuttosto che di apprendimento.

## Idee sbagliate comuni

**"Un'etichetta di fascia dice che cosa sa fare un discente."** Fascia e livello di conoscenza si correlano senza coincidere. Nel trial di tutoring di seconda elementare, la [[prior-knowledge|conoscenza pregressa]] dominava la prestazione al posttest (**F(1, 124) = 206,99, p < ,001, η²p = ,63**) — un effetto ampio che rende l'etichetta di livello scolastico un predittore debole accanto alla conoscenza pregressa effettiva del discente. Progettare per la fascia e ignorare la dispersione interna alla fascia significa progettare per la media di una distribuzione ampia.

**"La materia insegnata conta più del livello di istruzione."** Conta di più la rottura tra scuola e università. Ciò che cambia lungo quel confine non è il contenuto ma la capacità di autoregolazione, la natura del contratto di valutazione e chi è responsabile dell'apprendimento — ed è per questo che uno strumento che aiuta un seminario magistrale può danneggiare una lezione di seconda elementare anche su contenuti comparabili.

**"Un [[intelligent-tutoring|tutor adattivo]] aiuta ogni livello allo stesso modo."** Il confronto che isola la variabile è istruttivo: due versioni dello stesso tutor di matematica per la seconda elementare — contenuti, interfaccia, feedback e suggerimenti vocali identici — che differivano **solo nel fatto che la selezione dei compiti seguisse un modello bayesiano di [[knowledge-tracing|tracciamento delle conoscenze]]**. La selezione adattiva dei compiti è un intervento sensibile al livello, e il suo beneficio dipende dal fatto che i discenti di quel livello possano agire sull'adattamento.

**"Le evidenze concentrate nell'istruzione superiore si generalizzano verso il basso."** Non è così, e la distribuzione della letteratura è un avvertimento anziché una comodità. Dove le evidenze sono dense e dove sono esigue è una proprietà dell'economia della ricerca, non di dove l'IA sia più usata, quindi un'affermazione sulla scuola K-12 ricavata da campioni universitari è un'estrapolazione attraverso il confine che conta di più.
